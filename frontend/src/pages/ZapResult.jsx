import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Zap, Loader2, Star, Trash2, ShoppingBag, AlertCircle } from 'lucide-react';
import useCartStore from '../store/cartStore';

const WEIGHTS_LABELS = {
  personalized: '🧠 Personalized for you',
  admin_global: '⚙️ Platform defaults',
  defaults: '📊 Standard algorithm',
};

export default function ZapResult() {
  const navigate = useNavigate();
  const { items, removeItem, getTotal, weightsSource, clearCart } = useCartStore();
  const [resolving, setResolving] = useState(true);

  useEffect(() => {
    // Simulate a brief "resolving" animation even if data is ready
    const t = setTimeout(() => setResolving(false), 1200);
    return () => clearTimeout(t);
  }, []);

  if (items.length === 0 && !resolving) {
    return (
      <div className="page-no-nav" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', padding: '32px', gap: '20px' }}>
        <AlertCircle size={48} color="var(--text-muted)" />
        <p style={{ color: 'var(--text-secondary)', textAlign: 'center' }}>No products found for your request.<br />Try a different scenario.</p>
        <button className="btn-secondary" onClick={() => navigate('/home')} style={{ width: 'auto', padding: '12px 28px' }}>← Try Again</button>
      </div>
    );
  }

  return (
    <div className="page-no-nav" style={{ display: 'flex', flexDirection: 'column', minHeight: '100dvh' }}>
      {/* Resolving overlay */}
      <AnimatePresence>
        {resolving && (
          <motion.div
            initial={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            style={{
              position: 'fixed', inset: 0, zIndex: 100,
              background: 'var(--bg-base)',
              display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: '24px',
            }}
          >
            <motion.div
              animate={{ scale: [1, 1.2, 1], rotate: [0, 10, -10, 0] }}
              transition={{ repeat: Infinity, duration: 1 }}
            >
              <Zap size={56} color="var(--accent-zap)" fill="var(--accent-zap)" />
            </motion.div>
            <div style={{ textAlign: 'center' }}>
              <h2 style={{ fontSize: '22px', fontWeight: 800, marginBottom: '8px' }}>
                <span className="gradient-text-zap">⚡ Resolving your cart</span>
              </h2>
              <p style={{ color: 'var(--text-muted)', fontSize: '14px' }}>Finding the best products for you...</p>
            </div>
            <div style={{ display: 'flex', gap: '8px' }}>
              {[0, 1, 2].map((i) => (
                <motion.div
                  key={i}
                  animate={{ opacity: [0.3, 1, 0.3] }}
                  transition={{ repeat: Infinity, duration: 1, delay: i * 0.2 }}
                  style={{ width: '8px', height: '8px', borderRadius: '50%', background: 'var(--accent-zap)' }}
                />
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Header */}
      <div style={{ padding: '20px 20px 12px', background: 'linear-gradient(180deg, rgba(245,158,11,0.08) 0%, transparent 100%)' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '4px' }}>
          <Zap size={22} color="var(--accent-zap)" fill="var(--accent-zap)" />
          <h1 style={{ fontSize: '22px', fontWeight: 800 }}>Zap Cart Ready!</h1>
        </div>
        <p style={{ fontSize: '13px', color: 'var(--text-muted)' }}>
          {WEIGHTS_LABELS[weightsSource] || '📊 Algorithm selected the best items'}
        </p>
      </div>

      {/* Items list */}
      <div style={{ flex: 1, padding: '0 16px 160px', overflowY: 'auto' }}>
        <AnimatePresence>
          {items.map((item, i) => (
            <motion.div
              key={item.product._id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, x: -100 }}
              transition={{ delay: resolving ? 0 : i * 0.05 }}
              className="glass-card"
              style={{ display: 'flex', gap: '12px', padding: '14px', marginBottom: '10px' }}
            >
              {/* Image */}
              <div style={{
                width: '72px', height: '72px', borderRadius: 'var(--radius-md)',
                background: 'var(--glass-2)',
                overflow: 'hidden', flexShrink: 0,
              }}>
                {item.product.imageUrl ? (
                  <img src={item.product.imageUrl} alt={item.product.name} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                ) : (
                  <div style={{ width: '100%', height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                    <ShoppingBag size={24} color="var(--text-muted)" />
                  </div>
                )}
              </div>

              {/* Info */}
              <div style={{ flex: 1, minWidth: 0 }}>
                <span className="badge badge-purple" style={{ marginBottom: '4px' }}>{item.category}</span>
                <h3 style={{ fontSize: '14px', fontWeight: 600, color: 'var(--text-primary)', marginBottom: '4px', lineHeight: '1.3', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                  {item.product.name}
                </h3>
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <span style={{ fontSize: '16px', fontWeight: 700, color: 'var(--accent-zap-light)' }}>
                    ₹{item.product.price}
                  </span>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '2px' }}>
                    <Star size={11} color="#f59e0b" fill="#f59e0b" />
                    <span style={{ fontSize: '11px', color: 'var(--text-muted)' }}>{item.product.rating}</span>
                  </div>
                  {item.score && (
                    <span style={{ fontSize: '10px', color: 'var(--text-muted)' }}>score: {item.score}</span>
                  )}
                </div>
              </div>

              {/* Remove */}
              <button
                className="btn-icon"
                style={{ width: '36px', height: '36px', flexShrink: 0 }}
                onClick={() => removeItem(item.product._id)}
              >
                <Trash2 size={16} color="#ef4444" />
              </button>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>

      {/* Sticky footer */}
      <div style={{
        position: 'fixed', bottom: 0, left: '50%', transform: 'translateX(-50%)',
        width: '100%', maxWidth: '430px',
        padding: '16px 20px 32px',
        background: 'rgba(17,17,24,0.98)',
        backdropFilter: 'blur(20px)',
        borderTop: '1px solid var(--glass-border)',
      }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '14px' }}>
          <span style={{ color: 'var(--text-secondary)', fontSize: '14px' }}>{items.length} items</span>
          <span style={{ fontSize: '20px', fontWeight: 800, color: 'var(--text-primary)' }}>₹{getTotal().toFixed(0)}</span>
        </div>
        <button
          className="btn-primary"
          onClick={() => navigate('/cart/review')}
          disabled={items.length === 0}
        >
          <ShoppingBag size={18} /> Proceed to Checkout →
        </button>
      </div>
    </div>
  );
}
