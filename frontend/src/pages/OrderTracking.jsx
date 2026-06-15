import { useState, useEffect, useRef } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowLeft, Clock, Package, ShieldCheck, ChevronRight, User, Home, MapPin, Store, Zap, Loader2, Circle, CheckCircle2, Truck } from 'lucide-react';
import api from '../services/api';

const METHODS = [
  { id: 'upi',     label: 'UPI',                 sub: 'Google Pay, PhonePe, Paytm' },
  { id: 'card',    label: 'Credit / Debit Card', sub: 'Visa, Mastercard, RuPay'    },
  { id: 'netbank', label: 'Net Banking',         sub: 'All major banks supported'  },
];

export default function OrderTracking() {
  const { id }     = useParams();
  const navigate   = useNavigate();
  const [order, setOrder]   = useState(null);
  const [loading, setLoading] = useState(true);
  const intervalRef = useRef(null);

  // Payment states
  const [method, setMethod] = useState('upi');
  const [upiId, setUpiId] = useState('');
  const [payLoading, setPayLoading] = useState(false);
  const [showRazorpay, setShowRazorpay] = useState(false);

  const fetchOrder = async () => {
    try {
      const res = await api.get(`/orders/${id}`);
      setOrder(res.data.order);
      if (['delivered','failed'].includes(res.data.order.status)) {
        clearInterval(intervalRef.current);
      }
    } catch { /* keep polling */ }
    finally { setLoading(false); }
  };

  useEffect(() => {
    fetchOrder();
    intervalRef.current = setInterval(fetchOrder, 3000);
    return () => clearInterval(intervalRef.current);
  }, [id]);

  const completePayment = async () => {
    setPayLoading(true);
    setShowRazorpay(true);
    await new Promise(r => setTimeout(r, 2500)); 
    try {
      await api.post(`/orders/${id}/pay`, { paymentMethod: 'online' });
      setShowRazorpay(false);
      setPayLoading(false);
      fetchOrder(); // refresh order state immediately
    } catch (e) {
      const errs = e.response?.data?.errors;
      const msg = errs && errs.length > 0 ? errs.map(err => `${err.field}: ${err.message}`).join(', ') : e.response?.data?.message || 'Payment failed.';
      alert(msg);
      setShowRazorpay(false);
      setPayLoading(false);
    }
  };

  const isPending = order?.paymentStatus === 'pending';

  if (loading) return (
    <div className="page-bare" style={{ display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
      <div style={{ textAlign: 'center' }}>
        <Clock size={32} color="var(--t3)" style={{ marginBottom: '12px' }} />
        <p style={{ color: 'var(--t3)' }}>Loading order...</p>
      </div>
    </div>
  );

  return (
    <motion.div 
      className="page-full" style={{ display: 'flex', flexDirection: 'column', background: '#F3F4F6' }}
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -20 }}
      transition={{ duration: 0.25, ease: "easeOut" }}
    >
      {/* ── Green Header ────────────────────────────────────────────── */}
      <div style={{ background: '#16A34A', color: '#fff', paddingTop: '20px', paddingBottom: '24px', zIndex: 10 }}>
        <div style={{ display: 'flex', alignItems: 'center', padding: '0 20px', marginBottom: '20px', justifyContent: 'space-between' }}>
          <button onClick={() => navigate('/orders')} style={{ background: 'none', border: 'none', color: '#fff', padding: 0, cursor: 'pointer', width: 24 }}>
            <ArrowLeft size={24} />
          </button>
          <div style={{ flex: 1, textAlign: 'center' }}>
            <p style={{ fontSize: '13px', opacity: 0.9, marginBottom: '2px' }}>Express store</p>
            <p style={{ fontSize: '16px', fontWeight: 600 }}>Hadapsar</p>
          </div>
          <div style={{ width: 24, display: 'flex', justifyContent: 'flex-end', overflow: 'visible' }}>
            {isPending && (
              <motion.button 
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                animate={{ boxShadow: ['0 0 0 0 rgba(255,255,255,0.6)', '0 0 0 8px rgba(255,255,255,0)'] }}
                transition={{ repeat: Infinity, duration: 1.5 }}
                onClick={() => navigate(`/orders/pay/${id}`)}
                style={{ padding: '6px 14px', background: '#fff', color: '#16A34A', borderRadius: '20px', fontSize: '13px', fontWeight: 800, border: 'none', cursor: 'pointer', whiteSpace: 'nowrap', display: 'flex', alignItems: 'center', gap: '4px' }}
              >
                <Zap size={14} color="#16A34A" fill="#16A34A" /> Pay Now
              </motion.button>
            )}
          </div>
        </div>
        <div style={{ textAlign: 'center' }}>
          <h2 style={{ fontSize: '26px', fontWeight: 700, marginBottom: '12px' }}>Items are packed</h2>
          <div style={{ background: 'rgba(255,255,255,0.2)', display: 'inline-block', padding: '8px 16px', borderRadius: '8px', fontSize: '14px', fontWeight: 600 }}>
            Arriving in {order?.estimatedDeliveryMinutes || 9} minutes
          </div>
        </div>
      </div>

      <div style={{ flex: 1, overflowY: 'auto', paddingBottom: 120 }}>
        {/* ── Map Section (Live & Interactive) ────────────────────────── */}
        <div style={{ width: '100%', height: '240px', position: 'relative', marginTop: '-20px', zIndex: 1, overflow: 'hidden', borderRadius: '0 0 24px 24px' }}>
          <motion.div 
            drag 
            dragConstraints={{ left: -80, right: 80, top: -40, bottom: 40 }}
            dragElastic={0.1}
            style={{ width: '150%', height: '150%', position: 'absolute', top: '-25%', left: '-25%', background: 'url(/map-bg.png) center/cover', cursor: 'grab' }}
            whileTap={{ cursor: 'grabbing' }}
          >
            {/* The SVG route layer */}
            <svg width="100%" height="100%" style={{ position: 'absolute', top: 0, left: 0 }}>
              <motion.path 
                d="M 160 140 Q 300 160 340 240" 
                fill="transparent" 
                stroke="#111" 
                strokeWidth="3" 
                strokeDasharray="8 8" 
                initial={{ strokeDashoffset: 0 }}
                animate={{ strokeDashoffset: -32 }}
                transition={{ duration: 1.5, repeat: Infinity, ease: "linear" }}
              />
            </svg>
            
            {/* Store Pin */}
            <div style={{ position: 'absolute', top: '116px', left: '140px' }}>
              <motion.div animate={{ scale: [1, 1.4, 1], opacity: [0.3, 0, 0.3] }} transition={{ duration: 2, repeat: Infinity }} style={{ position: 'absolute', inset: -10, background: '#F59E0B', borderRadius: '50%' }} />
              <div style={{ position: 'relative', background: '#fff', borderRadius: '50%', padding: '8px', boxShadow: '0 4px 12px rgba(0,0,0,0.15)' }}>
                <Store size={22} color="#F59E0B" fill="#FEF3C7" />
              </div>
            </div>

            {/* Home Pin */}
            <div style={{ position: 'absolute', top: '216px', left: '320px' }}>
              <motion.div animate={{ scale: [1, 1.5, 1], opacity: [0.4, 0, 0.4] }} transition={{ duration: 2, repeat: Infinity, delay: 1 }} style={{ position: 'absolute', inset: -12, background: '#10B981', borderRadius: '50%' }} />
              <div style={{ position: 'relative', background: '#fff', borderRadius: '50%', padding: '8px', boxShadow: '0 4px 12px rgba(0,0,0,0.15)' }}>
                <Home size={22} color="#10B981" fill="#D1FAE5" />
              </div>
            </div>

            {/* Moving Delivery Truck */}
            <motion.div 
              initial={{ x: 160, y: 140 }}
              animate={
                order?.status === 'out_for_delivery' 
                  ? { x: [200, 280], y: [145, 175] } 
                  : ['processing', 'dispatched'].includes(order?.status) 
                    ? { x: 160, y: 140 } 
                    : { x: 340, y: 240 }
              }
              transition={
                order?.status === 'out_for_delivery'
                  ? { duration: 3, repeat: Infinity, ease: "easeInOut", repeatType: "reverse" }
                  : { type: "spring", stiffness: 60 }
              }
              style={{ position: 'absolute', width: 36, height: 36, background: '#111', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: '0 4px 12px rgba(0,0,0,0.3)', marginLeft: -18, marginTop: -18, zIndex: 5 }}
            >
              <Truck size={18} color="#fff" fill="#111" />
            </motion.div>
          </motion.div>

          {/* Live Badge */}
          <div style={{ position: 'absolute', top: 36, right: 16, background: '#fff', padding: '6px 12px', borderRadius: '20px', display: 'flex', alignItems: 'center', gap: 6, boxShadow: '0 4px 12px rgba(0,0,0,0.1)', zIndex: 10, pointerEvents: 'none' }}>
            <motion.div animate={{ opacity: [1, 0.2, 1] }} transition={{ duration: 1.5, repeat: Infinity }} style={{ width: 8, height: 8, borderRadius: '50%', background: '#EF4444' }} />
            <span style={{ fontSize: 12, fontWeight: 700, color: '#111', letterSpacing: '0.02em' }}>LIVE</span>
          </div>
        </div>

        {/* ── Status Card ────────────────────────────────────────────── */}
        <div style={{ margin: '-20px 16px 16px', background: '#fff', borderRadius: '16px', padding: '20px', boxShadow: '0 4px 20px rgba(0,0,0,0.06)', position: 'relative', zIndex: 10 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '16px', marginBottom: '20px' }}>
            <div style={{ width: '56px', height: '56px', borderRadius: '50%', background: '#FEF3C7', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
              <User size={28} color="#D97706" />
            </div>
            <div>
              <h3 style={{ fontSize: '16px', fontWeight: 600, color: '#111', lineHeight: 1.3 }}>We are assigning a delivery partner to take your order</h3>
            </div>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px', padding: '12px', background: '#F9FAFB', borderRadius: '12px', border: '1px solid #F3F4F6' }}>
            <ShieldCheck size={24} color="#10B981" />
            <div style={{ flex: 1 }}>
              <p style={{ fontSize: '13px', fontWeight: 600, color: '#374151', marginBottom: '2px' }}>Your store is only 0.9 km away</p>
              <p style={{ fontSize: '12px', color: '#6B7280' }}>Learn about delivery partner safety</p>
            </div>
            <ChevronRight size={18} color="#9CA3AF" />
          </div>
        </div>

        {/* ── Order Summary ──────────────────────────────────────────── */}
        <div style={{ margin: '0 16px 16px', background: '#fff', borderRadius: '16px', padding: '20px', boxShadow: '0 4px 20px rgba(0,0,0,0.06)' }}>
          <h3 style={{ fontSize: '15px', fontWeight: 700, marginBottom: '16px', color: '#111' }}>Order Summary</h3>
          {order?.items?.map((item, idx) => (
            <div key={idx} style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '12px' }}>
              <span style={{ fontSize: '14px', color: '#4B5563' }}>{item.name || 'Item'} × {item.qty}</span>
              <span style={{ fontSize: '14px', fontWeight: 500, color: '#111' }}>₹{(item.price * item.qty).toFixed(0)}</span>
            </div>
          ))}
          <div style={{ borderTop: '1px solid #F3F4F6', paddingTop: '16px', marginTop: '4px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <span style={{ fontSize: '16px', fontWeight: 700, color: '#111' }}>Total</span>
            <span style={{ fontSize: '18px', fontWeight: 800, color: '#111' }}>₹{order?.totalAmount}</span>
          </div>
        </div>

        {/* ── Postpaid Payment CTA ────────────────────────────────────── */}
        {isPending && (
          <div style={{ margin: '0 16px 24px', background: '#fff', borderRadius: '16px', padding: '24px', border: '1px solid #E5E7EB', boxShadow: '0 4px 12px rgba(0,0,0,0.05)' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '12px' }}>
              <Zap size={24} color="#111" fill="#111" />
              <h3 style={{ fontSize: '18px', fontWeight: 700, color: '#111' }}>Payment Pending</h3>
            </div>
            <p style={{ fontSize: '14px', color: '#4B5563', marginBottom: '24px', lineHeight: 1.5 }}>
              Your order is being packed. Pay <strong style={{ color: '#111' }}>₹{order?.totalAmount}</strong> now to ensure lightning-fast delivery!
            </p>
            <div style={{ display: 'flex', justifyContent: 'center' }}>
              <button 
                style={{ padding: '14px 32px', borderRadius: '12px', background: '#111', color: '#fff', fontSize: '16px', fontWeight: 700, border: 'none', cursor: 'pointer' }}
                onClick={() => navigate(`/orders/pay/${id}`)}
              >
                Complete Payment
              </button>
            </div>
          </div>
        )}

      </div>
    </motion.div>
  );
}
