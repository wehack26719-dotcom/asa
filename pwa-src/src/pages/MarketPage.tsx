import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { getAllStocks, refreshAll } from '../data/stockStore';
import type { Stock } from '../data/stockStore';
import { usd, pct } from '../data/format';
import DisclaimerBanner from '../components/DisclaimerBanner';
import Card from '../components/Card';

export default function MarketPage() {
  const [stocks, setStocks] = useState<Stock[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [query, setQuery] = useState('');
  const [refreshing, setRefreshing] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    getAllStocks()
      .then(setStocks)
      .catch(() => setError('Could not load stock data. Check your connection.'))
      .finally(() => setLoading(false));
  }, []);

  const handleRefresh = async () => {
    setRefreshing(true);
    try { setStocks(await refreshAll()); } catch { /* keep existing */ }
    setRefreshing(false);
  };

  const filtered = stocks.filter(s =>
    s.symbol.toLowerCase().includes(query.toLowerCase()) ||
    s.name.toLowerCase().includes(query.toLowerCase())
  );

  return (
    <div style={{ display: 'flex', flexDirection: 'column', height: '100%' }}>
      {/* Header */}
      <div style={{ background: 'var(--blue)', padding: '14px 16px 12px', display: 'flex', alignItems: 'center', gap: 8 }}>
        <span style={{ color: '#fff', fontSize: 22, fontWeight: 700, flex: 1 }}>📈 Stock Market</span>
        <button onClick={handleRefresh} disabled={refreshing}
          style={{ background: 'rgba(255,255,255,.2)', border: 'none', borderRadius: 20, padding: '5px 12px', color: '#fff', fontSize: 13, fontWeight: 600 }}>
          {refreshing ? '…' : '↻ Refresh'}
        </button>
      </div>

      <DisclaimerBanner />

      {/* Search */}
      <div style={{ padding: '10px 16px 6px' }}>
        <input
          value={query}
          onChange={e => setQuery(e.target.value)}
          placeholder="🔍  Search stocks by name or symbol…"
          style={{
            width: '100%', padding: '10px 14px', borderRadius: 24,
            border: '1.5px solid var(--border)', fontSize: 15, background: '#fff',
          }}
        />
      </div>

      {/* Content */}
      <div style={{ flex: 1, overflowY: 'auto', padding: '8px 16px 80px' }}>
        {loading && (
          <div style={{ textAlign: 'center', marginTop: 60 }}>
            <div style={{ fontSize: 40 }}>⏳</div>
            <p style={{ marginTop: 12, color: 'var(--muted)' }}>Loading stock prices…</p>
          </div>
        )}
        {error && (
          <div style={{ textAlign: 'center', marginTop: 60 }}>
            <div style={{ fontSize: 40 }}>⚠️</div>
            <p style={{ marginTop: 12 }}>{error}</p>
            <button onClick={() => window.location.reload()}
              style={{ marginTop: 16, background: 'var(--blue)', color: '#fff', padding: '10px 24px', borderRadius: 20, fontWeight: 600 }}>
              Try Again
            </button>
          </div>
        )}
        {!loading && !error && filtered.length === 0 && (
          <p style={{ textAlign: 'center', marginTop: 40, color: 'var(--muted)' }}>No stocks match your search.</p>
        )}
        {!loading && !error && filtered.map(stock => (
          <Card key={stock.symbol} onClick={() => navigate(`/stock/${stock.symbol}`)}
            style={{ marginBottom: 10, display: 'flex', alignItems: 'center', gap: 12 }}>
            <span style={{ fontSize: 32, minWidth: 44, textAlign: 'center' }}>{stock.emoji}</span>
            <div style={{ flex: 1, minWidth: 0 }}>
              <div style={{ fontWeight: 700, fontSize: 16 }}>{stock.symbol}</div>
              <div style={{ color: 'var(--muted)', fontSize: 13, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{stock.name}</div>
              {stock.isDemo && <div style={{ color: '#E65100', fontSize: 11, marginTop: 2 }}>⚠️ Demo price</div>}
            </div>
            <div style={{ textAlign: 'right' }}>
              <div style={{ fontWeight: 700, fontSize: 16 }}>{usd(stock.price)}</div>
              <div style={{ fontSize: 13, color: stock.changePercent >= 0 ? 'var(--green)' : 'var(--red)', fontWeight: 600 }}>
                {pct(stock.changePercent)}
              </div>
            </div>
          </Card>
        ))}
        {!loading && !error && (
          <p style={{ textAlign: 'center', fontSize: 11, color: 'var(--muted)', marginTop: 12, padding: '0 8px' }}>
            Price data: Fin-node (fin-node.net) · Daily end-of-day snapshots · Not investment advice
          </p>
        )}
      </div>
    </div>
  );
}
