# ShopGEO MCP Server (`https://shopgeo.dev`)

[![anthonymorey/shopgeo-mcp MCP server](https://glama.ai/mcp/servers/anthonymorey/shopgeo-mcp/badges/score.svg)](https://glama.ai/mcp/servers/anthonymorey/shopgeo-mcp)

Audit live ChatGPT Shopping cards, sponsored AI ads, and 4-engine AI Search citations.

- **Website & Live Sandbox:** https://shopgeo.dev
- **Streamable HTTP MCP Endpoint:** `https://shopgeo.dev/mcp`
- **Official MCP Registry ID:** `dev.shopgeo/shopgeo`
- **Agent Docs (`llms.txt`):** https://shopgeo.dev/llms.txt
- **Agent Skill (`SKILL.md`):** https://shopgeo.dev/SKILL.md
- **OpenAPI 3.1 Spec:** https://shopgeo.dev/openapi.json

## Glama MCP Server Listing & Online Inspector

View **[ShopGEO MCP Server on Glama](https://glama.ai/mcp/servers/anthonymorey/shopgeo-mcp)** to:

- browse the server's tool definitions, schemas, and quality score
- test the server online before installing using the [Glama MCP Inspector](https://glama.ai/mcp/inspector)

## Connect in 10 Seconds (Streamable HTTP MCP)

Mint a free 50-credit developer trial key (or fund prepaid USD credits with no monthly seat subscription) at **https://shopgeo.dev**, then add to Claude Code, Cursor, Codex, or Windsurf:

```json
{
  "mcpServers": {
    "shopgeo": {
      "type": "http",
      "url": "https://shopgeo.dev/mcp",
      "headers": {
        "Authorization": "Bearer sg_live_YOUR_API_KEY"
      }
    }
  }
}
```

## Local Stdio Bridge (Claude Desktop)

```json
{
  "mcpServers": {
    "shopgeo": {
      "command": "node",
      "args": ["/path/to/shopgeo-mcp/index.mjs"],
      "env": {
        "SHOPGEO_API_KEY": "sg_live_YOUR_API_KEY"
      }
    }
  }
}
```

## License

MIT


## Ready-to-Import n8n Workflow & Partner Program

- **n8n Workflow JSON:** [`templates/shopgeo-workflow.n8n.json`](templates/shopgeo-workflow.n8n.json) (also at https://shopgeo.dev/templates)
- **Sample Output CSV:** [`templates/shopgeo-sample.csv`](templates/shopgeo-sample.csv)
- **30% Recurring Partner Program:** Agencies, creators & community owners earn 30% recurring on every credit pack at https://shopgeo.dev/partners
