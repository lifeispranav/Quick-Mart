import { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Search, X, Loader2, Star, ShoppingCart, Zap, ShoppingBag,
  ChevronRight, Clock, Tag, TrendingUp, Filter, Flame, Check, Mic, ArrowRight, Sparkles
} from 'lucide-react';
import api from '../services/api';
import useAuthStore from '../store/authStore';
import useCartStore from '../store/cartStore';

const CATEGORIES = [
  { id: '',            label: 'All',          Icon: TrendingUp  },
  { id: 'Grocery',     label: 'Grocery',      Icon: ShoppingCart },
  { id: 'Pharma',      label: 'Pharma',       Icon: Tag         },
  { id: 'Snacks',      label: 'Snacks',       Icon: Tag         },
  { id: 'Drinks',      label: 'Drinks',       Icon: Tag         },
  { id: 'Hygiene',     label: 'Hygiene',      Icon: Tag         },
  { id: 'Stationery',  label: 'Stationery',   Icon: Tag         },
  { id: 'Electronics', label: 'Electronics',  Icon: Tag         },
  { id: 'Books',       label: 'Books',        Icon: Tag         },
];

export default function Home() {
  const navigate       = useNavigate();
  const { user }       = useAuthStore();
  const { addItem, getItemCount } = useCartStore();

  const [products, setProducts] = useState([]);
  const [loading,  setLoading]  = useState(true);
  const [category, setCategory] = useState('');
  const [search,   setSearch]   = useState('');
  const [searchMode, setSearchMode] = useState('normal'); // 'normal', 'ai', 'zap'
  const [addedItems, setAddedItems] = useState({});

  const [aiLoading, setAiLoading] = useState(false);
  const [isListening, setIsListening] = useState(false);

  const inputRef = useRef(null);
  const timerRef = useRef(null);
  const modeTimerRef = useRef(null);
  const pressStartTime = useRef(0);
  const recScrollRef = useRef(null);
  const [recScrollProgress, setRecScrollProgress] = useState(0);

  const handleRecScroll = () => {
    if (recScrollRef.current) {
      const { scrollLeft, scrollWidth, clientWidth } = recScrollRef.current;
      const maxScroll = scrollWidth - clientWidth;
      if (maxScroll > 0) {
        setRecScrollProgress(scrollLeft / maxScroll);
      }
    }
  };

  useEffect(() => { fetch(); }, [category]);

  const fetch = async () => {
    setLoading(true);
    try {
      const p = { limit: 40 };
      if (category) p.category = category;
      const r = await api.get('/products', { params: p });
      setProducts(r.data.products || []);
    } catch { setProducts([]); }
    finally  { setLoading(false); }
  };

  const handleZap = async () => {
    if (!search.trim()) {
      alert('Please type what you want to Zap first! e.g. "I need party supplies"');
      return;
    }
    setAiLoading(true);
    try {
      const r = await api.post('/cart/zap', { naturalText: search });
      useCartStore.getState().setZapResult({ cart: r.data.cart || [], weightsSource: r.data.weightsSource });
      const subtotal = useCartStore.getState().getTotal();
      const total = subtotal >= 299 ? subtotal : subtotal + 29;
      navigate('/checkout', { state: { total } });
    } catch (e) {
      console.error(e);
      alert('Zap failed. Try again.');
    } finally {
      setAiLoading(false);
    }
  };

  const handleAiSearch = async () => {
    if (!search.trim()) return;
    setAiLoading(true);
    try {
      const r = await api.post('/cart/ai-parse', { text: search });
      navigate('/swipe-selection', { state: { categories: r.data.categories } });
    } catch (e) {
      alert('AI Search failed. Try again.');
    } finally {
      setAiLoading(false);
    }
  };

  const handleSubmit = () => {
    if (!search.trim()) return;
    if (searchMode === 'zap') handleZap();
    else if (searchMode === 'ai') handleAiSearch();
    else navigate(`/search?q=${encodeURIComponent(search)}`);
  };

  const startListening = () => {
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SpeechRecognition) return alert('Voice search is not supported in your browser.');
    const recognition = new SpeechRecognition();
    
    recognition.onstart = () => setIsListening(true);
    recognition.onresult = (event) => {
      setSearch(event.results[0][0].transcript);
    };
    recognition.onerror = () => setIsListening(false);
    recognition.onend = () => setIsListening(false);
    
    recognition.start();
  };

  const displayed = products;

  return (
    <motion.div 
      className="page" 
      style={{ minHeight: '100vh', paddingBottom: '80px' }}
      initial={{ opacity: 0, scale: 0.98 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.98 }}
      transition={{ duration: 0.2 }}
    >
      {/* ── Quick Ref Header ────────────────────────────────────────── */}
      <div style={{ padding: '20px 24px 0' }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '32px' }}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '5px', cursor: 'pointer', padding: '4px' }}>
            <div style={{ width: 16, height: 2, background: 'var(--t1)', borderRadius: 2 }} />
            <div style={{ width: 22, height: 2, background: 'var(--t1)', borderRadius: 2 }} />
          </div>
          <h1 style={{ fontSize: '20px', fontWeight: 800, color: 'var(--t1)', letterSpacing: '-0.02em', display: 'flex', alignItems: 'center', gap: '2px' }}>
            quick<span style={{ color: 'var(--accent)', fontSize: '24px', lineHeight: 0, marginTop: '-12px' }}>.</span>
          </h1>
          <ShoppingBag size={22} color="var(--t1)" strokeWidth={1.5} onClick={() => navigate('/cart')} style={{ cursor: 'pointer' }} />
        </div>

        {/* ── Search ───────────────────────────────────────────────── */}
        <div style={{ padding: '0 8px', marginBottom: '32px' }}>
          <div className={searchMode === 'zap' ? 'zap-mode-bar' : searchMode === 'ai' ? 'ai-mode-bar' : 'normal-mode-bar'} style={{ 
            borderRadius: 'var(--r-full)', 
            padding: '6px 6px 6px 16px', 
            display: 'flex', 
            alignItems: 'center', 
          }}>
            <div
              className={searchMode === 'normal' ? 'reverb-wrapper' : ''}
              style={{ padding: '4px', cursor: 'pointer', display: 'flex', alignItems: 'center' }}
              onPointerDown={(e) => {
                e.preventDefault();
                pressStartTime.current = Date.now();
                modeTimerRef.current = setInterval(() => {
                  setSearchMode(prev => {
                    const next = prev === 'normal' ? 'ai' : prev === 'ai' ? 'zap' : 'normal';
                    if (window.navigator?.vibrate) window.navigator.vibrate(50);
                    return next;
                  });
                }, 800);
              }}
              onPointerUp={(e) => {
                e.preventDefault();
                if (modeTimerRef.current) {
                  clearInterval(modeTimerRef.current);
                  modeTimerRef.current = null;
                }
                if (Date.now() - pressStartTime.current < 400) {
                  setSearchMode(prev => {
                    const next = prev === 'normal' ? 'ai' : prev === 'ai' ? 'zap' : 'normal';
                    if (window.navigator?.vibrate) window.navigator.vibrate(50);
                    return next;
                  });
                }
              }}
              onPointerLeave={() => {
                if (modeTimerRef.current) {
                  clearInterval(modeTimerRef.current);
                  modeTimerRef.current = null;
                }
              }}
            >
              {searchMode === 'normal' && <Search size={20} color="var(--t4)" />}
              {searchMode === 'ai' && <Sparkles size={20} color="var(--prime-blue)" />}
              {searchMode === 'zap' && <Zap size={20} color="var(--accent-orange)" fill="var(--accent-orange)" className="animate-zap-icon" />}
            </div>
            <input
              type="search"
              className="input"
              placeholder={searchMode === 'zap' ? "Zap Mode..." : searchMode === 'ai' ? "Direct AI Search..." : "What are you looking for?"}
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleSubmit()}
              style={{ border: 'none', background: 'transparent', boxShadow: 'none', padding: '0 12px', flex: 1, fontSize: '15px', outline: 'none' }}
            />
            <motion.button
              onClick={startListening}
              animate={{ 
                scale: isListening ? [1, 1.1, 1] : 1,
              }}
              transition={{ 
                repeat: isListening ? Infinity : 0, 
                duration: 1.5 
              }}
              style={{
                width: '44px', height: '40px', padding: 0,
                borderRadius: 'var(--r-md)', display: 'flex', alignItems: 'center', justifyContent: 'center',
                background: isListening ? '#EF4444' : 'linear-gradient(135deg, var(--accent-orange), #ffb74d)',
                color: isListening ? '#fff' : 'var(--t1)', border: 'none', cursor: 'pointer',
                opacity: search.trim() ? 1 : 0.9,
                touchAction: 'none'
              }}
            >
              {aiLoading ? <Loader2 size={18} className="spin" /> : <Mic size={20} />}
            </motion.button>
          </div>
        </div>

        {/* ── Banner ───────────────────────────────────────────────── */}
        <div style={{ marginBottom: '32px', padding: '0 8px' }}>
          <div style={{
            background: 'linear-gradient(135deg, #1C1C1E, #000000)',
            borderRadius: '24px',
            padding: '32px 24px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            boxShadow: '0 16px 40px rgba(0, 0, 0, 0.3)',
            position: 'relative',
            overflow: 'hidden'
          }}>
            <div style={{ position: 'relative', zIndex: 2 }}>
              <p style={{ color: '#fff', fontSize: '18px', fontWeight: 500, marginBottom: '12px' }}>Quick Products</p>
              <div style={{ background: 'var(--accent-orange)', display: 'inline-block', padding: '6px 12px', borderRadius: '4px', borderBottomRightRadius: '16px', color: 'var(--t1)', fontWeight: 700, fontSize: '13px' }}>
                Delivering in Minutes!
              </div>
            </div>
            <div style={{ display: 'flex', alignItems: 'flex-end', gap: '8px', position: 'relative', zIndex: 2 }}>
              <div style={{ width: '40px', height: '70px', background: 'linear-gradient(to right, #111, #333)', borderRadius: '4px' }} />
              <div style={{ width: '50px', height: '24px', background: 'linear-gradient(to right, #111, #333)', borderRadius: '50%' }} />
            </div>
            <div style={{ position: 'absolute', right: 0, top: 0, bottom: 0, width: '150px', background: 'radial-gradient(circle at center right, rgba(255,255,255,0.1), transparent)', zIndex: 1 }} />
          </div>
        </div>

        {/* ── Recommended Collections ───────────────────────────── */}
        <div style={{ marginBottom: '32px' }}>
          <p style={{ fontSize: '18px', fontWeight: 600, color: 'var(--t1)', padding: '0 8px', marginBottom: '16px' }}>Recommended</p>
          <div className="scroll-x" style={{ padding: '0 8px', gap: '12px', scrollbarWidth: 'none' }}>
            {[
              {
                tag: 'Buy Grocery',
                tagColor: '#059669',
                title: 'Fresh<br/>essentials',
                img: 'https://images.unsplash.com/photo-1542838132-92c53300491e?auto=format&fit=crop&w=600&q=80',
                query: 'Grocery'
              },
              {
                tag: 'Restock Your Items',
                tagColor: '#3B82F6',
                title: 'Daily<br/>needs',
                img: 'https://images.unsplash.com/photo-1556228578-0d85b1a4d571?auto=format&fit=crop&w=600&q=80',
                query: 'Hygiene'
              },
              {
                tag: 'Snacks & Beverages',
                tagColor: '#F96115',
                title: 'Trending in your<br/>area',
                img: 'https://images.unsplash.com/photo-1599490659213-e2b9527bd087?auto=format&fit=crop&w=600&q=80',
                query: 'Snacks'
              },
              {
                tag: 'Tech & Gadgets',
                tagColor: '#8B5CF6',
                title: 'Top rated<br/>tech',
                img: 'https://images.unsplash.com/photo-1498049794561-7780e7231661?auto=format&fit=crop&w=600&q=80',
                query: 'Electronics'
              }
            ].map((card, i) => (
              <div key={i} style={{
                minWidth: '280px',
                height: '180px',
                borderRadius: '24px',
                position: 'relative',
                overflow: 'hidden',
                cursor: 'pointer',
                flexShrink: 0
              }} onClick={() => navigate(`/search?q=${card.query}`)}>
                <img 
                  src={card.img} 
                  alt={card.tag} 
                  style={{ width: '100%', height: '100%', objectFit: 'cover' }} 
                />
                <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to top right, rgba(0,0,0,0.9) 0%, rgba(0,0,0,0.2) 60%, rgba(0,0,0,0) 100%)' }} />
                
                <div style={{ position: 'absolute', top: 0, left: 0, padding: '20px' }}>
                  <span style={{ 
                    display: 'inline-block', 
                    background: card.tagColor, 
                    color: '#fff', 
                    fontSize: '11px', 
                    fontWeight: 800, 
                    padding: '6px 12px', 
                    borderRadius: '6px', 
                    textTransform: 'uppercase', 
                    letterSpacing: '0.05em' 
                  }}>
                    {card.tag}
                  </span>
                </div>

                <div style={{ position: 'absolute', bottom: 0, left: 0, padding: '20px' }}>
                  <h2 
                    style={{ 
                      fontSize: '26px', 
                      fontFamily: '"Lora", serif', 
                      fontWeight: 700, 
                      color: '#fff', 
                      lineHeight: 1.15, 
                      textShadow: '0 2px 12px rgba(0,0,0,0.6)' 
                    }}
                    dangerouslySetInnerHTML={{ __html: card.title }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
      <div style={{ background: '#f8f9fa', flex: 1, paddingBottom: '32px' }}>
        {/* ── Categories Text Tabs ─────────────────────────────────── */}
        <div className="scroll-x" style={{ marginBottom: '24px', padding: '0 32px', gap: '24px', scrollbarWidth: 'none' }}>
          {CATEGORIES.map(cat => {
            const isActive = category === cat.id;
            return (
              <div
                key={cat.id}
                onClick={() => setCategory(cat.id)}
                style={{
                  display: 'flex', flexDirection: 'column', alignItems: 'center', cursor: 'pointer', gap: '6px'
                }}
              >
                <span style={{ fontSize: '14px', fontWeight: isActive ? 600 : 500, color: isActive ? 'var(--t2)' : 'var(--t4)', transition: 'color 0.2s', whiteSpace: 'nowrap' }}>
                  {cat.label}
                </span>
                <div style={{ width: '4px', height: '4px', borderRadius: '50%', background: isActive ? 'var(--t1)' : 'transparent', transition: 'background 0.2s' }} />
              </div>
            );
          })}
        </div>

        {/* ── Products ─────────────────────────────────────────────────── */}
        <div style={{ padding: '0 24px' }}>


        {loading ? (
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
            {[...Array(8)].map((_, i) => (
              <div key={i} className="glass" style={{ overflow: 'hidden', borderRadius: 'var(--r-lg)' }}>
                <div className="skel" style={{ height: 148, borderRadius: 0 }} />
                <div style={{ padding: '10px 12px 12px' }}>
                  <div className="skel" style={{ height: 12, width: '90%', marginBottom: 6 }} />
                  <div className="skel" style={{ height: 12, width: '60%' }} />
                </div>
              </div>
            ))}
          </div>
        ) : displayed.length === 0 ? (
          <div style={{ textAlign: 'center', padding: '60px 20px', color: 'var(--t3)' }}>
            <Sparkles size={48} color="var(--t2)" style={{ margin: '0 auto 16px', opacity: 0.8 }} />
            <h3 className="heading-lora" style={{ fontSize: 20, color: 'var(--t1)', marginBottom: 8 }}>Couldn't find an exact match</h3>
            <p style={{ fontSize: 14, marginBottom: 24, lineHeight: 1.5 }}>
              Use our Smart Search to let AI find the perfect items for "{search}" automatically.
            </p>
            <button className="btn btn-primary" onClick={handleAiSearch} disabled={aiLoading} style={{ background: '#111', color: '#fff', border: 'none' }}>
              {aiLoading ? <Loader2 size={20} className="spin" /> : 'Use Smart Search'}
            </button>
          </div>
        ) : (
          <>
            {search && displayed.length > 0 && (
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', background: '#fff', padding: '12px 16px', borderRadius: 'var(--r-md)', marginBottom: 16, border: '1px solid rgba(0,0,0,0.06)', boxShadow: '0 4px 12px rgba(0,0,0,0.02)' }}>
                <span style={{ fontSize: 14, fontWeight: 500, color: 'var(--t1)' }}>Looking for a scenario?</span>
                <button className="btn btn-glass" style={{ padding: '6px 12px', fontSize: 12, display: 'flex', alignItems: 'center', gap: '6px', borderColor: 'rgba(0,0,0,0.1)', color: 'var(--t1)', background: '#f8f9fa' }} onClick={handleAiSearch} disabled={aiLoading}>
                  {aiLoading ? <Loader2 size={14} className="spin" /> : <><Sparkles size={14} color="var(--t2)" /> Smart Search</>}
                </button>
              </div>
            )}
            
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px', paddingBottom: '32px' }}>
              {displayed.map((p, i) => (
                <motion.div
                  key={p._id}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.025 }}
                  className="prod-card"
                >
                  <div className="prod-img" onClick={() => navigate(`/product/${p._id}`)}>
                    {p.imageUrl
                      ? <img src={p.imageUrl} alt={p.name} loading="lazy" />
                      : (
                        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 6 }}>
                          <ShoppingCart size={32} color="var(--t3)" />
                          <span style={{ fontSize: '10px', color: 'var(--t3)' }}>{p.category}</span>
                        </div>
                      )
                    }
                  </div>
                  <div className="prod-body" style={{ padding: '4px', position: 'relative' }}>
                    <p className="prod-name" onClick={() => navigate(`/product/${p._id}`)} style={{ fontSize: '14px', fontWeight: 500, color: 'var(--t2)', marginBottom: '4px', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                      {p.name}
                    </p>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '2px', marginBottom: '14px' }}>
                      {[...Array(5)].map((_, idx) => (
                        <Star key={idx} size={11} fill={idx < Math.floor(p.rating) ? "#FEB811" : "#E6E6EB"} color={idx < Math.floor(p.rating) ? "#FEB811" : "#E6E6EB"} strokeWidth={1} />
                      ))}
                    </div>
                    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                      <span className="prod-price" style={{ fontSize: '15px', fontWeight: 600, color: 'var(--t2)', letterSpacing: '0' }}>₹{p.price}</span>
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          addItem(p.category, p);
                          setAddedItems(prev => ({ ...prev, [p._id]: true }));
                          setTimeout(() => setAddedItems(prev => ({ ...prev, [p._id]: false })), 2000);
                        }}
                        style={{
                          width: '28px', height: '28px',
                          background: addedItems[p._id] ? 'var(--success)' : 'transparent',
                          border: addedItems[p._id] ? 'none' : '1px solid var(--t3)',
                          borderRadius: '8px',
                          color: addedItems[p._id] ? '#fff' : 'var(--t2)',
                          display: 'flex', alignItems: 'center', justifyContent: 'center',
                          cursor: 'pointer', transition: 'all 0.2s'
                        }}
                      >
                        {addedItems[p._id] ? <Check size={14} strokeWidth={1.5} /> : <ShoppingBag size={14} strokeWidth={1.5} />}
                      </button>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </>
        )}

        <div style={{ height: 8 }} />
      </div>
      </div>
    </motion.div>
  );
}
