"""
AWS Bedrock Deep-Dive 4: AWS Lambda Action Group Handler for Amazon Bedrock Agents.
Deploy this file to AWS Lambda and attach it as an Action Group on an Amazon Bedrock Agent.
"""

import json

# Sample read-only campaign table (replace with DynamoDB / RDS / Databricks SQL in production)
CAMPAIGNS = {
    "C-102": {"brand": "Apex Sportswear", "spend_usd": 50000, "impressions": 2000000},
    "C-205": {"brand": "Nova Motors", "spend_usd": 80000, "impressions": 2500000},
}


def _param_map(event: dict) -> dict:
    """Convert Bedrock Agent's list of {name, value} parameters into a simple dict."""
    return {p["name"]: p["value"] for p in event.get("parameters", [])}


def lambda_handler(event: dict, context=None) -> dict:
    """Entry point invoked by Amazon Bedrock Agents when executing a tool."""
    action_group = event.get("actionGroup", "CampaignTools")
    api_path = event.get("apiPath", "")
    http_method = event.get("httpMethod", "GET")
    params = _param_map(event)

    if api_path == "/lookup-campaign":
        cid = str(params.get("campaign_id", "")).upper()
        data = CAMPAIGNS.get(cid)
        body = data if data else {"error": f"Campaign {cid} not found."}
    elif api_path == "/calculate-cpm":
        spend = float(params.get("spend_usd", 0))
        impressions = int(params.get("impressions", 0))
        cpm = 0.0 if impressions <= 0 else round((spend / impressions) * 1000, 2)
        body = {"cpm_usd": cpm}
    else:
        body = {"error": f"Unsupported apiPath: {api_path}"}

    # Standard response envelope expected by Amazon Bedrock Agents
    return {
        "messageVersion": "1.0",
        "response": {
            "actionGroup": action_group,
            "apiPath": api_path,
            "httpMethod": http_method,
            "httpStatusCode": 200,
            "responseBody": {
                "application/json": {"body": json.dumps(body)}
            },
        },
    }


if __name__ == "__main__":
    # Quick local smoke test simulating a Bedrock Agent Lambda invocation
    sample_event = {
        "actionGroup": "CampaignTools",
        "apiPath": "/lookup-campaign",
        "httpMethod": "GET",
        "parameters": [{"name": "campaign_id", "value": "C-102"}],
    }
    print(json.dumps(lambda_handler(sample_event), indent=2))
