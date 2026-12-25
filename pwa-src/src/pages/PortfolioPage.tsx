import { useEffect, useState } from 'react';
import { getCash, getHoldings } from '../data/portfolio';
import { getAllStocks } from '../data/stockStore';
import type { Stock } from '../data/stockStore';
import { usd, shares as fmtShares } from '../data/format';
import { getMeta } from '../data/companyMeta';
import Card from '../components/Card';

export default function PortfolioPage() {
  const [cash, setCash] = useState(0);
  const [holdings, setHoldings] = useState<{ symbol: string; shares: number; avgCost: number }[]>([]);
  const [stocks, setStocks] = useState<Stock[]>([]);

  useEffect(() => {
    getCash().then(setCash);
    getHoldings().then(setHoldings);
    getAllStocks().then(setStocks);
  }, []);

  const getPrice = (symbol: string) => stocks.find(s => s.symbol === symbol)?.price ?? 0;

  const marketValue = holdings.reduce((sum, h) => sum + h.shares * getPrice(h.symbol), 0);
  const totalGainLoss = holdings.reduce((sum, h) => sum + (getPrice(h.symbol) - h.avgCost) * h.shares, 0);
  const total = cash + marketValue;

  return (
    <div style={{ display: 'flex', flexDirection: 'column', height: '100%' }}>
      <div style={{ background: 'var(--blue)', padding: '14px 16px 12px' }}>
        <div style={{ color: '#fff', fontSize: 22, fontWeight: 700 }}>💼 My Portfolio</div>
        <div style={{ color: 'rgba(255,255,255,.85)', fontSize: 15, marginTop: 2 }}>Total: {usd(total)}</div>
      </div>

      <div style={{ flex: 1, overflowY: 'auto', padding: '12px 16px 90px', display: 'flex', flexDirection: 'column', gap: 12 }}>

        {/* Summary */}
        <Card>
          <div style={{ fontWeight: 700, fontSize: 17, marginBottom: 12 }}>Summary</div>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
            <SummaryItem label="💵 Virtual Cash" value={usd(cash)} />
            <SummaryItem label="📊 Stocks" value={usd(marketValue)} />
            <SummaryItem label="💰 Total" value={usd(total)} color="var(--blue)" />
            <SummaryItem label="📈 Gain / Loss" value={usd(totalGainLoss)} color={totalGainLoss >= 0 ? 'var(--green)' : 'var(--red)'} />
          </div>
          <p style={{ marginTop: 12, fontSize: 13, color: 'var(--muted)' }}>
            You started with $1,000,000 in virtual money. Practice buying and selling without any risk!
          </p>
        </Card>

        {/* Holdings */}
        {holdings.length === 0 ? (
          <Card style={{ textAlign: 'center', padding: 32 }}>
            <div style={{ fontSize: 48 }}>🛒</div>
            <div style={{ fontWeight: 700, fontSize: 17, marginTop: 8 }}>No stocks yet!</div>
            <div style={{ color: 'var(--muted)', fontSize: 14, marginTop: 4 }}>Go to the Market tab and practice buying some stocks.</div>
          </Card>
        ) : (
          <>
            <div style={{ fontWeight: 700, fontSize: 17 }}>My Stocks</div>
            {holdings.map(h => {
              const meta = getMeta(h.symbol);
              const price = getPrice(h.symbol);
              const cv = h.shares * price;
              const gl = cv - h.shares * h.avgCost;
              return (
                <Card key={h.symbol} style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                  <span style={{ fontSize: 28 }}>{meta.emoji}</span>
                  <div style={{ flex: 1 }}>
                    <div style={{ fontWeight: 700, fontSize: 15 }}>{h.symbol}</div>
                    <div style={{ color: 'var(--muted)', fontSize: 13 }}>{fmtShares(h.shares)} shares · avg {usd(h.avgCost)}</div>
                  </div>
                  <div style={{ textAlign: 'right' }}>
                    <div style={{ fontWeight: 700, fontSize: 15 }}>{usd(cv)}</div>
                    <div style={{ fontSize: 13, fontWeight: 600, color: gl >= 0 ? 'var(--green)' : 'var(--red)' }}>{usd(gl)}</div>
                  </div>
                </Card>
              );
            })}
          </>
        )}
      </div>
    </div>
  );
}

function SummaryItem({ label, value, color }: { label: string; value: string; color?: string }) {
  return (
    <div>
      <div style={{ fontSize: 12, color: 'var(--muted)' }}>{label}</div>
      <div style={{ fontWeight: 700, fontSize: 16, color: color ?? 'var(--text)' }}>{value}</div>
    </div>
  );
}
