# Week 1: Generative AI & LLM Fundamentals

**Schedule:** Monday – Friday | **Commitment:** 4–5 Hours (Core Track)  
**Tech Stack:** Python 3.10+ • AWS Bedrock (`converse` API) • Databricks Mosaic AI  

---

## Core Objective & Friday Deliverable
- **Objective:** Move from zero to understanding LLM fundamentals, structured prompt engineering, and invoking foundation models on AWS Bedrock and Databricks.
- **Deliverable (Due Friday):** A working Python CLI chatbot using the AWS Bedrock Converse API that extracts structured JSON from unstructured text and tracks token usage (`labs/lab1_starter.py`).

## Weekly Schedule (Mon–Fri)
| Day | Activity | Duration | Outcome |
| :--- | :--- | :--- | :--- |
| **Monday** | Modules 1 & 2 (GenAI & LLM Fundamentals) | 1–1.5 hrs | Understand Transformers, tokens, and inference parameters |
| **Tuesday** | Modules 3 & 4 (Prompting, Bedrock & Databricks) | 1–1.5 hrs | Master JSON prompting & Bedrock `converse()` |
| **Wednesday** | Group Meetup #1 (Doubt Clearing) | 30–45 min | Fix AWS/Python setup & `.env` issues |
| **Thursday** | Expert-Led Technical Session | 60–90 min | Live coding `lab1_solution.py` & WBD ad-brief demo |
| **Friday** | Hands-on Lab 1 + Week 1 Quiz | 1–2 hrs | Push `lab1_starter.py` & score ≥ 7/10 on quiz |

## Prerequisites & Setup
```bash
pip install boto3 python-dotenv
```
Ensure `.env` is configured at the repo root (or in `week-01/`):
```env
AWS_REGION=us-east-1
BEDROCK_MODEL_ID=us.anthropic.claude-sonnet-4-20250514-v1:0
```

## Folder Contents
- `slides/` — PowerPoint decks for Modules 1–4
- `notebooks/` — Interactive Jupyter notebooks (`01_bedrock_basics.ipynb`, `02_prompting_and_json.ipynb`, `03_databricks_intro.ipynb`)
- `labs/` — `lab1_starter.py` (guided TODOs) & `lab1_solution.py` (reference solution)
- `quizzes/week1_quiz.md` — 10-question assessment + instructor answer key
- `resources/cheatsheet_week1.md` — Prompting patterns & Bedrock parameter guide
