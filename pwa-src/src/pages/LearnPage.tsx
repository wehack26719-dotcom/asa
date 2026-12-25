import { useState } from 'react';
import Card from '../components/Card';

const LESSONS = [
  {
    emoji: '🏪', title: 'What is a Stock?', short: 'Owning a tiny piece of a company.',
    body: [
      'When a company wants to grow, it can sell small pieces of itself called shares (or stocks). If you buy a share of Apple, you own a tiny slice of Apple!',
      'If the company does well and earns more money, more people want to buy shares — so the price goes up. If the company struggles, the price might go down.',
      '💡 Owning stock means you share in both the wins AND the losses of a company.',
    ],
  },
  {
    emoji: '🎲', title: 'What is Risk?', short: 'Sometimes prices go up. Sometimes down.',
    body: [
      'Risk means that when you invest, you might earn money — or you might lose money. Nobody can promise which will happen.',
      'Imagine you buy 1 share of a game company for $10. Next week it releases a super popular game and the price goes to $15 — you made $5! 🎉 But if the game flops, the price might drop to $6.',
      '⚠️ Important: No strategy guarantees you\'ll always make money. Anyone who promises guaranteed profits is not telling the truth.',
    ],
  },
  {
    emoji: '🧺', title: 'What is Diversification?', short: "Don't put all your eggs in one basket!",
    body: [
      'Diversification means spreading your money across many different stocks and industries — technology, food, entertainment, energy, and more.',
      'That way, if one company does badly, the others might do fine and help balance things out.',
      '🧺 Think of it like carrying eggs in many baskets. Dropping one basket doesn\'t ruin your whole collection.',
    ],
  },
  {
    emoji: '⏳', title: 'Long-Term Investing', short: 'Patience is a superpower!',
    body: [
      'Stock prices bounce up and down every day. But over long periods of time, the stock market has generally grown.',
      '⏳ Investors who buy and hold through the ups and downs usually do better than people who panic and sell when prices drop.',
      '⚠️ This is a historical pattern — it doesn\'t guarantee future results. Past performance is not a promise of future gains.',
    ],
  },
  {
    emoji: '🔄', title: 'How Do Prices Change?', short: 'Supply, demand, and news drive prices.',
    body: [
      'Stock prices change because of supply and demand — the same reason a popular toy costs more than a boring one.',
      'If lots of people want to buy a stock (high demand) but few want to sell, the price goes up. If many people want to sell, the price goes down.',
      '📰 Even world events like elections and new laws can move stock prices.',
    ],
  },
  {
    emoji: '⏰', title: 'Understanding Delayed Prices', short: 'The prices you see here are from yesterday.',
    body: [
      'In this app, all prices come from Fin-node (fin-node.net), which provides end-of-day data once per day.',
      'That means the price you see was the closing price from the last trading day — not the price right now.',
      '⏰ Always check the "Last updated" time shown on each stock. In the real world, always use a live quote before making any real investment decision.',
    ],
  },
  {
    emoji: '🏦', title: 'What is a Portfolio?', short: 'Your collection of investments.',
    body: [
      'A portfolio is simply your collection of investments — all the stocks you own, plus any cash you haven\'t invested yet.',
      'In this app, your portfolio shows your virtual cash (you started with $1,000,000), each stock you own, and whether your stocks have gone up or down since you bought them.',
    ],
  },
  {
    emoji: '❓', title: 'Should I Invest Real Money?', short: 'Talk to a trusted adult first!',
    body: [
      'This app uses virtual (pretend) money only. No real money is ever involved.',
      '• 🗣️ Talk to a parent, guardian, or trusted adult first.',
      '• 📚 Keep learning — the more you understand, the better decisions you\'ll make.',
      '• ⚠️ Never invest money you can\'t afford to lose — real investing has real risk.',
      'This app is just for learning and practice. Have fun experimenting!',
    ],
  },
];

export default function LearnPage() {
  const [open, setOpen] = useState<number | null>(null);
  return (
    <div style={{ display: 'flex', flexDirection: 'column', height: '100%' }}>
      <div style={{ background: '#4CAF50', padding: '14px 16px 12px' }}>
        <div style={{ color: '#fff', fontSize: 22, fontWeight: 700 }}>📚 Learn Investing</div>
        <div style={{ color: 'rgba(255,255,255,.85)', fontSize: 14 }}>Tap a topic to read more!</div>
      </div>

      <div style={{ flex: 1, overflowY: 'auto', padding: '12px 16px 90px', display: 'flex', flexDirection: 'column', gap: 10 }}>
        {LESSONS.map((lesson, i) => (
          <Card key={i} onClick={() => setOpen(open === i ? null : i)}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
              <span style={{ fontSize: 28 }}>{lesson.emoji}</span>
              <div style={{ flex: 1 }}>
                <div style={{ fontWeight: 700, fontSize: 15 }}>{lesson.title}</div>
                <div style={{ color: 'var(--muted)', fontSize: 13 }}>{lesson.short}</div>
              </div>
              <span style={{ fontSize: 20, color: 'var(--blue)' }}>{open === i ? '▲' : '▼'}</span>
            </div>
            {open === i && (
              <div style={{ marginTop: 12, borderTop: '1px solid var(--border)', paddingTop: 12, display: 'flex', flexDirection: 'column', gap: 8 }}>
                {lesson.body.map((para, j) => (
                  <p key={j} style={{ fontSize: 14, lineHeight: 1.6, color: 'var(--text)' }}>{para}</p>
                ))}
              </div>
            )}
          </Card>
        ))}

        {/* Disclaimer */}
        <Card style={{ background: '#FFF8E1', border: '1px solid #FFE082' }}>
          <div style={{ fontWeight: 700, fontSize: 15, marginBottom: 8 }}>⚠️ Important Reminder</div>
          <p style={{ fontSize: 13, lineHeight: 1.6, color: 'var(--text)' }}>
            This app is for learning and entertainment only. No real money is ever involved. No investment strategy guarantees profits. Past performance does not predict future results. This is not financial advice. Always consult a trusted adult before making any real investment decisions.
          </p>
        </Card>
      </div>
    </div>
  );
}
