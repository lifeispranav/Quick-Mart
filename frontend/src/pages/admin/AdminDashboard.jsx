import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Package, ShoppingBag, Users, DollarSign, ArrowLeft, LayoutDashboard } from 'lucide-react';
import api from '../../services/api';

export default function AdminDashboard() {
  const navigate = useNavigate();
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.get('/admin/stats').then((r) => setStats(r.data.stats)).finally(() => setLoading(false));
  }, []);

  const cards = stats ? [
    { label: 'Total Orders', value: stats.totalOrders, icon: ShoppingBag, color: 'var(--accent-primary-light)' },
    { label: 'Revenue', value: `₹${(stats.totalRevenue || 0).toLocaleString('en-IN')}`, icon: DollarSign, color: 'var(--accent-zap-light)' },
    { label: 'Products', value: stats.totalProducts, icon: Package, color: 'var(--accent-success)' },
    { label: 'Users', value: stats.totalUsers, icon: Users, color: '#f472b6' },
  ] : [];

  const adminMenuItems = [
    { label: '📦 Products', desc: 'Add, edit, remove products', path: '/admin/products' },
    { label: '🗺️ Blueprints', desc: 'Manage scenario blueprints', path: '/admin/blueprints' },
    { label: '⚖️ Zap Weights', desc: 'Configure scoring algorithm', path: '/admin/weights' },
    { label: '📋 Orders', desc: 'View all customer orders', path: '/admin/orders' },
  ];

  return (
    <div className="page-no-nav" style={{ padding: '20px 16px', paddingBottom: '40px' }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '24px' }}>
        <button className="btn-icon" onClick={() => navigate('/profile')}><ArrowLeft size={20} /></button>
        <div>
          <h1 style={{ fontSize: '20px', fontWeight: 800 }}>Admin Panel</h1>
          <p style={{ fontSize: '12px', color: 'var(--text-muted)' }}>Quick Dashboard</p>
        </div>
        <LayoutDashboard size={24} color="var(--accent-secondary)" style={{ marginLeft: 'auto' }} />
      </div>

      {/* Stats */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px', marginBottom: '24px' }}>
        {loading
          ? [...Array(4)].map((_, i) => <div key={i} className="skeleton" style={{ height: '90px', borderRadius: 'var(--radius-lg)' }} />)
          : cards.map(({ label, value, icon: Icon, color }, i) => (
            <motion.div
              key={label}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.07 }}
              className="glass-card"
              style={{ padding: '16px' }}
            >
              <Icon size={20} color={color} style={{ marginBottom: '10px' }} />
              <p style={{ fontSize: '22px', fontWeight: 800, color: 'var(--text-primary)' }}>{value}</p>
              <p style={{ fontSize: '12px', color: 'var(--text-muted)', marginTop: '2px' }}>{label}</p>
            </motion.div>
          ))
        }
      </div>

      {/* Menu */}
      <h2 style={{ fontSize: '14px', fontWeight: 700, color: 'var(--text-secondary)', textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: '12px' }}>Manage</h2>
      {adminMenuItems.map(({ label, desc, path }) => (
        <button key={path} onClick={() => navigate(path)} style={{
          width: '100%', display: 'flex', alignItems: 'center', gap: '14px',
          padding: '16px', marginBottom: '10px',
          background: 'var(--glass-1)', border: '1px solid var(--glass-border)',
          borderRadius: 'var(--radius-md)', cursor: 'pointer', textAlign: 'left',
        }}>
          <div style={{ flex: 1 }}>
            <p style={{ fontSize: '15px', fontWeight: 600, color: 'var(--text-primary)', marginBottom: '2px' }}>{label}</p>
            <p style={{ fontSize: '12px', color: 'var(--text-muted)' }}>{desc}</p>
          </div>
          <span style={{ color: 'var(--text-muted)', fontSize: '18px' }}>›</span>
        </button>
      ))}
    </div>
  );
}
