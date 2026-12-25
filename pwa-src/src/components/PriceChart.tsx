import { AreaChart, Area, XAxis, YAxis, Tooltip, ResponsiveContainer } from 'recharts';
import type { PricePoint } from '../data/stockStore';

interface Props {
  history: PricePoint[];
  color: string;
}

export default function PriceChart({ history, color }: Props) {
  const data = history.map(p => ({ date: p.date.startsWith('demo') ? '' : p.date.slice(5), close: +p.close.toFixed(2) }));
  return (
    <ResponsiveContainer width="100%" height={160}>
      <AreaChart data={data} margin={{ top: 4, right: 8, left: 0, bottom: 0 }}>
        <defs>
          <linearGradient id={`grad-${color.replace('#','')}`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="5%" stopColor={color} stopOpacity={0.25} />
            <stop offset="95%" stopColor={color} stopOpacity={0} />
          </linearGradient>
        </defs>
        <XAxis dataKey="date" tick={{ fontSize: 10 }} tickLine={false} axisLine={false} interval="preserveStartEnd" />
        <YAxis domain={['auto', 'auto']} tick={{ fontSize: 10 }} tickLine={false} axisLine={false} width={55}
          tickFormatter={v => `$${v}`} />
        <Tooltip
          formatter={(v: unknown) => [`$${Number(v).toFixed(2)}`, 'Price']}
          contentStyle={{ fontSize: 12, borderRadius: 8 }}
        />
        <Area type="monotone" dataKey="close" stroke={color} strokeWidth={2.5}
          fill={`url(#grad-${color.replace('#','')})`} dot={false} />
      </AreaChart>
    </ResponsiveContainer>
  );
}
