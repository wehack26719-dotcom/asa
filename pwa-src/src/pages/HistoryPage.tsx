import { useEffect, useState } from 'react';
import { getTransactions } from '../data/portfolio';
import { usd, shares as fmtShares } from '../data/format';
import { getMeta } from '../data/companyMeta';
import Card from '../components/Card';

type Tx = Awaited<ReturnType<typeof getTransactions>>[number];

export default function HistoryPage() {
  const [txs, setTxs] = useState<Tx[]>([]);

  useEffect(() => { getTransactions().then(setTxs); }, []);

  return (
    <div style={{ display: 'flex', flexDirection: 'column', height: '100%' }}>
      <div style={{ background: 'var(--blue)', padding: '14px 16px 12px' }}>
        <div style={{ color: '#fff', fontSize: 22, fontWeight: 700 }}>📋 Trade History</div>
      </div>

      <div style={{ flex: 1, overflowY: 'auto', padding: '12px 16px 90px', display: 'flex', flexDirection: 'column', gap: 10 }}>
        {txs.length === 0 ? (
          <div style={{ textAlign: 'center', marginTop: 60 }}>
            <div style={{ fontSize: 48 }}>📭</div>
            <div style={{ fontWeight: 700, fontSize: 17, marginTop: 8 }}>No trades yet!</div>
            <div style={{ color: 'var(--muted)', fontSize: 14, marginTop: 4 }}>Your buy and sell history will appear here.</div>
          </div>
        ) : (
          txs.map(tx => {
            const meta = getMeta(tx.symbol);
            const isBuy = tx.type === 'BUY';
            const color = isBuy ? 'var(--green)' : 'var(--red)';
            const dateStr = new Date(tx.ts).toLocaleString('en-US', {
              month: 'short', day: 'numeric', year: 'numeric',
              hour: 'numeric', minute: '2-digit',
            });
            return (
              <Card key={tx.id} style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                <span style={{ fontSize: 22 }}>{isBuy ? '🟢' : '🔴'}</span>
                <div style={{ flex: 1 }}>
                  <div style={{ display: 'flex', gap: 6, alignItems: 'center' }}>
                    <span style={{ fontWeight: 700, color, fontSize: 14 }}>{tx.type}</span>
                    <span style={{ fontWeight: 700, fontSize: 15 }}>{meta.emoji} {tx.symbol}</span>
                  </div>
                  <div style={{ fontSize: 13, color: 'var(--muted)' }}>
                    {fmtShares(tx.shares)} share(s) @ {usd(tx.price)}
                  </div>
                  <div style={{ fontSize: 11, color: 'var(--muted)' }}>{dateStr}</div>
                  {tx.isDemo && <div style={{ fontSize: 11, color: '#E65100' }}>⚠️ Demo price — not a real trade</div>}
                </div>
                <div style={{ fontWeight: 700, fontSize: 15, color }}>
                  {isBuy ? '-' : '+'}{usd(tx.total)}
                </div>
              </Card>
            );
          })
        )}
      </div>
    </div>
  );
}
