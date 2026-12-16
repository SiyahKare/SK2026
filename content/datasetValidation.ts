type Message = {en:string;tr:string;ru:string};
const invalidJson: Message = {en:'Invalid JSON.',tr:'Geçersiz JSON.',ru:'Неверный JSON.'};
const invalidMessages: Message = {en:'Expected nonempty messages with system/user/assistant roles and text content.',tr:'system/user/assistant rolleri ve metin içeriği olan boş olmayan messages dizisi bekleniyor.',ru:'Ожидается непустой массив messages с ролями system/user/assistant и текстом.'};
const missingRoles: Message = {en:'At least one user and assistant message required.',tr:'En az bir user ve assistant mesajı gerekli.',ru:'Требуется хотя бы одно сообщение user и assistant.'};
export function validateDataset(source:string) {
  const errors: {line:number;message:Message}[] = [];
  let total = 0; let valid = 0;
  for (const [i, line] of source.split(/\r?\n/).entries()) {
    if (!line.trim()) continue;
    total++;
    let record: any;
    try { record = JSON.parse(line); } catch { errors.push({line:i+1,message:invalidJson});continue; }
    const messages = record?.messages;
    if (!Array.isArray(messages) || !messages.length || !messages.every(m => m && ['system','user','assistant'].includes(m.role) && typeof m.content === 'string' && m.content.trim().length > 0)) {
      errors.push({line:i+1,message:invalidMessages});continue;
    }
    if (!messages.some(m=>m.role==='user') || !messages.some(m=>m.role==='assistant')) {
      errors.push({line:i+1,message:missingRoles});continue;
    }
    valid++;
  }
  return {total,valid,errors};
}
