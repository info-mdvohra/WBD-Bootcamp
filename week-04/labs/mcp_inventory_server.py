"""
Week 4 Lab Part B: Minimal Custom Python MCP Server
Run: python labs/mcp_inventory_server.py
"""

from mcp.server.fastmcp import FastMCP

# Create a lightweight MCP server with a clear name
mcp = FastMCP("WBD-AdInventory")


# Expose a read-only tool any MCP-compatible agent can discover and call
@mcp.tool()
def get_ad_inventory_slots(channel: str) -> str:
    """Return available Q4 ad-inventory slots for a channel like 'CTV' or 'Linear'."""
    inventory = {
        "CTV": "12 primetime slots open",
        "Linear": "4 sports slots open",
    }
    return inventory.get(channel, f"No inventory data found for {channel}.")


if __name__ == "__main__":
    mcp.run()  # Starts the MCP server over standard I/O (stdio)
