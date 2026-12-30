#!/usr/bin/env bash
# Deploy Week 6 Capstone FastAPI Container to Amazon ECR + AWS App Runner / ECS Fargate
# Prerequisite: AWS CLI v2 authenticated (`aws sso login`) & Docker running.

set -euo pipefail

AWS_REGION="${AWS_REGION:-us-east-1}"
AWS_ACCOUNT_ID="$(aws sts get-caller-identity --query Account --output text)"
REPO_NAME="wbd-genai-capstone"
ECR_URI="${AWS_ACCOUNT_ID}.dkr.ecr.${AWS_REGION}.amazonaws.com/${REPO_NAME}"

echo "1. Creating ECR repository (if not exists)..."
aws ecr describe-repositories --repository-names "${REPO_NAME}" --region "${AWS_REGION}" >/dev/null 2>&1 || \
  aws ecr create-repository --repository-name "${REPO_NAME}" --region "${AWS_REGION}"

echo "2. Authenticating Docker to Amazon ECR..."
aws ecr get-login-password --region "${AWS_REGION}" | \
  docker login --username AWS --password-stdin "${AWS_ACCOUNT_ID}.dkr.ecr.${AWS_REGION}.amazonaws.com"

echo "3. Building & pushing Capstone image (no .env baked into image!)..."
docker build -t "${REPO_NAME}:latest" ./week-06-capstone
docker tag "${REPO_NAME}:latest" "${ECR_URI}:latest"
docker push "${ECR_URI}:latest"

echo "Image pushed to: ${ECR_URI}:latest"
echo "Next: Attach IAM Task/Instance Role (iam_least_privilege_policy.json) in AWS App Runner or Amazon ECS Fargate."
