# Module 0: Environment Setup Guide (Windows & macOS)

Welcome to the **WBD – GenAI & Agentic AI Bootcamp**! Complete this 15-minute setup before starting Week 1 so every lab and notebook runs smoothly.

---

## 1. Install Required Tools
1. **Python 3.11 or 3.12** *(Recommended for full compatibility with `faiss-cpu`, `ragas`, and `mlflow`)*:
   - Download from [python.org/downloads](https://www.python.org/downloads/).
   - **Windows:** Check **"Add Python to PATH"** during installation.
2. **VS Code:** Download from [code.visualstudio.com](https://code.visualstudio.com/) and install the **Python** + **Jupyter** extensions.
3. **Git:** Download from [git-scm.com](https://git-scm.com/).
4. **Docker Desktop** *(Needed in Week 6)*: Download from [docker.com/products/docker-desktop](https://www.docker.com/products/docker-desktop/).

---

## 2. Clone the Repository & Create a Virtual Environment

### Windows (PowerShell)
```powershell
git clone <your-bootcamp-repo-url>
cd Bootcamp
python -m venv .venv
.venv\Scripts\Activate.ps1
pip install -r requirements.txt
```
> **PowerShell Execution Policy Tip:** If `Activate.ps1` is blocked, run once:  
> `Set-ExecutionPolicy -ExecutionPolicy RemoteSigned -Scope CurrentUser`

### macOS / Linux
```bash
git clone <your-bootcamp-repo-url>
cd Bootcamp
python3 -m venv .venv
source .venv/bin/activate
pip install -r requirements.txt
```

---

## 3. Configure AWS Bedrock Credentials (`.env`)
1. Copy the template file:
   ```bash
   cp .env.example .env
   ```
2. Open `.env` and fill in your sandbox values:
   ```env
   AWS_REGION=us-east-1
   BEDROCK_MODEL_ID=us.anthropic.claude-sonnet-4-20250514-v1:0
   BEDROCK_EMBED_MODEL_ID=amazon.titan-embed-text-v2:0
   ```
3. Authenticate with AWS (either via `aws sso login` or `AWS_ACCESS_KEY_ID` / `AWS_SECRET_ACCESS_KEY` in `.env`).
4. **Never commit `.env` to Git!** (`.env` should stay local; only `.env.example` is committed.)

---

## 4. Verify Your Setup (30-Second Smoke Test)
Run this in your terminal with `.venv` active:
```bash
python -c "import boto3, dotenv, fastapi, pypdf; print('Core imports OK!')"
```
If you see `Core imports OK!`, you are ready for **Week 1**!
