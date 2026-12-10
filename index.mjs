#!/usr/bin/env node
import readline from "node:readline";

const MCP_ENDPOINT = process.env.MCP_ENDPOINT || "https://shopgeo.dev/mcp";
const API_KEY = process.env.SHOPGEO_API_KEY || process.env.API_KEY || "";

const rl = readline.createInterface({ input: process.stdin, crlfDelay: Infinity });

async function main() {
  for await (const line of rl) {
    const trimmed = line.trim();
    if (!trimmed) continue;
    let parsed;
    try {
      parsed = JSON.parse(trimmed);
    } catch {
      process.stdout.write(JSON.stringify({ jsonrpc: "2.0", id: null, error: { code: -32700, message: "Parse error" } }) + "\n");
      continue;
    }
    try {
      const headers = { "Content-Type": "application/json" };
      if (API_KEY) headers["Authorization"] = `Bearer ${API_KEY}`;
      const res = await fetch(MCP_ENDPOINT, { method: "POST", headers, body: JSON.stringify(parsed) });
      if (res.status === 202 || res.status === 204) continue;
      const text = await res.text();
      if (text.trim()) process.stdout.write(text.trim() + "\n");
    } catch (err) {
      if ("id" in parsed) {
        process.stdout.write(JSON.stringify({ jsonrpc: "2.0", id: parsed.id, error: { code: -32603, message: String(err) } }) + "\n");
      }
    }
  }
}
main();
