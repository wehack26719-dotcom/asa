import { openDB } from 'idb';
import type { DBSchema, IDBPDatabase } from 'idb';

const STARTING_CASH = 1_000_000;

interface StockKidsDB extends DBSchema {
  holdings: {
    key: string;
    value: { symbol: string; shares: number; avgCost: number };
  };
  transactions: {
    key: number;
    value: {
      id?: number;
      symbol: string;
      type: 'BUY' | 'SELL';
      shares: number;
      price: number;
      total: number;
      ts: number;
      isDemo: boolean;
    };
    indexes: { byTs: number };
  };
  meta: {
    key: string;
    value: { key: string; value: number };
  };
}

let _db: IDBPDatabase<StockKidsDB> | null = null;

async function getDB() {
  if (_db) return _db;
  _db = await openDB<StockKidsDB>('stockkids', 1, {
    upgrade(db) {
      db.createObjectStore('holdings', { keyPath: 'symbol' });
      const txStore = db.createObjectStore('transactions', { keyPath: 'id', autoIncrement: true });
      txStore.createIndex('byTs', 'ts');
      db.createObjectStore('meta', { keyPath: 'key' });
    },
  });
  return _db;
}

export async function getCash(): Promise<number> {
  const db = await getDB();
  const row = await db.get('meta', 'cash');
  return row?.value ?? STARTING_CASH;
}

async function setCash(amount: number) {
  const db = await getDB();
  await db.put('meta', { key: 'cash', value: amount });
}

export async function getHoldings() {
  const db = await getDB();
  return db.getAll('holdings');
}

export async function getHolding(symbol: string) {
  const db = await getDB();
  return db.get('holdings', symbol);
}

export async function getTransactions() {
  const db = await getDB();
  const all = await db.getAllFromIndex('transactions', 'byTs');
  return all.reverse();
}

export async function buy(
  symbol: string,
  shares: number,
  price: number,
  isDemo: boolean
): Promise<string | null> {
  if (shares <= 0) return 'Shares must be greater than zero.';
  const total = shares * price;
  const cash = await getCash();
  if (total > cash) return `Not enough cash. You have $${cash.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}.`;

  const db = await getDB();
  const existing = await db.get('holdings', symbol);
  const newShares = (existing?.shares ?? 0) + shares;
  const newAvg = existing
    ? ((existing.shares * existing.avgCost) + (shares * price)) / newShares
    : price;

  await db.put('holdings', { symbol, shares: newShares, avgCost: newAvg });
  await setCash(cash - total);
  await db.add('transactions', { symbol, type: 'BUY', shares, price, total, ts: Date.now(), isDemo });
  return null;
}

export async function sell(
  symbol: string,
  shares: number,
  price: number,
  isDemo: boolean
): Promise<string | null> {
  if (shares <= 0) return 'Shares must be greater than zero.';
  const db = await getDB();
  const existing = await db.get('holdings', symbol);
  if (!existing) return `You don't own any shares of ${symbol}.`;
  if (shares > existing.shares) return `You only own ${existing.shares.toFixed(4)} shares of ${symbol}.`;

  const total = shares * price;
  const cash = await getCash();
  const remaining = existing.shares - shares;

  if (remaining < 0.00001) {
    await db.delete('holdings', symbol);
  } else {
    await db.put('holdings', { ...existing, shares: remaining });
  }
  await setCash(cash + total);
  await db.add('transactions', { symbol, type: 'SELL', shares, price, total, ts: Date.now(), isDemo });
  return null;
}
