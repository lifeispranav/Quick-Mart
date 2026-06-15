import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowLeft, Trash2, ShoppingBag, Clock, Percent, HelpCircle, Plus, Minus } from 'lucide-react';
import useCartStore from '../store/cartStore';

export default function CartReview() {
  const navigate = useNavigate();
  const { items, removeItem, updateQty, getTotal, clearCart } = useCartStore();
  const [promo,    setPromo]    = useState('');
  const [discount, setDiscount] = useState(0);
  const [promoMsg, setPromoMsg] = useState('');

  const subtotal = getTotal();
  const delivery = subtotal >= 299 ? 0 : 29;
  const total    = subtotal + delivery - discount;

  const applyPromo = () => {
    if (promo.trim().toUpperCase() === 'QUICK') {
      setDiscount(Math.floor(subtotal * 0.1));
      setPromoMsg('10% discount applied!');
    } else {
      setPromoMsg('Invalid code');
    }
  };

  if (items.length === 0) return (
    <div className="page-full" style={{ alignItems: 'center', justifyContent: 'center', gap: 16, padding: 32, background: '#f8f9fa' }}>
      <div style={{ width: 80, height: 80, borderRadius: '24px', background: '#F8FAFC', border: '1px solid #E5E7EB', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: 8 }}>
        <ShoppingBag size={32} color="#111" strokeWidth={1.5} />
      </div>
      <p style={{ fontSize: 24, fontWeight: 800, color: '#111', letterSpacing: '-0.02em', margin: 0 }}>Your cart is empty</p>
      <p style={{ fontSize: 15, color: '#6B7280', textAlign: 'center', marginBottom: 8 }}>Browse products and add them to cart.</p>
      <button 
        style={{ width: 'auto', padding: '16px 32px', borderRadius: '16px', background: '#111', color: '#fff', fontSize: '16px', fontWeight: 700, border: 'none', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '8px' }}
        onClick={() => navigate('/home')}
      >
        <ShoppingBag size={18} />
        Browse Products
      </button>
    </div>
  );

  return (
    <motion.div 
      className="page-full"
      style={{ padding: '24px 16px 120px', background: '#f8f9fa' }}
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -20 }}
      transition={{ duration: 0.25, ease: "easeOut" }}
    >
      {/* Main Unified Card */}
      <div style={{ background: '#fcfcfc', border: '1px solid #E5E7EB', borderRadius: '16px', padding: '24px', boxShadow: '0 4px 24px rgba(0,0,0,0.02)' }}>
        
        {/* Header with Back Button */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '24px' }}>
          <button onClick={() => navigate(-1)} style={{ background: 'none', border: 'none', padding: 0, cursor: 'pointer', display: 'flex', alignItems: 'center', color: '#111' }}>
            <ArrowLeft size={24} />
          </button>
          <h2 style={{ fontSize: '24px', fontWeight: 700, color: '#111', letterSpacing: '-0.02em', margin: 0 }}>Your Cart</h2>
        </div>

        {/* Items List */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '20px', marginBottom: '32px' }}>
          <AnimatePresence>
            {items.map(item => (
              <motion.div
                key={item.product._id}
                layout
                exit={{ opacity: 0, height: 0, marginBottom: 0 }}
                style={{ display: 'flex', alignItems: 'flex-start' }}
              >
                {/* Image with Qty Badge */}
                <div onClick={() => navigate(`/product/${item.product._id}`)} style={{ position: 'relative', width: '64px', height: '64px', borderRadius: '12px', background: '#f3f4f6', flexShrink: 0, cursor: 'pointer' }}>
                  {item.product.imageUrl
                    ? <img src={item.product.imageUrl} alt={item.product.name} style={{ width: '100%', height: '100%', objectFit: 'cover', borderRadius: '12px' }} />
                    : <div style={{ width: '100%', height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center' }}><ShoppingBag size={22} color="var(--t3)" /></div>
                  }
                  <div style={{ position: 'absolute', top: '-6px', right: '-6px', background: '#000', color: '#fff', width: '22px', height: '22px', borderRadius: '50%', fontSize: '11px', fontWeight: 700, display: 'flex', alignItems: 'center', justifyContent: 'center', border: '2px solid #fff', zIndex: 2 }}>
                    {item.qty}
                  </div>
                </div>

                {/* Info */}
                <div style={{ flex: 1, marginLeft: '16px', minWidth: 0 }}>
                  <p onClick={() => navigate(`/product/${item.product._id}`)} style={{ fontSize: '15px', fontWeight: 500, color: '#111', marginBottom: '4px', cursor: 'pointer', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                    {item.product.name}
                  </p>
                  <p style={{ fontSize: '13px', color: '#666', marginBottom: '4px' }}>
                    {item.category}
                  </p>
                  <button onClick={() => removeItem(item.product._id)} style={{ background: 'none', border: 'none', color: '#EF4444', fontSize: '12px', fontWeight: 500, padding: 0, cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '4px' }}>
                    <Trash2 size={12} /> Remove
                  </button>
                </div>

                {/* Price & Qty Controls */}
                <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end', gap: '8px' }}>
                  <div style={{ fontSize: '16px', fontWeight: 600, color: '#111' }}>
                    ₹{(item.product.price * item.qty).toFixed(2)}
                  </div>
                  
                  {/* Qty Controls */}
                  <div style={{ display: 'flex', alignItems: 'center', background: '#f3f4f6', borderRadius: '8px', padding: '4px' }}>
                    <button onClick={() => updateQty(item.product._id, item.qty - 1)} style={{ background: '#fff', border: '1px solid #e5e7eb', borderRadius: '6px', width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer', color: '#111', padding: 0 }}>
                      <Minus size={14} strokeWidth={2.5} />
                    </button>
                    <span style={{ fontSize: '13px', fontWeight: 600, minWidth: '28px', textAlign: 'center', color: '#111' }}>{item.qty}</span>
                    <button onClick={() => updateQty(item.product._id, item.qty + 1)} style={{ background: '#fff', border: '1px solid #e5e7eb', borderRadius: '6px', width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer', color: '#111', padding: 0 }}>
                      <Plus size={14} strokeWidth={2.5} />
                    </button>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>

        {/* Promo code */}
        <div style={{ display: 'flex', alignItems: 'center', border: '1px solid #E5E7EB', borderRadius: '12px', padding: '12px 16px', marginBottom: '24px', background: '#fff' }}>
          <div style={{ background: '#f3f4f6', padding: '6px', borderRadius: '6px', marginRight: '12px' }}>
            <Percent size={14} color="#666" />
          </div>
          <input 
            placeholder="Discount code" 
            value={promo} 
            onChange={e => setPromo(e.target.value)} 
            disabled={discount > 0} 
            style={{ flex: 1, border: 'none', outline: 'none', fontSize: '15px', background: 'transparent' }} 
          />
          <button
            onClick={applyPromo}
            disabled={!promo || discount > 0}
            style={{ background: 'none', border: 'none', color: discount > 0 ? '#10B981' : '#111', fontSize: '15px', fontWeight: 600, cursor: 'pointer', padding: 0 }}
          >
            {discount > 0 ? 'Applied' : 'Apply'}
          </button>
        </div>
        {promoMsg && <p style={{ fontSize: '12px', marginTop: '-16px', marginBottom: '24px', color: discount > 0 ? '#10B981' : '#EF4444' }}>{promoMsg}</p>}

        {/* Bill summary */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', marginBottom: '16px' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between' }}>
            <span style={{ fontSize: '15px', color: '#111' }}>Subtotal</span>
            <span style={{ fontSize: '15px', fontWeight: 500, color: '#111' }}>₹{subtotal.toFixed(2)}</span>
          </div>
          <div style={{ display: 'flex', justifyContent: 'space-between' }}>
            <span style={{ fontSize: '15px', color: '#111' }}>Shipping</span>
            <span style={{ fontSize: '15px', fontWeight: 500, color: '#111' }}>
              {delivery === 0 ? 'Free' : `₹${delivery.toFixed(2)}`}
            </span>
          </div>
          {discount > 0 && (
            <div style={{ display: 'flex', justifyContent: 'space-between' }}>
              <span style={{ fontSize: '15px', color: '#10B981' }}>Discount</span>
              <span style={{ fontSize: '15px', fontWeight: 500, color: '#10B981' }}>-₹{discount.toFixed(2)}</span>
            </div>
          )}
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <span style={{ fontSize: '15px', color: '#111', display: 'flex', alignItems: 'center', gap: '6px' }}>
              Estimated taxes <HelpCircle size={14} color="#888" />
            </span>
            <span style={{ fontSize: '15px', fontWeight: 500, color: '#111' }}>₹{(total * 0.18).toFixed(2)}</span>
          </div>
        </div>
        
        <div style={{ height: '1px', background: '#E5E7EB', margin: '16px 0' }} />
        
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px' }}>
          <span style={{ fontSize: '18px', fontWeight: 600, color: '#111' }}>Total</span>
          <span style={{ fontSize: '22px', fontWeight: 700, color: '#111' }}>₹{total.toFixed(2)}</span>
        </div>

        {/* CTA Button */}
        <button 
          style={{ width: '100%', padding: '18px', borderRadius: '12px', fontSize: '16px', fontWeight: 600, background: '#000', color: '#fff', border: 'none', cursor: 'pointer' }} 
          onClick={() => navigate('/checkout', { state: { total } })}
        >
          Continue to Payment
        </button>
      </div>
    </motion.div>
  );
}
