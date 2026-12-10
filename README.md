# ShopGEO MCP Server (`https://shopgeo.dev`)

Audit live ChatGPT Shopping cards, sponsored AI ads, and 4-engine AI Search citations.

- **Website & Live Sandbox:** https://shopgeo.dev
- **Streamable HTTP MCP Endpoint:** `https://shopgeo.dev/mcp`
- **Agent Docs (`llms.txt`):** https://shopgeo.dev/llms.txt
- **Agent Skill (`SKILL.md`):** https://shopgeo.dev/SKILL.md
- **OpenAPI 3.1 Spec:** https://shopgeo.dev/openapi.json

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
