FROM python:3.11-slim
WORKDIR /app
COPY requirements-api.txt .
RUN pip install --no-cache-dir -r requirements-api.txt && useradd -u 10001 -m app && mkdir /data && chown app:app /data
COPY api.py jobs.py budget.py eval.py catalog_service.py runpod_catalog.py vast_catalog.py studio.py studio_panel.html prepare.py train.py executor.py artifacts.py model_registry.py review_lab.py release.py quality_gate.py serving.py gpu_operations.py provider_status.py providers.py gpu_offers.py gpu_ops_panel.html ./
USER app
ENV MODELFORGE_DB=/data/jobs.db MODELFORGE_STUDIO_ROOT=/data/studio-data
EXPOSE 8000
CMD ["uvicorn","api:app","--host","0.0.0.0","--port","8000"]
