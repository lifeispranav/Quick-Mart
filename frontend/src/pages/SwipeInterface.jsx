import { useState, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowLeft, Check, X, Loader2 } from 'lucide-react';
import api from '../services/api';
import useCartStore from '../store/cartStore';
import SwipeCard from '../components/common/SwipeCard';

export default function SwipeInterface() {
  const navigate = useNavigate();
  const { state } = useLocation();
  const { addItem } = useCartStore();

  const blueprint = state?.blueprint;
  const categories = blueprint?.categories || [];

  const [categoryIndex, setCategoryIndex] = useState(0);
  const [products, setProducts] = useState([]);
  const [productIndex, setProductIndex] = useState(0);
  const [loading, setLoading] = useState(false);
  const [done, setDone] = useState(false);
  const [noMoreProducts, setNoMoreProducts] = useState(false);

  const currentCategory = categories[categoryIndex];

  useEffect(() => {
    if (!blueprint) { navigate('/home'); return; }
    loadProducts(currentCategory);
  }, [categoryIndex]);

  const loadProducts = async (category) => {
    setLoading(true);
    setProductIndex(0);
    setNoMoreProducts(false);
    try {
      const res = await api.get('/products', { params: { category, limit: 10 } });
      setProducts(res.data.products || []);
    } catch (err) {
      setProducts([]);
    } finally {
      setLoading(false);
    }
  };

  const advance = () => {
    const nextCategory = categoryIndex + 1;
    if (nextCategory >= categories.length) {
      setDone(true);
      setTimeout(() => navigate('/cart/review'), 1200);
    } else {
      setCategoryIndex(nextCategory);
    }
  };

  const handleAccept = () => {
    const product = products[productIndex];
    if (product) addItem(currentCategory, product);
    advance();
  };

  const handleReject = () => {
    const nextProduct = productIndex + 1;
    if (nextProduct >= products.length) {
      setNoMoreProducts(true);
      setTimeout(advance, 1500);
    } else {
      setProductIndex(nextProduct);
    }
  };

  if (!blueprint) return null;

  const progress = ((categoryIndex) / categories.length) * 100;

  return (
    <div className="page-no-nav" style={{ display: 'flex', flexDirection: 'column', height: '100dvh', background: 'var(--bg-base)' }}>
      {/* Header */}
      <div style={{ padding: '16px 20px 12px', flexShrink: 0 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '16px' }}>
          <button className="btn-icon" onClick={() => navigate(-1)}><ArrowLeft size={20} /></button>
          <div style={{ flex: 1 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '6px' }}>
              <span style={{ fontSize: '13px', color: 'var(--text-muted)' }}>Category {categoryIndex + 1} of {categories.length}</span>
              <span style={{ fontSize: '13px', fontWeight: 600, color: 'var(--accent-secondary)' }}>{currentCategory}</span>
            </div>
            {/* Progress bar */}
            <div style={{ height: '4px', background: 'var(--glass-2)', borderRadius: '2px', overflow: 'hidden' }}>
              <motion.div
                animate={{ width: `${progress}%` }}
                style={{ height: '100%', background: 'var(--gradient-brand)', borderRadius: '2px' }}
              />
            </div>
          </div>
        </div>

        {/* Category chips */}
        <div style={{ display: 'flex', gap: '6px', overflowX: 'auto', scrollbarWidth: 'none', paddingBottom: '4px' }}>
          {categories.map((cat, i) => (
            <div key={cat} style={{
              padding: '4px 10px',
              borderRadius: 'var(--radius-full)',
              background: i < categoryIndex ? 'rgba(16,185,129,0.2)' : i === categoryIndex ? 'rgba(124,58,237,0.2)' : 'var(--glass-1)',
              border: `1px solid ${i < categoryIndex ? 'rgba(16,185,129,0.4)' : i === categoryIndex ? 'var(--accent-primary-light)' : 'var(--glass-border)'}`,
              color: i < categoryIndex ? '#34d399' : i === categoryIndex ? 'var(--accent-secondary)' : 'var(--text-muted)',
              fontSize: '11px', fontWeight: 600, whiteSpace: 'nowrap', flexShrink: 0,
            }}>
              {i < categoryIndex ? '✓ ' : ''}{cat}
            </div>
          ))}
        </div>
      </div>

      {/* Card area */}
      <div style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '0 20px', position: 'relative' }}>
        {loading ? (
          <Loader2 size={32} color="var(--accent-primary-light)" style={{ animation: 'spin 1s linear infinite' }} />
        ) : done ? (
          <motion.div initial={{ scale: 0.8, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} style={{ textAlign: 'center' }}>
            <div style={{ fontSize: '64px', marginBottom: '16px' }}>🎉</div>
            <h2 style={{ fontSize: '22px', fontWeight: 800 }}>All done!</h2>
            <p style={{ color: 'var(--text-secondary)' }}>Heading to your cart...</p>
          </motion.div>
        ) : noMoreProducts ? (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} style={{ textAlign: 'center' }}>
            <div style={{ fontSize: '48px', marginBottom: '12px' }}>😅</div>
            <p style={{ color: 'var(--text-secondary)' }}>No more options for {currentCategory}<br />Moving on...</p>
          </motion.div>
        ) : products.length === 0 ? (
          <div style={{ textAlign: 'center' }}>
            <p style={{ color: 'var(--text-muted)', marginBottom: '16px' }}>No products for "{currentCategory}"</p>
            <button className="btn-secondary" onClick={advance} style={{ width: 'auto', padding: '10px 20px' }}>Skip →</button>
          </div>
        ) : (
          <div style={{ position: 'relative', width: '100%', height: '420px' }}>
            {/* Stack effect: show next card behind */}
            {products[productIndex + 1] && (
              <div style={{
                position: 'absolute', width: '100%',
                transform: 'scale(0.94) translateY(12px)',
                opacity: 0.5, pointerEvents: 'none',
              }}>
                <div className="glass-card" style={{ height: '420px' }} />
              </div>
            )}
            <AnimatePresence mode="wait">
              <SwipeCard
                key={`${categoryIndex}-${productIndex}`}
                product={products[productIndex]}
                onAccept={handleAccept}
                onReject={handleReject}
              />
            </AnimatePresence>
          </div>
        )}
      </div>

      {/* Manual buttons */}
      {!loading && !done && !noMoreProducts && products.length > 0 && (
        <div style={{ padding: '16px 32px 32px', display: 'flex', gap: '20px', justifyContent: 'center', flexShrink: 0 }}>
          <button
            onClick={handleReject}
            style={{
              width: '64px', height: '64px', borderRadius: '50%',
              background: 'rgba(239,68,68,0.15)',
              border: '2px solid rgba(239,68,68,0.4)',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              cursor: 'pointer', transition: 'all 0.2s ease',
            }}
          >
            <X size={28} color="#ef4444" strokeWidth={2.5} />
          </button>
          <button
            onClick={handleAccept}
            style={{
              width: '64px', height: '64px', borderRadius: '50%',
              background: 'rgba(16,185,129,0.15)',
              border: '2px solid rgba(16,185,129,0.4)',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              cursor: 'pointer', transition: 'all 0.2s ease',
            }}
          >
            <Check size={28} color="#10b981" strokeWidth={2.5} />
          </button>
        </div>
      )}

      {/* Hint */}
      {!loading && !done && !noMoreProducts && products.length > 0 && (
        <p style={{ textAlign: 'center', fontSize: '12px', color: 'var(--text-muted)', paddingBottom: '16px', flexShrink: 0 }}>
          ← Swipe left to skip · Swipe right to add →
        </p>
      )}
    </div>
  );
}
