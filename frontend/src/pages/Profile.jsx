import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowLeft, Bell, Settings, Edit2, ArrowUpRight, LogOut } from 'lucide-react';
import useAuthStore from '../store/authStore';

export default function Profile() {
  const navigate = useNavigate();
  const { user, logout } = useAuthStore();

  const handleLogout = () => {
    if (confirm('Sign out of Quick?')) {
      logout();
      navigate('/auth', { replace: true });
    }
  };

  const userName = user?.name || 'User';

  const ActionCard = ({ title, btnText, onClick }) => (
    <div style={{
      background: '#fff',
      borderRadius: '24px',
      padding: '16px',
      display: 'flex',
      flexDirection: 'column',
      justifyContent: 'space-between',
      minHeight: '140px',
      boxShadow: '0 4px 20px rgba(0,0,0,0.03)',
      position: 'relative',
      overflow: 'hidden'
    }}>
      {/* Background Graphic (optional soft wave or color) */}
      <div style={{ position: 'absolute', bottom: '-20px', left: '-20px', width: '100px', height: '100px', background: 'radial-gradient(circle, rgba(249,97,21,0.03) 0%, transparent 70%)', borderRadius: '50%' }} />

      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', position: 'relative', zIndex: 2 }}>
        <h3 style={{ fontSize: '16px', fontWeight: 800, color: '#111', width: '60%', lineHeight: 1.2 }}>{title}</h3>
        <span style={{ fontSize: '20px', fontWeight: 800, color: '#F96115', letterSpacing: '-0.05em' }}>a</span>
      </div>

      <button 
        onClick={onClick}
        style={{
          marginTop: '20px',
          background: '#F5EFE6',
          border: 'none',
          borderRadius: '12px',
          padding: '6px 6px 6px 12px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          cursor: 'pointer',
          position: 'relative',
          zIndex: 2
        }}
      >
        <span style={{ fontSize: '12px', fontWeight: 600, color: '#4A4238' }}>{btnText}</span>
        <div style={{ background: '#fff', borderRadius: '8px', width: '28px', height: '28px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <ArrowUpRight size={16} color="#4A4238" />
        </div>
      </button>
    </div>
  );

  return (
    <motion.div 
      className="page" 
      style={{ minHeight: '100vh', paddingBottom: '100px' }}
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -20 }}
      transition={{ duration: 0.2 }}
    >
      {/* ── Top Bar ──────────────────────────────────────────────── */}
      <div style={{ padding: '20px 16px', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <button 
          onClick={() => navigate(-1)}
          style={{ width: 44, height: 44, borderRadius: '14px', background: '#fff', border: 'none', display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: '0 4px 16px rgba(0,0,0,0.04)', cursor: 'pointer' }}
        >
          <ArrowLeft size={20} color="var(--t1)" />
        </button>
        <div style={{ display: 'flex', gap: '12px' }}>
          <button style={{ width: 44, height: 44, borderRadius: '14px', background: '#fff', border: 'none', display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: '0 4px 16px rgba(0,0,0,0.04)', cursor: 'pointer', position: 'relative' }}>
            <Bell size={20} color="var(--t1)" />
            <div style={{ position: 'absolute', top: 12, right: 12, width: 8, height: 8, background: '#F96115', borderRadius: '50%', border: '2px solid #fff' }} />
          </button>
          <button style={{ width: 44, height: 44, borderRadius: '14px', background: '#fff', border: 'none', display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: '0 4px 16px rgba(0,0,0,0.04)', cursor: 'pointer' }}>
            <Settings size={20} color="var(--t1)" />
          </button>
        </div>
      </div>

      {/* ── Avatar Section ───────────────────────────────────────── */}
      <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', marginTop: '10px', marginBottom: '32px' }}>
        <div style={{ position: 'relative', marginBottom: '16px' }}>
          <div style={{ width: 88, height: 88, borderRadius: '50%', background: '#fff', padding: '4px', boxShadow: '0 8px 24px rgba(0,0,0,0.06)' }}>
            <div style={{ width: '100%', height: '100%', borderRadius: '50%', background: '#e0e0e0', overflow: 'hidden', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <img src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&q=80" alt="Avatar" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
            </div>
          </div>
          <button style={{ position: 'absolute', bottom: 0, right: 0, width: 28, height: 28, borderRadius: '50%', background: '#fff', border: 'none', display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: '0 4px 12px rgba(0,0,0,0.1)', cursor: 'pointer' }}>
            <Edit2 size={12} color="var(--t1)" />
          </button>
        </div>
        <h2 style={{ fontSize: '24px', fontWeight: 800, color: 'var(--t1)', letterSpacing: '-0.02em' }}>{userName}</h2>
      </div>

      {/* ── Quick Pay Card ──────────────────────────────────────── */}
      <div style={{ padding: '0 16px', marginBottom: '24px' }}>
        <div style={{
          background: 'linear-gradient(135deg, #F8E5D4 0%, #E8CDA8 100%)',
          borderRadius: '20px',
          padding: '24px',
          boxShadow: '0 12px 32px rgba(232,205,168,0.3)',
          position: 'relative',
          overflow: 'hidden'
        }}>
          {/* Subtle swoosh graphic */}
          <div style={{ position: 'absolute', top: '-50px', right: '-50px', width: '200px', height: '200px', background: 'linear-gradient(135deg, transparent, rgba(255,255,255,0.4))', borderRadius: '50%', transform: 'rotate(30deg)' }} />

          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '32px', position: 'relative', zIndex: 2 }}>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '2px' }}>
              <span style={{ color: '#F96115', fontWeight: 800, fontSize: '22px', lineHeight: 1 }}>pay</span>
              <span style={{ fontSize: '13px', fontWeight: 700, color: '#4A4238', letterSpacing: '-0.05em' }}>quick</span>
            </div>
            <span style={{ color: '#1A1F71', fontWeight: 900, fontSize: '24px', fontStyle: 'italic', letterSpacing: '-0.02em' }}>VISA</span>
          </div>

          <div style={{ fontSize: '18px', fontWeight: 500, color: '#6A5F52', letterSpacing: '2px', marginBottom: '32px', position: 'relative', zIndex: 2 }}>
            **** **** 3463 2387
          </div>

          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', position: 'relative', zIndex: 2 }}>
            <div>
              <p style={{ fontSize: '11px', color: '#8A7D6B', marginBottom: '4px', fontWeight: 500 }}>Card member</p>
              <p style={{ fontSize: '14px', fontWeight: 700, color: '#4A4238' }}>{userName}</p>
            </div>
            <div style={{ textAlign: 'right' }}>
              <p style={{ fontSize: '11px', color: '#8A7D6B', marginBottom: '4px', fontWeight: 500 }}>Expires</p>
              <p style={{ fontSize: '14px', fontWeight: 700, color: '#4A4238' }}>05/08/2026</p>
            </div>
          </div>
        </div>
      </div>

      {/* ── 2x2 Grid Actions ─────────────────────────────────────── */}
      <div style={{ padding: '0 16px', display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px', marginBottom: '32px' }}>
        <ActionCard title="Your Orders" btnText="See all orders" onClick={() => navigate('/orders')} />
        <ActionCard title="Buy Again" btnText="Visit Buy Again" onClick={() => {}} />
        <ActionCard title="Your Account" btnText="Your Payments" onClick={() => {}} />
        <ActionCard title="Your Lists" btnText="Create a List" onClick={() => {}} />
      </div>

      {/* ── Logout Button ────────────────────────────────────────── */}
      <div style={{ padding: '0 16px' }}>
        <button
          onClick={handleLogout}
          className="glass"
          style={{ width: '100%', padding: '16px', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 12, border: '1px solid rgba(239,68,68,0.15)', background: 'rgba(239,68,68,0.04)', cursor: 'pointer', fontFamily: 'inherit', borderRadius: '16px' }}
        >
          <LogOut size={18} color="var(--danger)" />
          <span style={{ fontSize: 14, fontWeight: 700, color: 'var(--danger)' }}>Sign Out</span>
        </button>
      </div>

    </motion.div>
  );
}
