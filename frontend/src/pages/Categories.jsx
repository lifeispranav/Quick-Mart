import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ShoppingCart, Tag, Laptop, HeartPulse, Coffee, PenTool, BookOpen, Search, Sparkles } from 'lucide-react';

const ALL_CATEGORIES = [
  { id: 'Grocery',     label: 'Grocery',      color: '#E8F5E9', iconColor: '#2E7D32', Icon: ShoppingCart },
  { id: 'Pharma',      label: 'Pharma',       color: '#E3F2FD', iconColor: '#1565C0', Icon: HeartPulse },
  { id: 'Snacks',      label: 'Snacks',       color: '#FFF3E0', iconColor: '#E65100', Icon: Coffee },
  { id: 'Drinks',      label: 'Drinks',       color: '#E0F7FA', iconColor: '#006064', Icon: Coffee },
  { id: 'Hygiene',     label: 'Hygiene',      color: '#FCE4EC', iconColor: '#C2185B', Icon: Tag },
  { id: 'Stationery',  label: 'Stationery',   color: '#FFF8E1', iconColor: '#F57F17', Icon: PenTool },
  { id: 'Electronics', label: 'Electronics',  color: '#ECEFF1', iconColor: '#37474F', Icon: Laptop },
  { id: 'Books',       label: 'Books',        color: '#F3E5F5', iconColor: '#6A1B9A', Icon: BookOpen },
];

export default function Categories() {
  const navigate = useNavigate();

  return (
    <motion.div 
      className="page" 
      style={{ paddingBottom: '100px' }}
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -20 }}
      transition={{ duration: 0.2 }}
    >
      {/* ── Header ────────────────────────────────────────── */}
      <div style={{ padding: '24px 20px 16px', position: 'sticky', top: 0, zIndex: 10 }}>
        <h1 style={{ fontSize: '24px', fontWeight: 800, color: 'var(--t1)', letterSpacing: '-0.02em', marginBottom: '16px' }}>Shop by Category</h1>
        
        {/* Search bar inside categories to jump straight to searching */}
        <div 
          onClick={() => navigate('/search')}
          style={{ 
            background: '#fff', 
            borderRadius: '12px', 
            padding: '12px 16px', 
            display: 'flex', 
            alignItems: 'center', 
            gap: '12px',
            boxShadow: '0 4px 16px rgba(0,0,0,0.03)',
            cursor: 'pointer'
          }}
        >
          <Search size={20} color="var(--t4)" />
          <span style={{ color: 'var(--t4)', fontSize: '15px' }}>What are you looking for?</span>
        </div>
      </div>

      {/* ── Grid ─────────────────────────────────────────── */}
      <div style={{ padding: '8px 20px 32px' }}>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
          {ALL_CATEGORIES.map((cat, i) => {
            const { Icon } = cat;
            return (
              <motion.div
                key={cat.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.05 }}
                onClick={() => navigate(`/search?q=${encodeURIComponent(cat.label)}`)}
                style={{
                  background: cat.color,
                  borderRadius: '20px',
                  padding: '20px 16px',
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: '12px',
                  cursor: 'pointer',
                  boxShadow: '0 4px 16px rgba(0,0,0,0.02)',
                  aspectRatio: '1',
                  position: 'relative',
                  overflow: 'hidden'
                }}
              >
                {/* Decorative circle */}
                <div style={{ position: 'absolute', top: '-20px', right: '-20px', width: '80px', height: '80px', borderRadius: '50%', background: 'rgba(255,255,255,0.4)' }} />
                
                <div style={{ width: '64px', height: '64px', borderRadius: '50%', background: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: '0 4px 12px rgba(0,0,0,0.05)', position: 'relative', zIndex: 2 }}>
                  <Icon size={28} color={cat.iconColor} strokeWidth={2} />
                </div>
                <span style={{ fontSize: '15px', fontWeight: 600, color: 'var(--t2)', position: 'relative', zIndex: 2 }}>{cat.label}</span>
              </motion.div>
            );
          })}
        </div>
      </div>

    </motion.div>
  );
}
