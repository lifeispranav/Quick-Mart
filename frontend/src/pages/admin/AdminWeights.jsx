import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowLeft, Save, Info } from 'lucide-react';
import api from '../../services/api';

function WeightSlider({ label, value, onChange, color }) {
  return (
    <div style={{ marginBottom: '20px' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px' }}>
        <span style={{ fontSize: '14px', fontWeight: 600, color: 'var(--text-primary)' }}>{label}</span>
        <span style={{ fontSize: '16px', fontWeight: 800, color }}>{Math.round(value * 100)}%</span>
      </div>
      <input
        type="range" min="0" max="100" step="1"
        value={Math.round(value * 100)}
        onChange={(e) => onChange(Number(e.target.value) / 100)}
        style={{ width: '100%', accentColor: color, height: '6px', cursor: 'pointer' }}
      />
      <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: '4px' }}>
        <span style={{ fontSize: '11px', color: 'var(--text-muted)' }}>0%</span>
        <span style={{ fontSize: '11px', color: 'var(--text-muted)' }}>100%</span>
      </div>
    </div>
  );
}

export default function AdminWeights() {
  const navigate = useNavigate();
  const [weights, setWeights] = useState({ availWeight: 0.5, ratingWeight: 0.3, priceWeight: 0.2 });
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    api.get('/admin/weights/global').then((r) => {
      const w = r.data.weights;
      setWeights({ availWeight: w.availWeight, ratingWeight: w.ratingWeight, priceWeight: w.priceWeight });
    }).finally(() => setLoading(false));
  }, []);

  const total = weights.availWeight + weights.ratingWeight + weights.priceWeight;
  const isValid = Math.abs(total - 1) <= 0.02;

  const handleWeightChange = (key, val) => {
    setWeights((w) => ({ ...w, [key]: Math.round(val * 100) / 100 }));
    setSaved(false);
  };

  const handleSave = async () => {
    if (!isValid) return;
    setSaving(true);
    try {
      // Normalize to exactly 1.0
      const normalized = {
        availWeight: Math.round(weights.availWeight * 1000) / 1000,
        ratingWeight: Math.round(weights.ratingWeight * 1000) / 1000,
        priceWeight: Math.round((1 - weights.availWeight - weights.ratingWeight) * 1000) / 1000,
      };
      await api.put('/admin/weights/global', normalized);
      setSaved(true);
    } catch (err) {
      alert(err.response?.data?.message || 'Error saving weights');
    } finally {
      setSaving(false);
    }
  };

  const previewScore = () => {
    // Example: Availability=0.9, Rating=4.5/5=0.9, Price=₹50 (normalized 0.3)
    const s = weights.availWeight * 0.9 + weights.ratingWeight * 0.9 - weights.priceWeight * 0.3;
    return s.toFixed(3);
  };

  return (
    <div className="page-no-nav" style={{ padding: '20px 16px', paddingBottom: '40px' }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '24px' }}>
        <button className="btn-icon" onClick={() => navigate('/admin')}><ArrowLeft size={20} /></button>
        <div>
          <h1 style={{ fontSize: '20px', fontWeight: 800 }}>Zap Weights</h1>
          <p style={{ fontSize: '12px', color: 'var(--text-muted)' }}>Global scoring configuration</p>
        </div>
      </div>

      {/* Formula display */}
      <div className="glass" style={{ padding: '16px', marginBottom: '24px' }}>
        <div style={{ display: 'flex', gap: '8px', alignItems: 'flex-start', marginBottom: '8px' }}>
          <Info size={16} color="var(--accent-secondary)" style={{ flexShrink: 0, marginTop: '1px' }} />
          <p style={{ fontSize: '13px', color: 'var(--text-secondary)', lineHeight: '1.5' }}>
            Score = (<span style={{ color: 'var(--accent-primary-light)' }}>{Math.round(weights.availWeight * 100)}%</span> × Avail) + (<span style={{ color: 'var(--accent-success)' }}>{Math.round(weights.ratingWeight * 100)}%</span> × Rating) − (<span style={{ color: 'var(--accent-zap-light)' }}>{Math.round(weights.priceWeight * 100)}%</span> × Price)
          </p>
        </div>
        <p style={{ fontSize: '12px', color: 'var(--text-muted)' }}>
          Preview score (high avail, high rating, low price): <strong style={{ color: 'var(--accent-secondary)' }}>{previewScore()}</strong>
        </p>
      </div>

      {loading ? (
        [...Array(3)].map((_, i) => <div key={i} className="skeleton" style={{ height: '60px', borderRadius: 'var(--radius-md)', marginBottom: '16px' }} />)
      ) : (
        <div className="glass-card" style={{ padding: '20px', marginBottom: '20px' }}>
          <WeightSlider
            label="🚀 Availability Weight"
            value={weights.availWeight}
            onChange={(v) => handleWeightChange('availWeight', v)}
            color="var(--accent-primary-light)"
          />
          <WeightSlider
            label="⭐ Rating Weight"
            value={weights.ratingWeight}
            onChange={(v) => handleWeightChange('ratingWeight', v)}
            color="var(--accent-success)"
          />
          <WeightSlider
            label="💰 Price Weight (inverse)"
            value={weights.priceWeight}
            onChange={(v) => handleWeightChange('priceWeight', v)}
            color="var(--accent-zap-light)"
          />

          {/* Sum indicator */}
          <div style={{
            padding: '12px',
            borderRadius: 'var(--radius-md)',
            background: isValid ? 'rgba(16,185,129,0.1)' : 'rgba(239,68,68,0.1)',
            border: `1px solid ${isValid ? 'rgba(16,185,129,0.3)' : 'rgba(239,68,68,0.3)'}`,
            textAlign: 'center',
          }}>
            <span style={{ fontSize: '14px', fontWeight: 600, color: isValid ? '#10b981' : '#ef4444' }}>
              {isValid ? '✓ Weights sum to ~100%' : `⚠ Weights sum to ${Math.round(total * 100)}% (must be 100%)`}
            </span>
          </div>
        </div>
      )}

      <motion.button
        whileTap={{ scale: 0.98 }}
        className="btn-primary"
        onClick={handleSave}
        disabled={saving || !isValid}
        style={{ background: saved ? 'linear-gradient(135deg, #10b981, #059669)' : undefined }}
      >
        {saving ? 'Saving...' : saved ? '✓ Saved!' : <><Save size={18} /> Save Global Weights</>}
      </motion.button>

      {/* Info */}
      <div className="glass" style={{ padding: '14px', marginTop: '16px' }}>
        <p style={{ fontSize: '12px', color: 'var(--text-muted)', lineHeight: '1.6' }}>
          💡 <strong>Personalized weights</strong> override these for users with 5+ orders.<br />
          You can override per-user via <code style={{ color: 'var(--accent-secondary)', fontSize: '11px' }}>PUT /admin/weights/user/:id</code>
        </p>
      </div>
    </div>
  );
}
