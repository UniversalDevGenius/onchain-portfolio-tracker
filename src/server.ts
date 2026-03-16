import express from "express";
import cors from "cors";

const app = express();
app.use(cors());
app.use(express.json());

interface Holding {
  asset: string;
  chain: string;
  amount: number;
  priceUsd: number;
}

interface PortfolioSummary {
  totalValueUsd: number;
  byChain: Record<string, number>;
  byAsset: Record<string, number>;
}

function summarizePortfolio(holdings: Holding[]): PortfolioSummary {
  const byChain: Record<string, number> = {};
  const byAsset: Record<string, number> = {};

  for (const h of holdings) {
    const value = h.amount * h.priceUsd;
    byChain[h.chain] = (byChain[h.chain] ?? 0) + value;
    byAsset[h.asset] = (byAsset[h.asset] ?? 0) + value;
  }

  const totalValueUsd = holdings.reduce((sum, h) => sum + h.amount * h.priceUsd, 0);
  return { totalValueUsd, byChain, byAsset };
}

app.get("/", (_req, res) => {
  res.json({
    name: "On-Chain Portfolio Tracker",
    status: "ok",
    message: "POST /api/portfolio with holdings to get a summary.",
  });
});

app.post("/api/portfolio", (req, res) => {
  const { holdings } = req.body ?? {};

  if (!Array.isArray(holdings)) {
    return res.status(400).json({ error: "holdings must be an array" });
  }

  const normalized: Holding[] = [];
  for (const raw of holdings) {
    if (!raw) continue;
    const { asset, chain, amount, priceUsd } = raw;
    if (!asset || !chain || typeof amount !== "number" || typeof priceUsd !== "number") {
      return res.status(400).json({ error: "each holding must have asset, chain, amount (number), priceUsd (number)" });
    }
    normalized.push({ asset, chain, amount, priceUsd });
  }

  const summary = summarizePortfolio(normalized);

  res.json({
    holdings: normalized,
    summary,
    notes: [
      "In a real system, balances would come from on-chain RPCs and CEX APIs.",
      "This service is intentionally backend-first: minimal UI, focus on correct aggregation.",
      "The same API can be consumed by a very simple React/Next.js front-end."
    ],
  });
});

const port = process.env.PORT || 4002;
app.listen(port, () => {
  console.log(`On-Chain Portfolio Tracker listening on http://localhost:${port}`);
});

