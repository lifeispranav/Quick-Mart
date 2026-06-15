import { useState, useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowLeft, Check, X, Loader2, ShoppingCart, Heart, Flame } from 'lucide-react';
import api from '../services/api';
import useCartStore from '../store/cartStore';

export default function SwipeSelection() {
  const { state } = useLocation();
  const navigate  = useNavigate();
  const addItem   = useCartStore(s => s.addItem);
  
  // Array of strings (categories) from AI
  const initialCategories = state?.categories || [];

  const [step, setStep] = useState('select-categories'); // 'select-categories', 'swipe', 'done'
  const [selectedCats, setSelectedCats] = useState(initialCategories);
  
  const [groups, setGroups] = useState([]);
  const [currentGroupIndex, setCurrentGroupIndex] = useState(0);
  const [currentItemIndex, setCurrentItemIndex] = useState(0);
  const [loading, setLoading] = useState(false);

  const toggleCat = (cat) => {
    if (selectedCats.includes(cat)) setSelectedCats(selectedCats.filter(c => c !== cat));
    else setSelectedCats([...selectedCats, cat]);
  };

  const startSwiping = async () => {
    if (selectedCats.length === 0) return alert('Select at least one category');
    setLoading(true);
    try {
      // Fetch products for all selected pseudo-categories
      const promises = selectedCats.map(cat => api.get('/products', { params: { search: cat, limit: 10 } }));
      const results = await Promise.all(promises);
      
      let fetchedGroups = [];
      results.forEach((r, idx) => {
        const catProducts = r.data.products || [];
        if (catProducts.length > 0) {
          fetchedGroups.push({
            category: selectedCats[idx],
            items: catProducts.sort(() => Math.random() - 0.5)
          });
        }
      });

      if (fetchedGroups.length === 0) {
        alert('No matching products found for the selected categories. Please try different ones.');
        return;
      }
      
      setGroups(fetchedGroups);
      setCurrentGroupIndex(0);
      setCurrentItemIndex(0);
      setStep('swipe');
    } catch (e) {
      alert('Failed to load products');
    } finally {
      setLoading(false);
    }
  };

  const skipCategory = () => {
    if (currentGroupIndex < groups.length - 1) {
      setCurrentGroupIndex(i => i + 1);
      setCurrentItemIndex(0);
    } else {
      setStep('done');
    }
  };

  const handleSwipe = (direction) => {
    const currentGroup = groups[currentGroupIndex];
    if (!currentGroup) return;
    const currentProduct = currentGroup.items[currentItemIndex];
    if (!currentProduct) return;

    if (direction === 'right') {
      addItem(currentProduct.category, currentProduct);
    }
    
    if (currentItemIndex < currentGroup.items.length - 1) {
      setCurrentItemIndex(i => i + 1);
    } else {
      skipCategory();
    }
  };

  return (
    <motion.div 
      className="page-full" style={{ background: 'var(--bg-gradient)' }}
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -20 }}
      transition={{ duration: 0.25, ease: "easeOut" }}
    >
      {/* Header */}
      <div style={{ padding: '16px 20px', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
          <button className="btn-back" onClick={() => navigate(-1)}><ArrowLeft size={20} /></button>
          <h1 className="heading-lora" style={{ fontSize: 20, fontWeight: 700 }}>Smart Search</h1>
        </div>
        {step === 'swipe' && groups.length > 0 && currentGroupIndex < groups.length && (
          <button onClick={skipCategory} style={{ background: 'transparent', border: 'none', color: 'var(--t3)', fontSize: 14, fontWeight: 600, cursor: 'pointer', textDecoration: 'underline', textUnderlineOffset: 4 }}>
            Skip Category
          </button>
        )}
      </div>

      <div style={{ flex: 1, padding: '10px 20px', display: 'flex', flexDirection: 'column' }}>
        <AnimatePresence mode="wait">
          
          {/* EMPTY STATE */}
          {initialCategories.length === 0 && (
            <motion.div key="empty" initial={{ opacity: 0 }} animate={{ opacity: 1 }} style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center' }}>
              <p style={{ fontSize: 16, color: 'var(--t2)', marginBottom: 20 }}>No items to review.</p>
              <button className="btn btn-primary" onClick={() => navigate('/home')}>Go Home</button>
            </motion.div>
          )}

          {/* STEP 1: SELECT CATEGORIES */}
          {initialCategories.length > 0 && step === 'select-categories' && (
            <motion.div key="cat" initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} style={{ flex: 1 }}>
              <div style={{ textAlign: 'center', marginBottom: 32, marginTop: 20 }}>
                <div style={{ width: 48, height: 48, borderRadius: '16px', background: '#F8FAFC', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 16px', border: '1px solid #E5E7EB' }}>
                  <Flame size={24} color="#111" />
                </div>
                <h2 className="heading-lora" style={{ fontSize: 24, fontWeight: 700, marginBottom: 8, color: '#111' }}>What do you need?</h2>
                <p style={{ fontSize: 15, color: '#6B7280', lineHeight: 1.5 }}>
                  Based on your prompt, here are the usual items people buy. Uncheck what you don't need.
                </p>
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: 12, marginBottom: 40 }}>
                {initialCategories.map((cat, i) => {
                  const isSel = selectedCats.includes(cat);
                  return (
                    <motion.button
                      key={cat}
                      initial={{ opacity: 0, y: 15 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: i * 0.05, duration: 0.3 }}
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                      onClick={() => toggleCat(cat)}
                      style={{
                        display: 'flex', alignItems: 'center', justifyContent: 'space-between',
                        padding: '16px 20px', background: '#fff',
                        border: `1px solid ${isSel ? '#111' : '#E5E7EB'}`,
                        borderRadius: '16px', cursor: 'pointer', fontFamily: 'inherit',
                        transition: 'box-shadow 0.2s, border-color 0.2s', boxShadow: isSel ? '0 4px 12px rgba(0,0,0,0.04)' : 'none'
                      }}
                    >
                      <span style={{ fontSize: 16, fontWeight: 600, color: isSel ? '#111' : '#4B5563' }}>{cat}</span>
                      <motion.div 
                        initial={false}
                        animate={{ 
                          backgroundColor: isSel ? '#111' : 'transparent',
                          borderColor: isSel ? '#111' : '#D1D5DB'
                        }}
                        style={{ width: 24, height: 24, borderRadius: '6px', border: `2px solid`, display: 'flex', alignItems: 'center', justifyContent: 'center' }}
                      >
                        <AnimatePresence>
                          {isSel && (
                            <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} exit={{ scale: 0 }} transition={{ type: "spring", stiffness: 300, damping: 20 }}>
                              <Check size={14} color="#fff" strokeWidth={3} />
                            </motion.div>
                          )}
                        </AnimatePresence>
                      </motion.div>
                    </motion.button>
                  );
                })}
              </div>

              <motion.button 
                whileHover={loading || selectedCats.length === 0 ? {} : { scale: 1.02 }}
                whileTap={loading || selectedCats.length === 0 ? {} : { scale: 0.98 }}
                style={{ width: '100%', padding: '16px', borderRadius: '16px', background: '#111', color: '#fff', fontSize: '16px', fontWeight: 700, border: 'none', cursor: loading || selectedCats.length === 0 ? 'not-allowed' : 'pointer', opacity: loading || selectedCats.length === 0 ? 0.7 : 1, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px' }}
                onClick={startSwiping} 
                disabled={loading || selectedCats.length === 0}
              >
                {loading ? <Loader2 size={20} className="spin" /> : 'Find Best Options'}
              </motion.button>
            </motion.div>
          )}

          {/* STEP 2: SWIPE UI */}
          {step === 'swipe' && groups.length > 0 && groups[currentGroupIndex] && (
            <motion.div key="swipe" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center' }}>
              
              <div style={{ textAlign: 'center', marginBottom: 12 }}>
                <p style={{ fontSize: 13, color: 'var(--t3)', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: 4 }}>
                  Category {currentGroupIndex + 1} of {groups.length}
                </p>
                <h2 className="heading-lora" style={{ fontSize: 24, fontWeight: 700, color: '#111' }}>
                  {groups[currentGroupIndex].category}
                </h2>
                <p style={{ fontSize: 13, color: 'var(--t2)', marginTop: 6 }}>
                  Item {currentItemIndex + 1} of {groups[currentGroupIndex].items.length}
                </p>
              </div>

              <div style={{ position: 'relative', width: '100%', maxWidth: 320, height: 420 }}>
                <AnimatePresence>
                  <motion.div
                    key={groups[currentGroupIndex].items[currentItemIndex]._id}
                    initial={{ scale: 0.95, opacity: 0, y: 20 }}
                    animate={{ scale: 1, opacity: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.9 }}
                    transition={{ duration: 0.2 }}
                    className="glass-card"
                    drag="x"
                    dragConstraints={{ left: 0, right: 0 }}
                    onDragEnd={(e, { offset, velocity }) => {
                      if (offset.x > 100) handleSwipe('right');
                      else if (offset.x < -100) handleSwipe('left');
                    }}
                    style={{
                      position: 'absolute', inset: 0, background: '#fff', borderRadius: 'var(--r-xl)',
                      padding: 24, display: 'flex', flexDirection: 'column', alignItems: 'center',
                      textAlign: 'center', boxShadow: '0 20px 40px rgba(0,0,0,0.06)', border: '1px solid rgba(0,0,0,0.04)'
                    }}
                  >
                    <div style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', width: '100%' }}>
                      {groups[currentGroupIndex].items[currentItemIndex].imageUrl ? (
                        <img src={groups[currentGroupIndex].items[currentItemIndex].imageUrl} alt="prod" style={{ maxWidth: '100%', maxHeight: 200, objectFit: 'contain' }} />
                      ) : (
                        <ShoppingCart size={80} color="var(--t4)" />
                      )}
                    </div>
                    <div style={{ marginTop: 20 }}>
                      <h3 className="heading-lora" style={{ fontSize: 20, fontWeight: 700, marginBottom: 8, lineHeight: 1.3, color: '#111' }}>
                        {groups[currentGroupIndex].items[currentItemIndex].name}
                      </h3>
                      <p style={{ fontSize: 24, fontWeight: 800, color: 'var(--t1)' }}>₹{groups[currentGroupIndex].items[currentItemIndex].price}</p>
                    </div>
                  </motion.div>
                </AnimatePresence>
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', marginTop: 32, gap: 20 }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 24 }}>
                  <button onClick={() => handleSwipe('left')} style={{ width: 64, height: 64, borderRadius: '50%', background: '#fff', border: '1px solid rgba(0,0,0,0.06)', boxShadow: '0 8px 24px rgba(0,0,0,0.04)', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer', color: 'var(--t2)' }}>
                    <X size={28} strokeWidth={2.5} />
                  </button>
                  <button onClick={() => handleSwipe('right')} style={{ width: 64, height: 64, borderRadius: '50%', background: '#111', border: 'none', boxShadow: '0 8px 24px rgba(0,0,0,0.15)', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer', color: '#fff' }}>
                    <Check size={28} strokeWidth={2.5} />
                  </button>
                </div>
              </div>
            </motion.div>
          )}

          {/* STEP 3: DONE */}
          {step === 'done' && (
            <motion.div key="done" initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} style={{ textAlign: 'center', padding: '60px 20px', flex: 1 }}>
              <div style={{ width: 80, height: 80, borderRadius: '50%', background: '#111', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 24px', color: '#fff', boxShadow: '0 8px 32px rgba(0,0,0,0.15)' }}>
                <Check size={40} strokeWidth={3} />
              </div>
              <h2 className="heading-lora" style={{ fontSize: 26, fontWeight: 700, marginBottom: 12, color: '#111' }}>All Done!</h2>
              <p style={{ fontSize: 16, color: 'var(--t2)', marginBottom: 32 }}>Your shortlisted items are in the cart.</p>
              <button className="btn btn-primary" onClick={() => navigate('/cart')} style={{ background: '#111', color: '#fff', border: 'none' }}>
                Go to Checkout
              </button>
            </motion.div>
          )}

        </AnimatePresence>
      </div>
    </motion.div>
  );
}
