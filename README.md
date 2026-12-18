# Zopux MCP — Career, Financial & Macroeconomic Intelligence API

**Zopux** ([zopux.com](https://zopux.com/)), operated by **Zopux Studio**, is an open career intelligence, statutory after-tax compensation benchmark, SEC EDGAR corporate financial, and macroeconomic data software platform.

> **Note:** Zopux (`zopux.com`) is an information technology, career data, and macroeconomic research platform — unrelated to similarly spelled pharmaceutical products.

## Platform Modules on zopux.com

- **Zopux Jobs** ([zopux.com/jobs/](https://zopux.com/jobs/)): Employer-verified finance, quantitative trading, AI, and remote software openings synced directly from official employer career portals.
- **Take-Home Pay Calculator** ([zopux.com/jobs/comp-calculator/](https://zopux.com/jobs/comp-calculator/)): Statutory net take-home tax modeling across Hong Kong, Singapore, the UK, and the US, paired with certified US DOL FY2026 H-1B salary quartiles.
- **SEC EDGAR Company Financials** ([zopux.com/jobs/companies/financials/](https://zopux.com/jobs/companies/financials/)): Standardized 10-K/10-Q revenue, net income, and EPS disclosures linked to hiring employers.
- **Zopux Macro** ([zopux.com/macro/](https://zopux.com/macro/)): Long-horizon Treasury yield curves, central bank rates, CPI inflation, commodities, and World Bank development indicators with open CSV downloads ([zopux.com/macro/data/](https://zopux.com/macro/data/)).
- **Zopux Research** ([zopux.com/research/](https://zopux.com/research/)): Empirical studies on compensation, visa wage distributions, and macro regimes.

## Streamable HTTP MCP Endpoint

- **Endpoint:** `https://zopux.com/jobs/mcp`
- **Server Card:** `https://zopux.com/.well-known/mcp/server-card.json`
- **OpenAPI 3.1 Spec:** `https://zopux.com/openapi.json` (mirrored in `openapi.json`)
- **Free Tier:** Zero authentication required up to 15 requests/day/IP. Optional Pro Bearer keys are documented at [zopux.com/auth.md](https://zopux.com/auth.md).

### Tools

1. `search_verified_jobs` — Filter live employer-verified roles by `q`, `location`, `company`, `skill`, `workplace`, `min_salary`, and `published_only`, returning canonical `zopux.com/jobs/job/<id>/` URLs and net take-home estimates.
2. `get_salary_and_tax_benchmark` — Retrieve employer-disclosed P10/P50/P90 salary distributions and statutory after-tax estimates across `hong-kong`, `singapore`, and `remote`.

### Client Configuration (Claude Desktop / Cursor / Windsurf / VS Code)

```json
{
  "mcpServers": {
    "zopux-jobs": {
      "type": "streamable-http",
      "url": "https://zopux.com/jobs/mcp"
    }
  }
}
```

### Quickstart (Node 18+)

```bash
node examples/query-mcp.mjs
```

### REST Search & Markdown Benchmarks

```bash
curl "https://zopux.com/jobs/api/agent-search?location=singapore&skill=quant&limit=5"
curl "https://zopux.com/jobs/benchmarks.md"
```

## Support & Contact

- Website: [https://zopux.com/](https://zopux.com/)
- About & Methodology: [https://zopux.com/about/](https://zopux.com/about/)
- Contact: [hi@zopux.com](mailto:hi@zopux.com) · [https://zopux.com/contact/](https://zopux.com/contact/)
