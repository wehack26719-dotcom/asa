export default function DisclaimerBanner() {
  return (
    <div style={{
      background: '#FFF8E1',
      borderBottom: '1px solid #FFE082',
      padding: '7px 16px',
      fontSize: 12,
      color: '#5D4037',
      display: 'flex',
      gap: 6,
      alignItems: 'center',
    }}>
      <span>⏰</span>
      <span>Prices are <strong>end-of-day snapshots</strong>, not live. Check each stock for the last updated time. Provided by <a href="https://fin-node.net" target="_blank" rel="noopener noreferrer" style={{ color: 'var(--blue-dk)' }}>Fin-node</a>.</span>
    </div>
  );
}
