# Root Dockerfile for deploying the entire Unified Bootcamp Portal + FastAPI Playground
# Works identically on Render (Docker runtime), AWS App Runner, and Amazon ECS Fargate.
FROM python:3.11-slim

WORKDIR /app

COPY requirements-render.txt .
RUN pip install --no-cache-dir -r requirements-render.txt

COPY server.py .
COPY docs/ ./docs/
COPY week-00-python-and-setup/ ./week-00-python-and-setup/
COPY week-01/ ./week-01/
COPY week-02/ ./week-02/
COPY week-03/ ./week-03/
COPY week-04/ ./week-04/
COPY week-05/ ./week-05/
COPY week-06-capstone/ ./week-06-capstone/
COPY aws-bedrock-deep-dive/ ./aws-bedrock-deep-dive/
COPY projects/ ./projects/
COPY course-launch/ ./course-launch/
COPY WBD_GenAI_Bootcamp_Week*_Plan.pdf ./

ENV PORT=8000
EXPOSE 8000

CMD ["sh", "-c", "uvicorn server:app --host 0.0.0.0 --port ${PORT:-8000}"]
