import { useLocation, useNavigate } from 'react-router-dom';
import { Home, ClipboardList, ShoppingBag, User, LayoutGrid } from 'lucide-react';
import useCartStore from '../../store/cartStore';

const NAV = [
  { path: '/home',       Icon: Home,          label: 'Home'       },
  { path: '/categories', Icon: LayoutGrid,    label: 'Categories' },
  { path: '/cart',       Icon: ShoppingBag,   label: 'Cart', badge: true },
  { path: '/profile',    Icon: User,          label: 'Account'    },
];

export default function BottomNav() {
  const loc       = useLocation();
  const navigate  = useNavigate();
  const count     = useCartStore(s => s.getItemCount());

  return (
    <nav style={{
      position: 'fixed',
      bottom: 0,
      left: '50%',
      transform: 'translateX(-50%)',
      width: '100%',
      maxWidth: '430px',
      zIndex: 200,
      background: '#ffffff',
      borderTop: '1px solid rgba(0,0,0,0.05)',
      boxShadow: '0 -10px 40px rgba(0,0,0,0.03)',
      display: 'flex',
      padding: '4px 16px 12px',
    }}>
      {NAV.map(({ path, Icon, label, badge }) => {
        const active = loc.pathname === path || (path !== '/home' && loc.pathname.startsWith(path));
        return (
          <button
            key={path}
            onClick={() => navigate(path)}
            style={{
              flex: 1,
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'center',
              height: '54px',
              background: 'transparent',
              border: 'none',
              cursor: 'pointer',
              color: active ? 'var(--t1)' : 'var(--t4)',
              transition: 'all 0.3s ease',
              position: 'relative',
              gap: '4px'
            }}
          >
            <Icon size={24} strokeWidth={active ? 2.5 : 2} color={active ? 'var(--accent-orange)' : 'currentColor'} />
            <span style={{ fontSize: '11px', fontWeight: active ? 600 : 500 }}>{label}</span>
            {badge && count > 0 && !active && (
              <span style={{
                position: 'absolute',
                top: 8, right: '25%',
                background: 'var(--danger)',
                width: 8, height: 8,
                borderRadius: '50%',
              }} />
            )}
          </button>
        );
      })}
    </nav>
  );
}
