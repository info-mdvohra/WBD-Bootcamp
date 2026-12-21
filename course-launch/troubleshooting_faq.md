# Troubleshooting & Common Errors FAQ

Stuck on an error? Check the top 10 beginner issues below before asking in Q&A.

---

### 1. `AccessDeniedException` when calling AWS Bedrock
- **Cause:** Your AWS IAM role/user doesn't have `bedrock:InvokeModel` permission, or the model isn't enabled in your `AWS_REGION`.
- **Fix:** Check `.env` (`AWS_REGION=us-east-1`), verify Bedrock Model Access in the AWS Console, or refresh your session (`aws sso login`).

### 2. `ValidationException: The provided model identifier is invalid`
- **Cause:** Typo in `BEDROCK_MODEL_ID` or using a cross-region inference profile ID in an unsupported region.
- **Fix:** Verify `BEDROCK_MODEL_ID=us.anthropic.claude-sonnet-4-20250514-v1:0` in `.env`.

### 3. `ModuleNotFoundError: No module named 'boto3'` (or `langchain`, `fastapi`)
- **Cause:** You installed packages globally or forgot to activate `.venv`.
- **Fix:** Activate your virtual environment (`.venv\Scripts\Activate.ps1` on Windows, `source .venv/bin/activate` on Mac/Linux) and run `pip install -r requirements.txt`.

### 4. `json.decoder.JSONDecodeError` in Week 1 (`lab1_starter.py`)
- **Cause:** The LLM returned extra text or ```` ```json ... ``` ```` markdown fences around the JSON.
- **Fix:** Set `temperature=0.0`, forbid markdown fences in your system prompt, and strip fences before `json.loads()` (see `week-01/labs/lab1_solution.py`).

### 5. `FileNotFoundError: datasets/ad_rate_card_2026.pdf` in Week 2
- **Cause:** Running a script from a different working directory.
- **Fix:** Use `Path(__file__).resolve().parent.parent / "datasets" / "ad_rate_card_2026.pdf"` (already built into `lab2_starter.py` and `lab2_solution.py`).

### 6. `AttributeError: 'function' object has no attribute 'name'` in Week 3 (`lab3_starter.py`)
- **Cause:** You forgot to add the `@tool` decorator above `lookup_campaign` or `calculate_cpm`.
- **Fix:** Add `@tool` above both functions (TODO 1 & TODO 2).

### 7. `KeyError` when looking up an unknown campaign ID
- **Cause:** Using `CAMPAIGNS[campaign_id]` instead of `CAMPAIGNS.get(...)`.
- **Fix:** Always use `.get()` and return a helpful string like `"Campaign C-999 not found."` so the agent can recover gracefully.

### 8. `pydantic-core` fails to build with `error: linker 'link.exe' not found`
- **Cause:** Installing old pinned `pydantic==2.9.0` on a brand-new Python version (e.g., Python 3.15).
- **Fix:** Use `pydantic>=2.9.0` (already updated in `requirements.txt`) or use **Python 3.11 / 3.12**.

### 9. MLflow UI shows no runs (`mlflow ui`)
- **Cause:** Running `mlflow ui` from a different folder than where `lab5_solution.py` created `./mlruns`.
- **Fix:** `cd week-05` and run `mlflow ui` from the same folder where you executed the script.

### 10. Docker `port 8000 is already allocated` in Week 6
- **Cause:** Local `uvicorn` is still running on port 8000.
- **Fix:** Stop `uvicorn` (`Ctrl+C`) or map another host port: `docker run --env-file .env -p 8001:8000 wbd-genai-capstone`.
