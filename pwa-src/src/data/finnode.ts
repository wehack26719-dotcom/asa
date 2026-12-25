// Fin-node free API – https://www.fin-node.net/developers
// Daily end-of-day data. NOT real-time. Attribution: Fin-node (fin-node.net)

export interface PriceBar {
  Date: string;
  Open: number;
  High: number;
  Low: number;
  Close: number;
  Volume: number;
}

export interface FinNodeTicker {
  symbol: string;
  updated: string;
  disclaimer: string;
  prices: PriceBar[];
}

export interface FinNodeIndex {
  tickers: string[];
  attribution: string;
  disclaimer: string;
  generated: string;
}

const BASE = 'https://www.fin-node.net';

export async function fetchIndex(): Promise<FinNodeIndex> {
  const r = await fetch(`${BASE}/api/v1/index.json`);
  if (!r.ok) throw new Error(`Index fetch failed: ${r.status}`);
  return r.json();
}

export async function fetchTicker(symbol: string): Promise<FinNodeTicker> {
  const r = await fetch(`${BASE}/api/v1/${symbol}.json`);
  if (!r.ok) throw new Error(`Ticker fetch failed: ${r.status}`);
  return r.json();
}
