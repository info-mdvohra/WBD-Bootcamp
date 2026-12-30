# AWS Bedrock & Cloud GenAI Deep-Dive (`aws-bedrock-deep-dive/`)

Production-ready, beginner-friendly AWS scripts complementing Weeks 1–6 of the **WBD – GenAI & Agentic AI Bootcamp**.

## Included AWS Assets
| File | AWS Service(s) | What It Demonstrates |
| :--- | :--- | :--- |
| [`01_bedrock_streaming_and_caching.py`](01_bedrock_streaming_and_caching.py) | AWS Bedrock (`converse_stream`) | Real-time token streaming, prompt caching (`cachePoint`), and exponential backoff on `ThrottlingException` |
| [`02_bedrock_knowledge_base_rag.py`](02_bedrock_knowledge_base_rag.py) | Amazon S3 + Bedrock Knowledge Bases | Managed RAG via `bedrock-agent-runtime` `retrieve_and_generate()` with automatic S3 citations |
| [`03_bedrock_guardrails_api.py`](03_bedrock_guardrails_api.py) | AWS Bedrock Guardrails | Attaching `guardrailConfig` to `converse()` + standalone `apply_guardrail()` check |
| [`04_bedrock_agent_lambda_handler.py`](04_bedrock_agent_lambda_handler.py) | Amazon Bedrock Agents + AWS Lambda | Serverless Lambda Action Group handler for `lookup_campaign` and `calculate_cpm` |
| [`iam_least_privilege_policy.json`](iam_least_privilege_policy.json) | AWS IAM | Production least-privilege JSON policy for Bedrock, S3, Secrets Manager & CloudWatch |
| [`aws_deploy_commands.sh`](aws_deploy_commands.sh) | Amazon ECR + App Runner / ECS Fargate | End-to-end Docker push and serverless container deployment commands for Week 6 Capstone |

## Prerequisites
```bash
pip install boto3 python-dotenv
```
Configure `.env` (or use `aws sso login` / an IAM Task Role in ECS/App Runner):
```env
AWS_REGION=us-east-1
BEDROCK_MODEL_ID=us.anthropic.claude-sonnet-4-20250514-v1:0
# Optional for Managed KB & Guardrails scripts:
BEDROCK_KB_ID=your_knowledge_base_id
BEDROCK_GUARDRAIL_ID=your_guardrail_id
BEDROCK_GUARDRAIL_VERSION=DRAFT
```
