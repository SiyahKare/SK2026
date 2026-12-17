const ORIGIN="https://modelforge.siyahkare.com";\nconst json=(data,status=200)=>Response.json(data,{status,headers:{"Cache-Control":"no-store","Access-Control-Allow-Origin":ORIGIN,"Access-Control-Allow-Methods":"GET,POST,OPTIONS","Access-Control-Allow-Headers":"Authorization,Content-Type","Vary":"Origin"}});
export default {
 async fetch(req,env){
  const path=new URL(req.url).pathname;\n  const origin=req.headers.get("Origin");\n  if(origin && origin!==ORIGIN)return json({error:"Origin not allowed"},403);\n  if(req.method==="OPTIONS")return new Response(null,{status:204,headers:{"Access-Control-Allow-Origin":ORIGIN,"Access-Control-Allow-Methods":"GET,POST,OPTIONS","Access-Control-Allow-Headers":"Authorization,Content-Type","Access-Control-Max-Age":"86400","Vary":"Origin"}});
  if(path==="/health"&&req.method==="GET")return json({status:"ok",gpu_provisioning:false});
  if(!env.ADMIN_TOKEN||env.ADMIN_TOKEN.length<32)return json({error:"Not configured"},503);
  const enc=new TextEncoder();
  const a=enc.encode(req.headers.get("Authorization")||"");
  const b=enc.encode("Bearer "+env.ADMIN_TOKEN);
  let mismatch=a.length^b.length;for(let i=0;i<Math.max(a.length,b.length);i++)mismatch|=(a[i]||0)^(b[i]||0);if(mismatch!==0)return json({error:"Unauthorized"},401);
  if(!env.DB)return json({error:"Database not configured"},503);
  if(path==="/jobs"&&req.method==="GET"){
   const r=await env.DB.prepare("SELECT * FROM jobs WHERE tenant=? ORDER BY created DESC LIMIT 50").bind("operator").all();
   return json({jobs:r.results.map(x=>({...x,spec:JSON.parse(x.spec)}))});
  }
  if(path==="/jobs"&&req.method==="POST"){
   let p;try{const raw=await req.text();if(raw.length>8192)return json({error:"Too large"},413);p=JSON.parse(raw)}catch{return json({error:"Invalid JSON"},400)}
   if(!p||typeof p!=="object"||typeof p.model!=="string"||p.model.length>200||!p.model||typeof p.revision!=="string"||!p.revision||p.revision.length>100||typeof p.dataset_id!=="string"||!/^[a-zA-Z0-9_-]{1,80}$/.test(p.dataset_id))return json({error:"Invalid spec"},422);
   const {hourly,budget,reserve,minutes}=p;
   if(![hourly,budget,reserve,minutes].every(Number.isFinite)||hourly<=0||budget<=0||budget>100||reserve<0||reserve>=budget||!Number.isInteger(minutes)||minutes<1||minutes>1440||hourly*minutes/60+reserve>budget)return json({error:"Invalid budget"},422);
   const spec={model:p.model,revision:p.revision,dataset_id:p.dataset_id,hourly,budget,reserve,minutes};
   const id=crypto.randomUUID();
   await env.DB.prepare("INSERT INTO jobs(id,tenant,spec,status) VALUES(?,?,?,?)").bind(id,"operator",JSON.stringify(spec),"queued").run();
   return json({id,status:"queued",gpu_provisioning:false},201);
  }
  const match=path.match(/^\/jobs\/([a-f0-9-]{36})\/cancel$/);
  if(match&&req.method==="POST"){
   const r=await env.DB.prepare("UPDATE jobs SET status='cancelled',updated=CURRENT_TIMESTAMP WHERE id=? AND tenant=? AND status='queued'").bind(match[1],"operator").run();
   return r.meta.changes===1?json({id:match[1],status:"cancelled"}):json({error:"Job missing or not queued"},409);
  }
  return json({error:"Not found"},404);
 }
};
