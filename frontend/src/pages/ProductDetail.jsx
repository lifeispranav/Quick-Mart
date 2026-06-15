import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  ArrowLeft, Star, ShoppingCart, Check, Clock,
  Package, Shield, RotateCcw, ChevronRight, Loader2,
  Minus, Plus, Heart,
} from 'lucide-react';
import api from '../services/api';
import useCartStore from '../store/cartStore';

// Simulated reviews per product (seeded by product id for consistency)
function genReviews(productId) {
  const names  = ['Rahul S.', 'Priya M.', 'Amit K.', 'Sneha R.', 'Vikram P.', 'Anjali T.'];
  const texts  = [
    'Exactly as described. Fast delivery, good quality overall.',
    'Decent product for the price. Will order again.',
    'Very satisfied with this purchase. Highly recommended.',
    'Good value for money. Packaging was intact.',
    'Works perfectly. Delivery was quick.',
    'Quality is better than expected. Happy with the purchase.',
  ];
  const hash = productId.split('').reduce((a, c) => a + c.charCodeAt(0), 0);
  return Array.from({ length: 4 }, (_, i) => ({
    id: i,
    name:   names[(hash + i * 3) % names.length],
    rating: ((hash + i * 7) % 3) + 3,          // 3-5
    text:   texts[(hash + i * 2) % texts.length],
    date:   new Date(Date.now() - (hash + i) * 864e5).toLocaleDateString('en-IN', { day: 'numeric', month: 'short' }),
  }));
}

export default function ProductDetail() {
  const { id }    = useParams();
  const navigate  = useNavigate();
  const { addItem, items } = useCartStore();

  const [product,  setProduct]  = useState(null);
  const [related,  setRelated]  = useState([]);
  const [loading,  setLoading]  = useState(true);
  const [qty,      setQty]      = useState(1);
  const [added,    setAdded]    = useState(false);
  const [wished,   setWished]   = useState(false);

  const cartQty = items.find(i => i.product._id === id)?.qty || 0;

  useEffect(() => {
    setLoading(true);
    setProduct(null);
    api.get(`/products/${id}`)
      .then(r => {
        setProduct(r.data.product);
        return api.get('/products', { params: { category: r.data.product.category, limit: 6 } });
      })
      .then(r => setRelated(r.data.products?.filter(p => p._id !== id).slice(0, 4) || []))
      .catch(() => navigate(-1))
      .finally(() => setLoading(false));
  }, [id]);

  const handleAdd = () => {
    for (let i = 0; i < qty; i++) addItem(product.category, product);
    setAdded(true);
    setTimeout(() => setAdded(false), 2000);
  };

  if (loading) return (
    <motion.div 
      className="page-full" style={{ alignItems: 'center', justifyContent: 'center' }}
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -20 }}
      transition={{ duration: 0.25, ease: "easeOut" }}
    >
      <Loader2 size={28} color="var(--accent-2)" className="spin" />
    </motion.div>
  );

  if (!product) return null;

  const reviews = genReviews(product._id);
  const avgRating = (reviews.reduce((s, r) => s + r.rating, 0) / reviews.length).toFixed(1);
  const inStock = product.availabilityScore > 0.3;

  return (
    <motion.div 
      className="page-full" style={{ position: 'relative' }}
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -20 }}
      transition={{ duration: 0.25, ease: "easeOut" }}
    >
      {/* ── Header (Floating over Image) ───────────────────────────── */}
      <div style={{
        display: 'flex', alignItems: 'center', justifyContent: 'space-between',
        padding: '16px 20px',
        position: 'absolute', top: 0, left: 0, right: 0, zIndex: 50,
      }}>
        <button 
          onClick={() => navigate(-1)}
          style={{ width: 40, height: 40, borderRadius: '50%', background: 'rgba(255,255,255,0.85)', backdropFilter: 'blur(8px)', display: 'flex', alignItems: 'center', justifyContent: 'center', border: 'none', cursor: 'pointer', color: '#1a1a2e', boxShadow: '0 4px 12px rgba(0,0,0,0.1)' }}
        >
          <ArrowLeft size={20} />
        </button>
        
        <span style={{ fontSize: 13, fontWeight: 700, color: '#fff', textTransform: 'uppercase', letterSpacing: '0.05em', background: 'rgba(0,0,0,0.4)', padding: '4px 12px', borderRadius: '20px', backdropFilter: 'blur(4px)' }}>
          {product.category}
        </span>
        
        <div style={{ display: 'flex', gap: 10 }}>
          <button
            onClick={() => setWished(w => !w)}
            style={{ width: 40, height: 40, borderRadius: '50%', background: 'rgba(255,255,255,0.85)', backdropFilter: 'blur(8px)', display: 'flex', alignItems: 'center', justifyContent: 'center', border: 'none', cursor: 'pointer', color: wished ? '#ef4444' : '#1a1a2e', boxShadow: '0 4px 12px rgba(0,0,0,0.1)' }}
          >
            <Heart size={20} fill={wished ? '#ef4444' : 'none'} />
          </button>
          <button 
            onClick={() => navigate('/cart')}
            style={{ width: 40, height: 40, borderRadius: '50%', background: 'rgba(255,255,255,0.85)', backdropFilter: 'blur(8px)', display: 'flex', alignItems: 'center', justifyContent: 'center', border: 'none', cursor: 'pointer', color: '#1a1a2e', boxShadow: '0 4px 12px rgba(0,0,0,0.1)', position: 'relative' }}
          >
            <ShoppingCart size={20} />
            {cartQty > 0 && (
              <span style={{ position: 'absolute', top: -4, right: -4, background: 'var(--accent)', color: '#fff', fontSize: 10, fontWeight: 800, width: 18, height: 18, borderRadius: 9, display: 'flex', alignItems: 'center', justifyContent: 'center', border: '2px solid #fff' }}>
                {cartQty}
              </span>
            )}
          </button>
        </div>
      </div>

      {/* ── Scrollable body ────────────────────────────────────────── */}
      <div style={{ flex: 1, overflowY: 'auto', paddingBottom: 100 }}>

        {/* ── Product Image (Full Bleed) ──────────────────────────── */}
        <div style={{
          height: 380,
          width: '100%',
          background: 'var(--glass-bg)',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          position: 'relative'
        }}>
          {product.imageUrl
            ? <img src={product.imageUrl} alt={product.name} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
            : (
              <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 12 }}>
                <Package size={64} color="var(--t3)" />
                <p style={{ fontSize: 13, color: 'var(--t3)' }}>{product.category}</p>
              </div>
            )
          }
        </div>

        <div style={{ 
          padding: '24px 20px 0', 
          background: '#fff', 
          borderTopLeftRadius: '32px', 
          borderTopRightRadius: '32px', 
          marginTop: '-32px', 
          position: 'relative', 
          zIndex: 10,
          boxShadow: '0 -4px 24px rgba(0,0,0,0.06)'
        }}>

          {/* ── Brand & Name ─────────────────────────────────────── */}
          <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }}>
            {product.brand && (
              <p style={{ fontSize: 12, fontWeight: 600, color: 'var(--accent-2)', letterSpacing: '0.06em', textTransform: 'uppercase', marginBottom: 6 }}>
                {product.brand}
              </p>
            )}
            <h1 style={{ fontSize: 20, fontWeight: 700, lineHeight: 1.3, letterSpacing: '-0.02em', marginBottom: 12, color: 'var(--t1)' }}>
              {product.name}
            </h1>

            {/* ── Rating row ───────────────────────────────────── */}
            <div style={{ display: 'flex', alignItems: 'center', gap: 16, marginBottom: 20 }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                <div className="stars">
                  {[1,2,3,4,5].map(n => (
                    <Star key={n} size={14} fill={n <= Math.round(Number(avgRating)) ? '#f59e0b' : 'none'} color={n <= Math.round(Number(avgRating)) ? '#f59e0b' : 'var(--t4)'} />
                  ))}
                </div>
                <span style={{ fontSize: 14, fontWeight: 600 }}>{avgRating}</span>
                <span style={{ fontSize: 12, color: 'var(--t3)' }}>({reviews.length} reviews)</span>
              </div>
              <span className={`badge ${inStock ? 'badge-green' : 'badge-red'}`}>
                {inStock ? 'In Stock' : 'Low Stock'}
              </span>
            </div>

            {/* ── Price block ──────────────────────────────────── */}
            <div className="glass" style={{ padding: '16px 18px', marginBottom: 20, display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
              <div>
                <p style={{ fontSize: 11, color: 'var(--t3)', marginBottom: 2 }}>Price</p>
                <p style={{ fontSize: 28, fontWeight: 800, letterSpacing: '-0.04em' }}>₹{product.price}</p>
              </div>
              <div style={{ textAlign: 'right' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 5, marginBottom: 4 }}>
                  <Clock size={13} color="var(--success)" />
                  <span style={{ fontSize: 12, color: 'var(--t2)', fontWeight: 500 }}>
                    {product.deliverySpeedMinutes} min delivery
                  </span>
                </div>
                <span style={{ fontSize: 11, color: 'var(--t3)' }}>Free above ₹299</span>
              </div>
            </div>

            {/* ── Qty selector ─────────────────────────────────── */}
            <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 24 }}>
              <p style={{ fontSize: 14, fontWeight: 600, color: 'var(--t2)', marginRight: 4 }}>Quantity</p>
              <div style={{ display: 'flex', alignItems: 'center', gap: 0, background: 'var(--glass-bg-2)', border: '1px solid var(--glass-border)', borderRadius: 'var(--r-full)', overflow: 'hidden' }}>
                <button onClick={() => setQty(q => Math.max(1, q - 1))} style={{ padding: '10px 16px', background: 'none', border: 'none', cursor: 'pointer', color: 'var(--t2)', display: 'flex', alignItems: 'center' }}>
                  <Minus size={14} />
                </button>
                <span style={{ minWidth: 28, textAlign: 'center', fontSize: 15, fontWeight: 700 }}>{qty}</span>
                <button onClick={() => setQty(q => q + 1)} style={{ padding: '10px 16px', background: 'none', border: 'none', cursor: 'pointer', color: 'var(--t2)', display: 'flex', alignItems: 'center' }}>
                  <Plus size={14} />
                </button>
              </div>
              <span style={{ fontSize: 13, color: 'var(--t3)' }}>Total: <strong style={{ color: 'var(--t1)' }}>₹{product.price * qty}</strong></span>
            </div>

            {/* ── Trust badges ─────────────────────────────────── */}
            <div style={{ display: 'flex', gap: 8, marginBottom: 24 }}>
              {[
                { Icon: Shield,    text: 'Secure Payment' },
                { Icon: RotateCcw, text: '7 Day Return'   },
                { Icon: Package,   text: 'Safe Delivery'  },
              ].map(({ Icon, text }) => (
                <div key={text} style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 6, padding: '12px 8px', background: 'var(--glass-bg)', border: '1px solid var(--glass-border)', borderRadius: 'var(--r-md)', backdropFilter: 'blur(16px)', WebkitBackdropFilter: 'blur(16px)' }}>
                  <Icon size={16} color="var(--accent-2)" />
                  <span style={{ fontSize: 10, color: 'var(--t2)', textAlign: 'center', lineHeight: 1.3, fontWeight: 500 }}>{text}</span>
                </div>
              ))}
            </div>

            {/* ── Description ──────────────────────────────────── */}
            <div style={{ marginBottom: 24 }}>
              <p className="sec-title" style={{ marginBottom: 10 }}>About this product</p>
              <p style={{ fontSize: 14, color: 'var(--t2)', lineHeight: 1.7 }}>
                {product.description || `${product.name} is a high-quality ${product.category.toLowerCase()} product available for fast delivery. Sourced directly from trusted suppliers to ensure freshness and authenticity.`}
              </p>
            </div>

            {/* ── Specifications ────────────────────────────────── */}
            <div style={{ marginBottom: 24 }}>
              <p className="sec-title" style={{ marginBottom: 12 }}>Specifications</p>
              <div className="glass" style={{ overflow: 'hidden' }}>
                {[
                  ['Category',      product.category],
                  ['Brand',         product.brand || 'Generic'],
                  ['Rating',        `${product.rating} / 5`],
                  ['Availability',  `${Math.round(product.availabilityScore * 100)}%`],
                  ['Delivery Time', `${product.deliverySpeedMinutes} minutes`],
                ].map(([k, v], i, arr) => (
                  <div key={k} style={{ display: 'flex', justifyContent: 'space-between', padding: '12px 16px', borderBottom: i < arr.length - 1 ? '1px solid var(--glass-border)' : 'none' }}>
                    <span style={{ fontSize: 13, color: 'var(--t3)' }}>{k}</span>
                    <span style={{ fontSize: 13, fontWeight: 600, color: 'var(--t1)' }}>{v}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* ── Reviews ───────────────────────────────────────── */}
            <div style={{ marginBottom: 24 }}>
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 14 }}>
                <p className="sec-title">Customer Reviews</p>
                <span className="badge badge-amber">{avgRating} avg</span>
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                {reviews.map(r => (
                  <div key={r.id} className="glass" style={{ padding: '14px 16px' }}>
                    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 8 }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                        <div style={{ width: 32, height: 32, borderRadius: '50%', background: 'var(--accent-dim)', border: '1px solid var(--accent-border)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 13, fontWeight: 700, color: 'var(--accent-2)' }}>
                          {r.name[0]}
                        </div>
                        <div>
                          <p style={{ fontSize: 13, fontWeight: 600, marginBottom: 1 }}>{r.name}</p>
                          <p style={{ fontSize: 11, color: 'var(--t3)' }}>{r.date}</p>
                        </div>
                      </div>
                      <div className="stars">
                        {[1,2,3,4,5].map(n => <Star key={n} size={11} fill={n <= r.rating ? '#f59e0b' : 'none'} color={n <= r.rating ? '#f59e0b' : 'var(--t4)'} />)}
                      </div>
                    </div>
                    <p style={{ fontSize: 13, color: 'var(--t2)', lineHeight: 1.6 }}>{r.text}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* ── Related Products ──────────────────────────────── */}
            {related.length > 0 && (
              <div style={{ marginBottom: 16 }}>
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 12 }}>
                  <p className="sec-title">More in {product.category}</p>
                  <button style={{ display: 'flex', alignItems: 'center', gap: 2, background: 'none', border: 'none', cursor: 'pointer', color: 'var(--accent-2)', fontSize: 13, fontFamily: 'inherit' }}>
                    View all <ChevronRight size={14} />
                  </button>
                </div>
                <div className="scroll-x">
                  {related.map(r => (
                    <div
                      key={r._id}
                      className="glass-card"
                      style={{ width: 140, flexShrink: 0, overflow: 'hidden', cursor: 'pointer', borderRadius: 'var(--r-lg)' }}
                      onClick={() => { navigate(`/product/${r._id}`); window.scrollTo(0, 0); }}
                    >
                      <div style={{ height: 100, background: 'var(--glass-bg-2)', display: 'flex', alignItems: 'center', justifyContent: 'center', overflow: 'hidden' }}>
                        {r.imageUrl
                          ? <img src={r.imageUrl} alt={r.name} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                          : <Package size={28} color="var(--t3)" />
                        }
                      </div>
                      <div style={{ padding: '8px 10px 10px' }}>
                        <p style={{ fontSize: 11, color: 'var(--t1)', fontWeight: 500, lineHeight: 1.4, display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical', overflow: 'hidden', marginBottom: 4 }}>{r.name}</p>
                        <p style={{ fontSize: 13, fontWeight: 700 }}>₹{r.price}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </motion.div>
        </div>
      </div>

      {/* ── Sticky Add to Cart ─────────────────────────────────────── */}
      <div className="sticky-cta">
        <button
          className="btn btn-primary"
          style={{ borderRadius: 'var(--r-full)', gap: 10 }}
          onClick={handleAdd}
        >
          {added
            ? <><Check size={18} /> Added to Cart!</>
            : <><ShoppingCart size={18} /> Add {qty} to Cart — ₹{product.price * qty}</>
          }
        </button>
      </div>
    </motion.div>
  );
}
