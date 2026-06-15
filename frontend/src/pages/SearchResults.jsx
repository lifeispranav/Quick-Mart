import { useState, useEffect, useRef } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Search, Mic, ShoppingBag, Heart, Star, ChevronLeft, Loader2, ArrowLeft, Check, Sparkles, Zap, X } from 'lucide-react';
import useCartStore from '../store/cartStore';
import api from '../services/api';

export default function SearchResults() {
  const loc = useLocation();
  const navigate = useNavigate();
  const addItem = useCartStore(s => s.addItem);
  const queryParams = new URLSearchParams(loc.search);
  const initialQuery = queryParams.get('q') || '';

  const [search, setSearch] = useState(initialQuery);
  const [loading, setLoading] = useState(true);
  const [aiLoading, setAiLoading] = useState(false);
  const [products, setProducts] = useState([]);
  const [addedItems, setAddedItems] = useState({});

  const [searchMode, setSearchMode] = useState('normal'); // normal, ai, zap
  const pressStartTime = useRef(0);
  const modeTimerRef = useRef(null);

  useEffect(() => {
    fetchProducts();
  }, [initialQuery]);

  const fetchProducts = async () => {
    setLoading(true);
    try {
      const res = await api.get('/products', { params: { search: initialQuery, limit: 100 } });
      setProducts(res.data.products || []);
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  };

  const handleZap = async (query) => {
    if (!query.trim()) return;
    setAiLoading(true);
    try {
      const r = await api.post('/cart/zap', { naturalText: query });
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

  const handleAiSearch = async (query) => {
    if (!query.trim()) return;
    setAiLoading(true);
    try {
      const r = await api.post('/cart/ai-parse', { text: query });
      navigate('/swipe-selection', { state: { categories: r.data.categories } });
    } catch (e) {
      alert('AI Search failed. Try again.');
    } finally {
      setAiLoading(false);
    }
  };

  const handleSubmit = () => {
    if (!search.trim()) return;
    if (searchMode === 'zap') handleZap(search);
    else if (searchMode === 'ai') handleAiSearch(search);
    else navigate(`/search?q=${encodeURIComponent(search)}`);
  };

  const startListening = () => {
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SpeechRecognition) return alert('Voice search is not supported in your browser.');
    const recognition = new SpeechRecognition();
    recognition.onresult = (event) => {
      setSearch(event.results[0][0].transcript);
      navigate(`/search?q=${encodeURIComponent(event.results[0][0].transcript)}`);
    };
    recognition.start();
  };

  const displayed = products;

  return (
    <motion.div 
      className="page" 
      style={{ minHeight: '100vh', paddingBottom: '80px' }}
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -20 }}
      transition={{ duration: 0.2 }}
    >
      {/* ── Search Header ────────────────────────────────────────── */}
      <div style={{ padding: '20px 16px 16px', background: '#f8f9fa', position: 'sticky', top: 0, zIndex: 10 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
          <ArrowLeft size={24} color="var(--t1)" onClick={() => navigate(-1)} style={{ cursor: 'pointer' }} />
          <div className={searchMode === 'zap' ? 'zap-mode-bar' : searchMode === 'ai' ? 'ai-mode-bar' : 'normal-mode-bar'} style={{ 
            borderRadius: searchMode === 'normal' ? '12px' : '24px', 
            padding: '8px 12px', 
            display: 'flex', 
            alignItems: 'center', 
            flex: 1,
            transition: 'border-radius 0.3s ease'
          }}>
            <div
              className={searchMode === 'normal' ? 'reverb-wrapper' : ''}
              style={{ padding: '4px', cursor: 'pointer', display: 'flex', alignItems: 'center', marginRight: '4px' }}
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
              placeholder={searchMode === 'zap' ? "Zap Mode..." : searchMode === 'ai' ? "Direct AI Search..." : "Search or ask a question"}
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleSubmit()}
              style={{ border: 'none', background: 'transparent', boxShadow: 'none', padding: '0 8px', flex: 1, fontSize: '15px', outline: 'none' }}
            />
            {search && (
              <X 
                size={18} 
                strokeWidth={2} 
                color="#111" 
                style={{ cursor: 'pointer', marginRight: '8px' }} 
                onClick={() => { setSearch(''); document.querySelector('.input').focus(); }} 
              />
            )}
            <Mic size={20} color="var(--t3)" style={{ marginRight: '8px', cursor: 'pointer' }} onClick={startListening} />
            <div style={{ width: '1px', height: '24px', background: 'var(--glass-border)', marginRight: '8px' }} />
            <ShoppingBag size={20} color="var(--t3)" onClick={() => navigate('/cart')} style={{ cursor: 'pointer' }} />
          </div>
        </div>
      </div>

      {/* ── High Selling Horizontal Cards ──────────────────────────── */}
      <div className="scroll-x" style={{ padding: '0 16px', marginBottom: '24px', gap: '12px', scrollbarWidth: 'none' }}>
        
        {[
          {
            tag: 'Snacks & Beverages',
            tagColor: '#F96115',
            title: 'Trending in your<br/>area',
            img: 'https://images.unsplash.com/photo-1599490659213-e2b9527bd087?auto=format&fit=crop&w=600&q=80',
            query: 'Snacks'
          },
          {
            tag: 'Daily Essentials',
            tagColor: '#059669',
            title: 'Recommended<br/>for you',
            img: 'https://images.unsplash.com/photo-1542838132-92c53300491e?auto=format&fit=crop&w=600&q=80',
            query: 'Grocery'
          },
          {
            tag: 'Fresh Produce',
            tagColor: '#10B981',
            title: 'Freshly<br/>stocked',
            img: 'https://images.unsplash.com/photo-1610832958506-aa56368176cf?auto=format&fit=crop&w=600&q=80',
            query: 'Grocery'
          },
          {
            tag: 'Personal Care',
            tagColor: '#EC4899',
            title: 'Daily<br/>routines',
            img: 'https://images.unsplash.com/photo-1556228578-0d85b1a4d571?auto=format&fit=crop&w=600&q=80',
            query: 'Hygiene'
          },
          {
            tag: 'Tech & Gadgets',
            tagColor: '#3B82F6',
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

      {/* ── Results Header ───────────────────────────────────────── */}
      <div style={{ padding: '0 16px', marginBottom: '16px' }}>
        <p style={{ fontSize: '18px', fontWeight: 600, color: 'var(--t1)' }}>
          {initialQuery ? `Results for "${initialQuery}"` : 'All Products'}
        </p>
      </div>

      {/* ── Product Grid ─────────────────────────────────────────── */}
      <div style={{ padding: '0 16px' }}>
        {loading ? (
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
            {[...Array(4)].map((_, i) => (
              <div key={i} style={{ background: '#fff', borderRadius: '16px', height: '240px' }}>
                <div className="skel" style={{ height: '100%' }} />
              </div>
            ))}
          </div>
        ) : (
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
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
        )}
      </div>

    </motion.div>
  );
}
