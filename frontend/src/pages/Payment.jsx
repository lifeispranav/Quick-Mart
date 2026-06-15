import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowLeft, Zap, Loader2, ShieldCheck, Circle, CheckCircle2, QrCode } from 'lucide-react';
import api from '../services/api';

const METHODS = [
  { id: 'upi',     label: 'UPI',                 sub: 'Google Pay, PhonePe, Paytm' },
  { id: 'card',    label: 'Credit / Debit Card', sub: 'Visa, Mastercard, RuPay'    },
  { id: 'netbank', label: 'Net Banking',         sub: 'All major banks supported'  },
];

export default function Payment() {
  const { id }     = useParams();
  const navigate   = useNavigate();
  const [order, setOrder]   = useState(null);
  const [loading, setLoading] = useState(true);

  // Payment states
  const [method, setMethod] = useState('upi');
  const [upiType, setUpiType] = useState('id'); // 'id' or 'qr'
  const [upiId, setUpiId] = useState('');
  const [payLoading, setPayLoading] = useState(false);
  const [showRazorpay, setShowRazorpay] = useState(false);

  useEffect(() => {
    const fetchOrder = async () => {
      try {
        const res = await api.get(`/orders/${id}`);
        setOrder(res.data.order);
      } catch (e) {
        console.error(e);
      } finally {
        setLoading(false);
      }
    };
    fetchOrder();
  }, [id]);

  const completePayment = async () => {
    setPayLoading(true);
    setShowRazorpay(true);
    await new Promise(r => setTimeout(r, 2500)); 
    try {
      await api.post(`/orders/${id}/pay`, { paymentMethod: 'online' });
      setShowRazorpay(false);
      setPayLoading(false);
      // Navigate back to tracking page after successful payment
      navigate(`/orders/track/${id}`);
    } catch (e) {
      const errs = e.response?.data?.errors;
      const msg = errs && errs.length > 0 ? errs.map(err => `${err.field}: ${err.message}`).join(', ') : e.response?.data?.message || 'Payment failed.';
      alert(msg);
      setShowRazorpay(false);
      setPayLoading(false);
    }
  };

  if (loading) return (
    <div className="page-bare" style={{ display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
      <Loader2 size={32} color="var(--t3)" className="spin" />
    </div>
  );

  return (
    <motion.div 
      className="page-full" style={{ background: '#F8FAFC' }}
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -20 }}
      transition={{ duration: 0.25, ease: "easeOut" }}
    >
      <div style={{ padding: '16px 20px', display: 'flex', alignItems: 'center', gap: 12, background: '#fff', borderBottom: '1px solid #E5E7EB', position: 'sticky', top: 0, zIndex: 10 }}>
        <button onClick={() => navigate(-1)} style={{ background: 'none', border: 'none', padding: 0, cursor: 'pointer', display: 'flex', alignItems: 'center', color: '#111' }}>
          <ArrowLeft size={24} />
        </button>
        <h1 style={{ fontSize: 18, fontWeight: 700, margin: 0 }}>Complete Payment</h1>
      </div>

      <div style={{ padding: '24px 20px', overflowY: 'auto', paddingBottom: 120 }}>
        
        {/* Order Summary Preview */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '32px' }}>
          <div>
            <p style={{ fontSize: '14px', color: '#6B7280', marginBottom: '4px' }}>Amount to pay</p>
            <p style={{ fontSize: '36px', fontWeight: 800, color: '#111', letterSpacing: '-0.02em' }}>₹{order?.totalAmount}</p>
          </div>
          <div style={{ background: '#FEF3C7', padding: '8px 12px', borderRadius: '8px', display: 'flex', alignItems: 'center', gap: '6px' }}>
            <Zap size={16} color="#D97706" fill="#FDE68A" />
            <span style={{ fontSize: '13px', fontWeight: 700, color: '#D97706' }}>Lightning Fast</span>
          </div>
        </div>

        <p style={{ fontSize: '15px', fontWeight: 600, color: '#111', marginBottom: '16px' }}>Select Payment Method</p>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '16px', marginBottom: '32px' }}>
          {METHODS.map(m => (
            <div key={m.id}>
              <button
                onClick={() => setMethod(m.id)}
                style={{
                  width: '100%',
                  display: 'flex', alignItems: 'center', gap: '16px',
                  padding: '16px',
                  background: '#fff',
                  border: `2px solid ${method === m.id ? '#111' : 'transparent'}`,
                  borderRadius: '16px', cursor: 'pointer',
                  textAlign: 'left', transition: 'all 0.2s',
                  boxShadow: '0 4px 12px rgba(0,0,0,0.04)'
                }}
              >
                <div style={{ flex: 1 }}>
                  <p style={{ fontSize: '16px', fontWeight: 600, color: '#111', marginBottom: '4px' }}>{m.label}</p>
                  <p style={{ fontSize: '13px', color: '#6B7280' }}>{m.sub}</p>
                </div>
                {method === m.id ? (
                  <div style={{ width: '24px', height: '24px', borderRadius: '50%', border: '7px solid #111', background: '#fff' }} />
                ) : (
                  <Circle size={24} color="#D1D5DB" strokeWidth={2} />
                )}
              </button>

              {/* Expandable options for UPI */}
              <AnimatePresence>
                {method === 'upi' && m.id === 'upi' && (
                  <motion.div 
                    initial={{ height: 0, opacity: 0 }} 
                    animate={{ height: 'auto', opacity: 1 }} 
                    exit={{ height: 0, opacity: 0 }}
                    style={{ overflow: 'hidden' }}
                  >
                    <div style={{ background: '#fff', border: '2px solid #111', borderTop: 'none', borderBottomLeftRadius: '16px', borderBottomRightRadius: '16px', padding: '16px', marginTop: '-12px', paddingTop: '28px' }}>
                      
                      {/* UPI Toggle */}
                      <div style={{ display: 'flex', background: '#F1F5F9', borderRadius: '8px', padding: '4px', marginBottom: '16px' }}>
                        <button 
                          onClick={() => setUpiType('id')}
                          style={{ flex: 1, padding: '8px', borderRadius: '6px', border: 'none', background: upiType === 'id' ? '#fff' : 'transparent', color: upiType === 'id' ? '#111' : '#64748B', fontSize: '13px', fontWeight: 600, cursor: 'pointer', boxShadow: upiType === 'id' ? '0 2px 4px rgba(0,0,0,0.05)' : 'none' }}
                        >
                          UPI ID
                        </button>
                        <button 
                          onClick={() => setUpiType('qr')}
                          style={{ flex: 1, padding: '8px', borderRadius: '6px', border: 'none', background: upiType === 'qr' ? '#fff' : 'transparent', color: upiType === 'qr' ? '#111' : '#64748B', fontSize: '13px', fontWeight: 600, cursor: 'pointer', boxShadow: upiType === 'qr' ? '0 2px 4px rgba(0,0,0,0.05)' : 'none', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '6px' }}
                        >
                          <QrCode size={16} /> QR Code
                        </button>
                      </div>

                      {upiType === 'id' ? (
                        <input 
                          style={{ width: '100%', padding: '16px', borderRadius: '12px', border: '1px solid #E5E7EB', outline: 'none', fontSize: '15px', background: '#F8FAFC' }}
                          placeholder="e.g. name@bank" 
                          value={upiId} 
                          onChange={e => setUpiId(e.target.value)} 
                        />
                      ) : (
                        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', padding: '16px 0' }}>
                          <img src="/qr-code.png" alt="UPI QR Code" style={{ width: '180px', height: '180px', borderRadius: '16px', border: '1px solid #E5E7EB', marginBottom: '16px', padding: '8px', background: '#fff', boxShadow: '0 4px 12px rgba(0,0,0,0.05)' }} />
                          <p style={{ fontSize: '14px', color: '#4B5563', fontWeight: 500 }}>Scan with any UPI app to pay</p>
                        </div>
                      )}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          ))}
        </div>
      </div>

      {/* Fixed Bottom CTA */}
      <div style={{ position: 'fixed', bottom: 0, left: '50%', transform: 'translateX(-50%)', width: '100%', maxWidth: 430, padding: '20px', background: '#fff', borderTop: '1px solid #E5E7EB', display: 'flex', flexDirection: 'column', alignItems: 'center', zIndex: 100 }}>
        <button 
          style={{ width: 'auto', minWidth: '240px', padding: '16px 32px', borderRadius: '16px', background: '#111', color: '#fff', fontSize: '16px', fontWeight: 700, border: 'none', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px', cursor: (payLoading || (method === 'upi' && upiType === 'id' && !upiId.trim())) ? 'not-allowed' : 'pointer', opacity: (method === 'upi' && upiType === 'id' && !upiId.trim()) ? 0.5 : 1, boxShadow: '0 8px 24px rgba(0,0,0,0.15)' }}
          onClick={completePayment} 
          disabled={payLoading || (method === 'upi' && upiType === 'id' && !upiId.trim())}
        >
          {payLoading ? <Loader2 size={20} className="spin" /> : `Pay ₹${order?.totalAmount}`}
        </button>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '6px', marginTop: '16px' }}>
          <ShieldCheck size={14} color="#9CA3AF" />
          <span style={{ fontSize: '12px', color: '#6B7280', fontWeight: 500 }}>Secured by Razorpay — 256-bit SSL</span>
        </div>
      </div>

      {/* Fake Razorpay Overlay */}
      <AnimatePresence>
        {showRazorpay && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.85)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 9999, padding: 20 }}
          >
            <motion.div
              initial={{ scale: 0.9, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              style={{ background: '#fff', borderRadius: 8, width: '100%', maxWidth: 360, overflow: 'hidden' }}
            >
              <div style={{ background: '#111', padding: '16px 20px', color: '#fff', display: 'flex', alignItems: 'center', gap: 12 }}>
                <ShieldCheck size={24} />
                <div>
                  <p style={{ fontSize: 15, fontWeight: 600 }}>Razorpay Checkout</p>
                  <p style={{ fontSize: 12, opacity: 0.9 }}>Quick</p>
                </div>
              </div>
              <div style={{ padding: '32px 20px', textAlign: 'center' }}>
                <Loader2 size={36} color="#111" className="spin" style={{ margin: '0 auto 16px' }} />
                <p style={{ fontSize: 15, fontWeight: 600, marginBottom: 4 }}>Processing Payment</p>
                <p style={{ fontSize: 13, color: 'var(--t3)' }}>Please do not close this window</p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}
