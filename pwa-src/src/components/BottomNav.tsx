import { NavLink } from 'react-router-dom';

const tabs = [
  { to: '/',          label: 'Market',    icon: '📈' },
  { to: '/portfolio', label: 'Portfolio', icon: '💼' },
  { to: '/history',   label: 'History',   icon: '📋' },
  { to: '/learn',     label: 'Learn',     icon: '📚' },
];

export default function BottomNav() {
  return (
    <nav style={{
      position: 'fixed', bottom: 0, left: 0, right: 0,
      background: '#fff',
      borderTop: '1px solid var(--border)',
      display: 'flex',
      paddingBottom: 'env(safe-area-inset-bottom)',
      zIndex: 100,
    }}>
      {tabs.map(t => (
        <NavLink
          key={t.to}
          to={t.to}
          end={t.to === '/'}
          style={({ isActive }) => ({
            flex: 1,
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            padding: '8px 0 6px',
            fontSize: 11,
            fontWeight: 600,
            color: isActive ? 'var(--blue)' : 'var(--muted)',
            gap: 2,
          })}
        >
          <span style={{ fontSize: 22 }}>{t.icon}</span>
          {t.label}
        </NavLink>
      ))}
    </nav>
  );
}
