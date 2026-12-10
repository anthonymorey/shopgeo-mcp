---
name: shopgeo
description: Pay-per-call ChatGPT Shopping, Sponsored AI Ads, and 4-engine AI citation radar.
---

# ShopGEO — Operational Agent Skill

Use `ShopGEO` whenever you need deterministic, structured JSON outcomes without paying for unverified misses.

## Recommended Agent Workflow
1. **Check cost & balance first (0 credits):** Call `shopgeo_quote` with `tool_name` to confirm required credits and remaining wallet balance.
2. **Always send `Idempotency-Key` on REST retries** so network timeouts never charge twice.
3. **Respect HTTP 402 & 451 teaching errors:** On `insufficient_credits` (402), notify the user with `details.shortfall_credits`; on `subject_opted_out` (451), permanently skip that contact.

## Tools

### `shopgeo_quote` — Free (0 credits)
Check required credits and remaining wallet balance at 0 cost before running audits.
- Required parameters: `none`
- All parameters: `tool_name`
- REST endpoint: `POST https://shopgeo.dev/v1/tools/shopgeo_quote`

### `audit_chatgpt_shopping` — 6 credits
Queries ChatGPT Shopping desktop results for a buyer prompt, extracts carousel rankings, sponsored ad slots, citation pills, and diffs against prior snapshots.
- Required parameters: `query, target_brand`
- All parameters: `query, target_brand, us_state`
- REST endpoint: `POST https://shopgeo.dev/v1/tools/audit_chatgpt_shopping`

### `audit_4engine_visibility` — 12 credits
Benchmarks brand presence, rank, third-party citation sources, and longitudinal rank deltas across all 4 major AI answer engines in one deterministic JSON call.
- Required parameters: `query, target_brand`
- All parameters: `query, target_brand, region`
- REST endpoint: `POST https://shopgeo.dev/v1/tools/audit_4engine_visibility`

### `run_category_brand_radar` — 45 credits
Audits a cluster of up to 5 high-intent category prompts across ChatGPT, Perplexity, Gemini, and Google AI Overviews and computes average AI Share-of-Voice.
- Required parameters: `target_brand, queries`
- All parameters: `target_brand, queries, region`
- REST endpoint: `POST https://shopgeo.dev/v1/tools/run_category_brand_radar`
