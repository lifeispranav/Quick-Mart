import { useRef } from 'react';
import { motion, useMotionValue, useTransform, animate } from 'framer-motion';
import { Check, X } from 'lucide-react';

const SWIPE_THRESHOLD = 80;

export default function SwipeCard({ product, onAccept, onReject }) {
  const x = useMotionValue(0);
  const rotate = useTransform(x, [-200, 200], [-25, 25]);
  const acceptOpacity = useTransform(x, [0, 80], [0, 1]);
  const rejectOpacity = useTransform(x, [-80, 0], [1, 0]);
  const cardOpacity = useTransform(x, [-200, -120, 0, 120, 200], [0, 1, 1, 1, 0]);

  const handleDragEnd = (_, info) => {
    if (info.offset.x > SWIPE_THRESHOLD || info.velocity.x > 400) {
      animate(x, 500, { duration: 0.3, onComplete: onAccept });
    } else if (info.offset.x < -SWIPE_THRESHOLD || info.velocity.x < -400) {
      animate(x, -500, { duration: 0.3, onComplete: onReject });
    } else {
      animate(x, 0, { type: 'spring', stiffness: 300, damping: 20 });
    }
  };

  return (
    <motion.div
      style={{ x, rotate, opacity: cardOpacity, position: 'absolute', width: '100%', cursor: 'grab' }}
      drag="x"
      dragConstraints={{ left: 0, right: 0 }}
      dragElastic={0.8}
      onDragEnd={handleDragEnd}
      whileTap={{ cursor: 'grabbing' }}
    >
      {/* Accept indicator */}
      <motion.div style={{
        position: 'absolute', top: '24px', left: '24px', zIndex: 10,
        background: 'var(--accent-success)',
        borderRadius: 'var(--radius-sm)',
        padding: '6px 14px',
        display: 'flex', alignItems: 'center', gap: '6px',
        opacity: acceptOpacity,
        border: '2px solid #10b981',
      }}>
        <Check size={16} color="white" strokeWidth={3} />
        <span style={{ color: 'white', fontSize: '14px', fontWeight: 700 }}>ADD</span>
      </motion.div>

      {/* Reject indicator */}
      <motion.div style={{
        position: 'absolute', top: '24px', right: '24px', zIndex: 10,
        background: 'var(--accent-danger)',
        borderRadius: 'var(--radius-sm)',
        padding: '6px 14px',
        display: 'flex', alignItems: 'center', gap: '6px',
        opacity: rejectOpacity,
        border: '2px solid #ef4444',
      }}>
        <X size={16} color="white" strokeWidth={3} />
        <span style={{ color: 'white', fontSize: '14px', fontWeight: 700 }}>SKIP</span>
      </motion.div>

      {/* Card */}
      <div className="glass-card" style={{ overflow: 'hidden', userSelect: 'none' }}>
        {/* Product image */}
        <div style={{ height: '260px', background: 'var(--glass-2)', overflow: 'hidden', borderRadius: 'var(--radius-lg) var(--radius-lg) 0 0' }}>
          {product.imageUrl ? (
            <img src={product.imageUrl} alt={product.name} style={{ width: '100%', height: '100%', objectFit: 'cover', pointerEvents: 'none' }} />
          ) : (
            <div style={{ width: '100%', height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '60px' }}>
              🛍️
            </div>
          )}
        </div>

        {/* Product info */}
        <div style={{ padding: '20px' }}>
          <p style={{ fontSize: '12px', color: 'var(--text-muted)', marginBottom: '4px', textTransform: 'uppercase', letterSpacing: '0.05em' }}>{product.brand}</p>
          <h3 style={{ fontSize: '20px', fontWeight: 700, marginBottom: '12px', lineHeight: '1.3' }}>{product.name}</h3>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <span style={{ fontSize: '24px', fontWeight: 800, color: 'var(--accent-zap-light)' }}>₹{product.price}</span>
            <div style={{ display: 'flex', gap: '6px', alignItems: 'center' }}>
              {[...Array(5)].map((_, i) => (
                <span key={i} style={{ fontSize: '14px', opacity: i < Math.round(product.rating) ? 1 : 0.25 }}>⭐</span>
              ))}
              <span style={{ fontSize: '13px', color: 'var(--text-muted)', marginLeft: '4px' }}>{product.rating}</span>
            </div>
          </div>
          <div style={{ marginTop: '12px', display: 'flex', gap: '8px' }}>
            <span className="badge badge-green">🚀 {product.deliverySpeedMinutes} min</span>
            <span className="badge badge-amber">Stock {Math.round(product.availabilityScore * 100)}%</span>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
