import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Package, ChevronRight, Clock, Loader2, Zap } from 'lucide-react';
import api from '../services/api';

const STATUS_COLOR = {
  processing:       { bg: 'rgba(245,158,11,0.1)',   text: '#f59e0b' },
  dispatched:       { bg: 'rgba(124,58,237,0.1)',    text: '#a78bfa' },
  out_for_delivery: { bg: 'rgba(16,185,129,0.1)',    text: '#34d399' },
  delivered:        { bg: 'rgba(16,185,129,0.12)',   text: '#10b981' },
  failed:           { bg: 'rgba(239,68,68,0.1)',     text: '#f87171' },
};

export default function Orders() {
  const navigate = useNavigate();
  const [orders,  setOrders]  = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.get('/orders').then(r => setOrders(r.data.orders || [])).finally(() => setLoading(false));
  }, []);

  return (
    <div className="page">
      <div style={{ padding: '20px 16px 12px' }}>
        <h1 style={{ fontSize: '22px', fontWeight: 800 }}>Orders</h1>
        <p style={{ fontSize: '13px', color: 'var(--t3)', marginTop: '2px' }}>Your order history</p>
      </div>

      {loading ? (
        <div style={{ display: 'flex', justifyContent: 'center', padding: '40px' }}>
          <Loader2 size={28} color="var(--t3)" className="spin" />
        </div>
      ) : orders.length === 0 ? (
        <div style={{ textAlign: 'center', padding: '60px 32px' }}>
          <Package size={48} color="var(--t4)" style={{ marginBottom: '12px' }} />
          <p style={{ color: 'var(--t3)', marginBottom: '16px' }}>No orders yet</p>
          <button className="btn btn-primary" style={{ width: 'auto', padding: '12px 24px', borderRadius: 'var(--r-full)' }} onClick={() => navigate('/home')}>
            Start Shopping
          </button>
        </div>
      ) : (
        <div style={{ padding: '0 16px' }}>
          {orders.map((o, i) => {
            const sc = STATUS_COLOR[o.status] || STATUS_COLOR.processing;
            return (
              <motion.div
                key={o._id}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.05 }}
                className="card-press"
                style={{ padding: '14px', marginBottom: '8px', display: 'flex', gap: '12px', alignItems: 'center' }}
                onClick={() => navigate(`/orders/track/${o._id}`)}
              >
                {/* Icon */}
                <div style={{ width: 44, height: 44, borderRadius: 'var(--r-md)', background: sc.bg, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                  <Package size={20} color={sc.text} />
                </div>
                {/* Info */}
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '4px' }}>
                    <span style={{ fontSize: '14px', fontWeight: 700 }}>₹{o.totalAmount}</span>
                    <span style={{ fontSize: '11px', padding: '2px 8px', background: sc.bg, color: sc.text, borderRadius: 'var(--r-full)', fontWeight: 600 }}>
                      {o.status}
                    </span>
                  </div>
                  <p style={{ fontSize: '12px', color: 'var(--t3)', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                    {o.items?.length} item{o.items?.length !== 1 ? 's' : ''} · #{o._id.slice(-8).toUpperCase()}
                  </p>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '4px', marginTop: '4px' }}>
                    <Clock size={11} color="var(--t4)" />
                    <span style={{ fontSize: '11px', color: 'var(--t4)' }}>
                      {new Date(o.createdAt).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit' })}
                    </span>
                  </div>
                  {o.paymentStatus === 'pending' && (
                    <div style={{ marginTop: '12px' }}>
                      <motion.button 
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.98 }}
                        animate={{ boxShadow: ['0 0 0 0 rgba(17,17,17,0.3)', '0 0 0 6px rgba(17,17,17,0)'] }}
                        transition={{ repeat: Infinity, duration: 1.5 }}
                        onClick={(e) => { e.stopPropagation(); navigate(`/orders/pay/${o._id}`); }}
                        style={{ padding: '8px 16px', borderRadius: '8px', background: '#111', color: '#fff', fontSize: '13px', fontWeight: 700, border: 'none', display: 'flex', alignItems: 'center', gap: '6px', cursor: 'pointer' }}
                      >
                        <Zap size={14} color="#F59E0B" fill="#F59E0B" /> Pay Now
                      </motion.button>
                    </div>
                  )}
                </div>
                <ChevronRight size={16} color="var(--t4)" />
              </motion.div>
            );
          })}
        </div>
      )}
    </div>
  );
}
