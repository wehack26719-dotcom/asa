import { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { getAllStocks, getCachedStock } from '../data/stockStore';
import type { Stock } from '../data/stockStore';
import { buy, sell, getCash, getHolding } from '../data/portfolio';
import { usd, pct, shares as fmtShares, friendlyTs } from '../data/format';
import PriceChart from '../components/PriceChart';
import Card from '../components/Card';

export default function StockDetailPage() {
  const { symbol = '' } = useParams();
  const navigate = useNavigate();
  const [stock, setStock] = useState<Stock | null>(null);
  const [cash, setCash] = useState(0);
  const [holding, setHolding] = useState<{ shares: number; avgCost: number } | null>(null);
  const [tab, setTab] = useState<'BUY' | 'SELL'>('BUY');
  const [sharesInput, setSharesInput] = useState('');
  const [msg, setMsg] = useState<{ text: string; ok: boolean } | null>(null);
  const [confirm, setConfirm] = useState(false);

  const refresh = async () => {
    const c = await getCash();
    const h = await getHolding(symbol);
    setCash(c);
    setHolding(h ?? null);
  };

  useEffect(() => {
    const cached = getCachedStock(symbol);
    if (cached) { setStock(cached); }
    else { getAllStocks().then(all => setStock(all.find(s => s.symbol === symbol) ?? null)); }
    refresh();
  }, [symbol]);

  if (!stock) return (
    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', height: '100%' }}>
      <p>Loading…</p>
    </div>
  );

  const color = stock.changePercent >= 0 ? '#2E7D32' : '#C62828';
  const sharesVal = parseFloat(sharesInput);
  const cost = !isNaN(sharesVal) && sharesVal > 0 ? sharesVal * stock.price : 0;

  const handleTrade = async () => {
    setConfirm(false);
    const err = tab === 'BUY'
      ? await buy(symbol, sharesVal, stock.price, stock.isDemo)
      : await sell(symbol, sharesVal, stock.price, stock.isDemo);
    if (err) {
      setMsg({ text: err, ok: false });
    } else {
      setMsg({ text: tab === 'BUY' ? `✅ Bought ${fmtShares(sharesVal)} share(s) of ${symbol}!` : `💸 Sold ${fmtShares(sharesVal)} share(s) of ${symbol}!`, ok: true });
      setSharesInput('');
      await refresh();
    }
  };

  const currentVal = holding ? holding.shares * stock.price : 0;
  const gainLoss = holding ? currentVal - holding.shares * holding.avgCost : 0;

  return (
    <div style={{ display: 'flex', flexDirection: 'column', height: '100%' }}>
      {/* Header */}
      <div style={{ background: 'var(--blue)', padding: '12px 16px', display: 'flex', alignItems: 'center', gap: 10 }}>
        <button onClick={() => navigate(-1)}
          style={{ background: 'rgba(255,255,255,.2)', border: 'none', borderRadius: 20, padding: '5px 12px', color: '#fff', fontSize: 18 }}>
          ‹
        </button>
        <span style={{ color: '#fff', fontSize: 20, fontWeight: 700 }}>{stock.emoji} {stock.symbol}</span>
      </div>

      <div style={{ flex: 1, overflowY: 'auto', padding: '12px 16px 90px', display: 'flex', flexDirection: 'column', gap: 12 }}>

        {stock.isDemo && (
          <div style={{ background: '#FFF3E0', border: '1px solid #FFB74D', borderRadius: 10, padding: '10px 14px', fontSize: 13, color: '#5D4037' }}>
            ⚠️ <strong>Demo prices only</strong> — real data unavailable. These numbers are made up for practice.
          </div>
        )}

        {/* Price card */}
        <Card>
          <div style={{ color: 'var(--muted)', fontSize: 13 }}>{stock.name}</div>
          <div style={{ fontSize: 36, fontWeight: 800, margin: '4px 0' }}>{usd(stock.price)}</div>
          <div style={{ color, fontWeight: 600, fontSize: 15 }}>
            {stock.changePercent >= 0 ? '▲' : '▼'} {pct(stock.changePercent)} from previous close
          </div>
          <div style={{ marginTop: 8, fontSize: 11, color: stock.isDemo ? '#E65100' : '#5D4037', background: stock.isDemo ? '#FFF3E0' : '#FFF8E1', borderRadius: 6, padding: '5px 8px' }}>
            {stock.isDemo
              ? '⚠️ Demo price — not real market data'
              : `⏰ Last updated: ${friendlyTs(stock.updated)} — may be delayed up to 24 h`}
          </div>
        </Card>

        {/* Chart */}
        {stock.history.length >= 2 && (
          <Card style={{ padding: '14px 8px 8px' }}>
            <div style={{ fontWeight: 600, fontSize: 14, marginBottom: 8, paddingLeft: 8 }}>
              Price History ({stock.history.length} trading days)
            </div>
            <PriceChart history={stock.history} color={color} />
          </Card>
        )}

        {/* My position */}
        {holding && (
          <Card style={{ background: '#EFF6FF' }}>
            <div style={{ fontWeight: 700, fontSize: 15, marginBottom: 10 }}>My Position</div>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10 }}>
              <InfoItem label="Shares" value={fmtShares(holding.shares)} />
              <InfoItem label="Avg cost" value={usd(holding.avgCost)} />
              <InfoItem label="Current value" value={usd(currentVal)} />
              <InfoItem label="Gain / Loss" value={usd(gainLoss)} color={gainLoss >= 0 ? 'var(--green)' : 'var(--red)'} />
            </div>
          </Card>
        )}

        {/* Trade panel */}
        <Card>
          <div style={{ fontWeight: 700, fontSize: 17, marginBottom: 2 }}>Practice Trade</div>
          <div style={{ color: 'var(--muted)', fontSize: 13, marginBottom: 12 }}>No real money — practice only! 🎓</div>

          {/* Buy/Sell tabs */}
          <div style={{ display: 'flex', borderRadius: 10, overflow: 'hidden', border: '1.5px solid var(--border)', marginBottom: 12 }}>
            {(['BUY', 'SELL'] as const).map(t => (
              <button key={t} onClick={() => setTab(t)} style={{
                flex: 1, padding: '9px 0', fontWeight: 700, fontSize: 15,
                background: tab === t ? (t === 'BUY' ? 'var(--green)' : 'var(--red)') : '#fff',
                color: tab === t ? '#fff' : 'var(--muted)',
                transition: 'all .15s',
              }}>{t}</button>
            ))}
          </div>

          <div style={{ fontSize: 13, color: 'var(--muted)', marginBottom: 8 }}>
            {tab === 'BUY'
              ? `Cash available: ${usd(cash)}`
              : `Shares owned: ${holding ? fmtShares(holding.shares) : '0'}`}
          </div>

          <input
            type="number"
            min="0"
            step="0.0001"
            value={sharesInput}
            onChange={e => setSharesInput(e.target.value)}
            placeholder="Shares (e.g. 0.5 for half)"
            style={{
              width: '100%', padding: '11px 14px', borderRadius: 10,
              border: '1.5px solid var(--border)', fontSize: 16, marginBottom: 8,
            }}
          />

          {cost > 0 && (
            <div style={{ fontSize: 14, color: 'var(--blue)', fontWeight: 600, marginBottom: 10 }}>
              {tab === 'BUY' ? `Total cost: ${usd(cost)}` : `You'll receive: ${usd(cost)}`}
            </div>
          )}

          <button
            disabled={!sharesVal || sharesVal <= 0}
            onClick={() => setConfirm(true)}
            style={{
              width: '100%', padding: '13px', borderRadius: 12, fontWeight: 700, fontSize: 17,
              background: tab === 'BUY' ? 'var(--green)' : 'var(--red)',
              color: '#fff', opacity: (!sharesVal || sharesVal <= 0) ? 0.4 : 1,
            }}>
            {tab === 'BUY' ? `Buy ${symbol}` : `Sell ${symbol}`}
          </button>
        </Card>

        {msg && (
          <Card style={{ background: msg.ok ? '#F1F8F1' : '#FFF1F0', display: 'flex', alignItems: 'center', gap: 10 }}>
            <span style={{ flex: 1, fontSize: 14 }}>{msg.text}</span>
            <button onClick={() => setMsg(null)} style={{ color: 'var(--blue)', fontWeight: 600, background: 'none', fontSize: 14 }}>OK</button>
          </Card>
        )}

        <p style={{ textAlign: 'center', fontSize: 11, color: 'var(--muted)' }}>
          Price data: Fin-node (fin-node.net) · Daily end-of-day · Not investment advice
        </p>
      </div>

      {/* Confirm dialog */}
      {confirm && (
        <div style={{
          position: 'fixed', inset: 0, background: 'rgba(0,0,0,.5)',
          display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 200, padding: 20
        }}>
          <div style={{ background: '#fff', borderRadius: 20, padding: 24, maxWidth: 340, width: '100%' }}>
            <div style={{ fontWeight: 700, fontSize: 18, marginBottom: 12 }}>Confirm {tab}</div>
            <p style={{ fontSize: 15, marginBottom: 6 }}>
              {tab} {fmtShares(sharesVal)} share(s) of {symbol} at {usd(stock.price)}
            </p>
            <p style={{ fontWeight: 700, fontSize: 15, marginBottom: 10 }}>Total: {usd(cost)}</p>
            <p style={{ fontSize: 13, color: '#E65100', marginBottom: stock.isDemo ? 6 : 16 }}>
              ⚠️ Practice only — no real money involved.
            </p>
            {stock.isDemo && <p style={{ fontSize: 13, color: '#E65100', marginBottom: 16 }}>⚠️ Demo (made-up) prices.</p>}
            <div style={{ display: 'flex', gap: 10 }}>
              <button onClick={() => setConfirm(false)}
                style={{ flex: 1, padding: 12, borderRadius: 10, background: 'var(--border)', fontWeight: 600, fontSize: 15 }}>
                Cancel
              </button>
              <button onClick={handleTrade}
                style={{ flex: 1, padding: 12, borderRadius: 10, background: tab === 'BUY' ? 'var(--green)' : 'var(--red)', color: '#fff', fontWeight: 700, fontSize: 15 }}>
                Confirm
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

function InfoItem({ label, value, color }: { label: string; value: string; color?: string }) {
  return (
    <div>
      <div style={{ fontSize: 11, color: 'var(--muted)' }}>{label}</div>
      <div style={{ fontWeight: 700, fontSize: 15, color: color ?? 'var(--text)' }}>{value}</div>
    </div>
  );
}
