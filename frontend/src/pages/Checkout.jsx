import { useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowLeft, Loader2, CheckCircle, ShieldCheck, Zap, X, MapPin, ShoppingBag } from 'lucide-react';
import api from '../services/api';
import useCartStore from '../store/cartStore';
import SwipeToConfirm from '../components/common/SwipeToConfirm';

const METHODS = [
  { id: 'upi',     label: 'UPI',                 sub: 'Google Pay, PhonePe, Paytm' },
  { id: 'card',    label: 'Credit / Debit Card', sub: 'Visa, Mastercard, RuPay'    },
  { id: 'netbank', label: 'Net Banking',         sub: 'All major banks supported'  },
  { id: 'cod',     label: 'Cash on Delivery',    sub: 'Pay when you receive'       },
];

export default function Checkout() {
  const navigate         = useNavigate();
  const { state }        = useLocation();
  const total            = state?.total || 0;
  const { items, clearCart } = useCartStore();

  const [step, setStep] = useState('confirm'); // 'confirm', 'done'
  const [loading, setLoading] = useState(false);

  // Step 1: Place Order FIRST (Postpaid Architecture)
  const placeOrderFirst = async () => {
    setLoading(true);
    try {
      const res = await api.post('/orders', {
        items: items.map(i => ({ 
          productId: i.product._id, 
          name: i.product.name || 'Unknown Product',
          imageUrl: i.product.imageUrl || '',
          qty: i.qty, 
          price: i.product.price 
        })),
        totalAmount: total,
      });
      clearCart();
      setStep('done');
      setTimeout(() => navigate(`/orders/track/${res.data.order._id}`), 1800);
    } catch (e) {
      alert(e.response?.data?.message || 'Failed to process order.');
      setLoading(false);
    }
  };

  return (
    <motion.div 
      className="page-full"
      style={{ padding: '24px 16px 120px', background: '#f8f9fa' }}
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -20 }}
      transition={{ duration: 0.25, ease: "easeOut" }}
    >
      <AnimatePresence mode="wait">
        {step === 'confirm' && (
          <motion.div key="confirm" initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }}>
            {/* Main Unified Card */}
            <div style={{ background: '#fcfcfc', border: '1px solid #E5E7EB', borderRadius: '16px', padding: '24px', boxShadow: '0 4px 24px rgba(0,0,0,0.02)' }}>
              
              {/* Header with Back Button */}
              <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '32px' }}>
                <button onClick={() => navigate(-1)} disabled={loading} style={{ background: 'none', border: 'none', padding: 0, cursor: 'pointer', display: 'flex', alignItems: 'center', color: '#111' }}>
                  <ArrowLeft size={24} />
                </button>
                <h2 style={{ fontSize: '24px', fontWeight: 700, color: '#111', letterSpacing: '-0.02em', margin: 0 }}>Checkout</h2>
              </div>

              {/* Delivery Address */}
              <div style={{ display: 'flex', alignItems: 'flex-start', gap: '16px', paddingBottom: '20px', borderBottom: '1px solid #E5E7EB', marginBottom: '24px' }}>
                <div style={{ width: '40px', height: '40px', borderRadius: '50%', background: '#F3F4F6', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                  <MapPin size={20} color="#111" />
                </div>
                <div style={{ flex: 1 }}>
                  <div style={{ fontSize: '15px', fontWeight: 600, color: '#111', marginBottom: '4px' }}>Delivery Address</div>
                  <div style={{ fontSize: '14px', color: '#666', lineHeight: 1.4 }}>
                    123 Main Street, Apt 4B<br />
                    New York, NY 10001
                  </div>
                </div>
                <button style={{ background: 'none', border: 'none', color: '#000', fontWeight: 600, fontSize: '13px', cursor: 'pointer', padding: '4px' }}>Edit</button>
              </div>

              {/* Order Items Preview */}
              <div style={{ paddingBottom: '20px', borderBottom: '1px solid #E5E7EB', marginBottom: '24px' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' }}>
                  <div style={{ fontSize: '15px', fontWeight: 600, color: '#111' }}>Order Items ({items.length})</div>
                  <button onClick={() => navigate('/cart')} style={{ background: 'none', border: 'none', color: '#000', fontWeight: 600, fontSize: '13px', cursor: 'pointer', padding: '4px' }}>Edit Cart</button>
                </div>
                
                <div className="scroll-x" style={{ display: 'flex', overflowX: 'auto', gap: '16px', paddingBottom: '8px', scrollbarWidth: 'none' }}>
                  {items.map(item => (
                    <div key={item.product._id} style={{ position: 'relative', width: '64px', height: '64px', borderRadius: '12px', background: '#F3F4F6', flexShrink: 0 }}>
                      {item.product.imageUrl 
                        ? <img src={item.product.imageUrl} style={{ width: '100%', height: '100%', objectFit: 'cover', borderRadius: '12px' }} /> 
                        : <div style={{ width: '100%', height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center' }}><ShoppingBag size={20} color="#888" /></div>
                      }
                      <div style={{ position: 'absolute', top: '-6px', right: '-6px', background: '#000', color: '#fff', width: '22px', height: '22px', borderRadius: '50%', fontSize: '11px', fontWeight: 700, display: 'flex', alignItems: 'center', justifyContent: 'center', border: '2px solid #fff', zIndex: 2 }}>
                        {item.qty}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Lightning Fast Banner */}
              <div style={{ display: 'flex', alignItems: 'center', gap: '16px', padding: '16px', background: '#F0FDF4', borderRadius: '12px', marginBottom: '32px', border: '1px solid #DCFCE7' }}>
                <div style={{ width: '40px', height: '40px', borderRadius: '50%', background: '#DCFCE7', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                  <Zap size={20} color="#16A34A" />
                </div>
                <div>
                  <div style={{ fontSize: '14px', fontWeight: 600, color: '#16A34A', marginBottom: '2px' }}>Lightning Fast Processing</div>
                  <div style={{ fontSize: '13px', color: '#15803D' }}>Pay later while we pack your order!</div>
                </div>
              </div>

              {/* Total Summary */}
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px' }}>
                <span style={{ fontSize: '18px', fontWeight: 600, color: '#111' }}>Total Amount</span>
                <span style={{ fontSize: '24px', fontWeight: 800, color: '#111' }}>₹{total.toFixed(2)}</span>
              </div>

              {/* Confirm Slider */}
              <div style={{ marginTop: '16px' }}>
                <SwipeToConfirm onConfirm={placeOrderFirst} loading={loading} text="Swipe to Place Order" />
              </div>
            </div>
          </motion.div>
        )}

        {step === 'done' && (
          <motion.div key="done" initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} style={{ textAlign: 'center', padding: '60px 20px' }}>
            <div style={{ width: 80, height: 80, borderRadius: '50%', background: '#10B981', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 24px', color: '#fff', boxShadow: '0 8px 32px rgba(16,185,129,0.3)' }}>
              <CheckCircle size={40} />
            </div>
            <h2 style={{ fontSize: '26px', fontWeight: 700, marginBottom: '8px', color: '#111', letterSpacing: '-0.02em' }}>Order Placed!</h2>
            <p style={{ fontSize: '15px', color: '#666' }}>Redirecting to tracking...</p>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}
