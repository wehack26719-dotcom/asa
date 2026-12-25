export const usd = (n: number) =>
  n.toLocaleString('en-US', { style: 'currency', currency: 'USD' });

export const pct = (n: number) =>
  `${n >= 0 ? '+' : ''}${n.toFixed(2)}%`;

export const shares = (n: number) =>
  n % 1 === 0 ? n.toString() : n.toFixed(4).replace(/\.?0+$/, '');

export const friendlyTs = (iso: string) => {
  if (iso === 'unavailable') return '⚠️ Unavailable';
  try {
    return new Date(iso).toLocaleString('en-US', {
      month: 'short', day: 'numeric', year: 'numeric',
      hour: 'numeric', minute: '2-digit', timeZoneName: 'short',
    });
  } catch {
    return iso;
  }
};
