import { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowLeft, Zap, Hand, Loader2, CheckCircle2 } from 'lucide-react';
import api from '../services/api';
import useCartStore from '../store/cartStore';

export default function BlueprintDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const setZapResult = useCartStore((s) => s.setZapResult);

  const [blueprint, setBlueprint] = useState(null);
  const [loading, setLoading] = useState(true);
  const [zapping, setZapping] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    fetchBlueprint();
  }, [id]);

  const fetchBlueprint = async () => {
    try {
      const res = await api.get(`/blueprints/${id}`);
      setBlueprint(res.data.blueprint);
    } catch (err) {
      setError('Blueprint not found');
    } finally {
      setLoading(false);
    }
  };

  const handleZap = async () => {
    setZapping(true);
    setError('');
    try {
      const res = await api.post('/cart/zap', { blueprintId: id });
      setZapResult({ cart: res.data.cart, blueprintId: id, weightsSource: res.data.weightsSource });
      navigate('/cart/zap-result');
    } catch (err) {
      setError(err.response?.data?.message || 'Zap failed. Try again.');
    } finally {
      setZapping(false);
    }
  };

  const handleSwipe = () => {
    navigate('/swipe', { state: { blueprint } });
  };

  if (loading) {
    return (
      <div className="page-no-nav" style={{ display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        <Loader2 size={32} color="var(--accent-primary-light)" style={{ animation: 'spin 1s linear infinite' }} />
      </div>
    );
  }

  if (error || !blueprint) {
    return (
      <div className="page-no-nav" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: '16px', padding: '24px' }}>
        <p style={{ color: 'var(--text-secondary)' }}>{error || 'Blueprint not found'}</p>
        <button className="btn-secondary" onClick={() => navigate('/home')} style={{ width: 'auto', padding: '12px 24px' }}>← Go Home</button>
      </div>
    );
  }

  return (
    <div className="page-no-nav" style={{ display: 'flex', flexDirection: 'column', background: 'radial-gradient(ellipse at top, rgba(124, 58, 237, 0.12) 0%, var(--bg-base) 60%)' }}>
      {/* Header */}
      <div style={{ padding: '16px 20px', display: 'flex', alignItems: 'center', gap: '12px' }}>
        <button className="btn-icon" onClick={() => navigate(-1)}>
          <ArrowLeft size={20} />
        </button>
        <span style={{ fontSize: '16px', fontWeight: 600, color: 'var(--text-secondary)' }}>Blueprint</span>
      </div>

      {/* Hero */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        style={{ padding: '8px 20px 28px', flex: 1 }}
      >
        <div style={{ textAlign: 'center', marginBottom: '32px' }}>
          <motion.div
            initial={{ scale: 0.8 }}
            animate={{ scale: 1 }}
            transition={{ type: 'spring', stiffness: 200 }}
            style={{ fontSize: '72px', marginBottom: '16px' }}
          >
            {blueprint.emoji}
          </motion.div>
          <h1 style={{ fontSize: '28px', fontWeight: 800, marginBottom: '8px' }}>{blueprint.title}</h1>
          <p style={{ color: 'var(--text-secondary)', fontSize: '15px', lineHeight: '1.5', maxWidth: '280px', margin: '0 auto' }}>
            {blueprint.description}
          </p>
        </div>

        {/* Categories */}
        <div className="glass-card" style={{ padding: '20px', marginBottom: '24px' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' }}>
            <span style={{ fontSize: '14px', fontWeight: 700, color: 'var(--text-secondary)', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
              What you'll get
            </span>
            <span className="badge badge-purple">{blueprint.categories.length} items</span>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
            {blueprint.categories.map((cat, i) => (
              <motion.div
                key={cat}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.06 }}
                style={{ display: 'flex', alignItems: 'center', gap: '12px' }}
              >
                <div style={{
                  width: '28px', height: '28px', borderRadius: '50%',
                  background: 'rgba(124, 58, 237, 0.2)',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  flexShrink: 0,
                }}>
                  <CheckCircle2 size={14} color="var(--accent-secondary)" />
                </div>
                <span style={{ fontSize: '15px', color: 'var(--text-primary)', fontWeight: 500 }}>{cat}</span>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Tags */}
        {blueprint.tags?.length > 0 && (
          <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap', marginBottom: '32px' }}>
            {blueprint.tags.map((tag) => (
              <span key={tag} className="badge badge-purple">#{tag}</span>
            ))}
          </div>
        )}

        {error && (
          <div style={{ background: 'rgba(239, 68, 68, 0.1)', border: '1px solid rgba(239, 68, 68, 0.3)', borderRadius: 'var(--radius-md)', padding: '12px 16px', marginBottom: '20px', color: '#ef4444', fontSize: '14px' }}>
            {error}
          </div>
        )}
      </motion.div>

      {/* CTAs — sticky bottom */}
      <div style={{
        padding: '20px',
        paddingBottom: 'calc(20px + var(--safe-bottom))',
        borderTop: '1px solid var(--glass-border)',
        background: 'rgba(17, 17, 24, 0.95)',
        backdropFilter: 'blur(20px)',
        display: 'flex',
        flexDirection: 'column',
        gap: '12px',
      }}>
        <button className="btn-zap" onClick={handleZap} disabled={zapping}>
          {zapping
            ? <><Loader2 size={20} style={{ animation: 'spin 1s linear infinite' }} /> Resolving your cart...</>
            : <><Zap size={20} fill="white" /> ⚡ Zap It — Auto Pick Best</>
          }
        </button>
        <button className="btn-secondary" onClick={handleSwipe} disabled={zapping}>
          <Hand size={18} /> Pick Myself (Swipe Mode)
        </button>
      </div>
    </div>
  );
}
