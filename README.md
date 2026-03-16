# On-Chain Portfolio Tracker (Node/TypeScript)

Backend-first **portfolio aggregation API** for on-chain + CEX positions.

This repo focuses on:
- A clean JSON API for holdings and summaries
- Correct aggregation across chains and assets
- A shape that is easy for a **simple React/Next.js UI** to consume later

> No fancy UI is included on purpose. The interesting part is the aggregation logic and API design.

## Tech Stack

- **Runtime**: Node.js + TypeScript
- **Framework**: Express

## Getting Started

```bash
npm install
npm run dev
```

Then call:

```bash
curl -X POST http://localhost:4002/api/portfolio \
  -H "Content-Type: application/json" \
  -d '{
    "holdings": [
      { "asset": "BTC", "chain": "Bitcoin", "amount": 0.2, "priceUsd": 60000 },
      { "asset": "USDC", "chain": "Ethereum", "amount": 5000, "priceUsd": 1 }
    ]
  }'
```

You should see aggregated USD value, plus breakdowns by chain and asset.

