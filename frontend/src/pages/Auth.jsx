import { useState, useRef, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Phone, ArrowRight, Loader2, Sparkles, Zap, ChevronLeft } from 'lucide-react';
import api from '../services/api';
import useAuthStore from '../store/authStore';

export default function Auth() {
  const navigate   = useNavigate();
  const { login } = useAuthStore();

  const [step,    setStep]    = useState('phone');
  const [phone,   setPhone]   = useState('');
  const [otp,     setOtp]     = useState(['','','','','','']);
  const [loading, setLoading] = useState(false);
  const [error,   setError]   = useState('');

  const inputRefs = useRef([]);

  const fmt = v => v.replace(/\D/g, '').slice(0, 10);

  const sendOtp = async () => {
    if (phone.length < 10) { setError('Enter a valid 10-digit number'); return; }
    setLoading(true); setError('');
    try {
      await api.post('/auth/send-otp', { phone: `+91${phone}` });
      setStep('otp');
    } catch (e) { setError(e.response?.data?.message || 'Failed to send OTP'); }
    finally { setLoading(false); }
  };

  const verifyOtp = async () => {
    const code = otp.join('');
    if (code.length < 6) { setError('Enter all 6 digits'); return; }
    setLoading(true); setError('');
    try {
      const r = await api.post('/auth/verify-otp', { phone: `+91${phone}`, otp: code });
      login(r.data.token, r.data.user);
      navigate('/home', { replace: true });
    } catch (e) { setError(e.response?.data?.message || 'Invalid OTP'); }
    finally { setLoading(false); }
  };

  const handleOtp = (v, i) => {
    const d = v.replace(/\D/g, '').slice(-1);
    const n = [...otp]; n[i] = d; setOtp(n);
    if (d && i < 5) inputRefs.current[i+1]?.focus();
  };

  const handleKeyDown = (e, i) => {
    if (e.key === 'Backspace' && !otp[i] && i > 0) {
      inputRefs.current[i-1]?.focus();
    } else if (e.key === 'Enter' && i === 5 && otp[5]) {
      verifyOtp();
    }
  };

  return (
    <div style={{
      minHeight: '100dvh', 
      background: '#ffffff',
      display: 'flex', flexDirection: 'column',
      position: 'relative', overflow: 'hidden'
    }}>
      {/* ── Background Elements ─────────────────────────────────────── */}
      <div style={{ position: 'absolute', top: '-10%', left: '-10%', width: '50vw', height: '50vw', background: 'radial-gradient(circle, rgba(255,153,0,0.08) 0%, transparent 60%)', borderRadius: '50%', zIndex: 0 }} />
      <div style={{ position: 'absolute', bottom: '-15%', right: '-10%', width: '60vw', height: '60vw', background: 'radial-gradient(circle, rgba(255,184,17,0.06) 0%, transparent 60%)', borderRadius: '50%', zIndex: 0 }} />
      
      {/* ── Header ─────────────────────────────────────────────────── */}
      <div style={{ padding: '24px', position: 'relative', zIndex: 10 }}>
        {step === 'otp' && (
          <button 
            onClick={() => { setStep('phone'); setOtp(['','','','','','']); setError(''); }}
            style={{ width: 44, height: 44, borderRadius: '50%', background: '#f8f9fa', border: '1px solid #e5e7eb', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer', marginBottom: '24px' }}
          >
            <ChevronLeft size={24} color="#111" />
          </button>
        )}
      </div>

      <div style={{ flex: 1, display: 'flex', flexDirection: 'column', padding: '0 24px', zIndex: 10 }}>
        
        {/* ── Logo & Branding ────────────────────────────────────── */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: 'easeOut' }}
          style={{ marginBottom: '40px', marginTop: step === 'otp' ? '0' : '8vh' }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '16px' }}>
            <div style={{ width: 48, height: 48, borderRadius: 16, background: 'linear-gradient(135deg, #FF9900, #FEB811)', display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: '0 8px 24px rgba(255,153,0,0.3)' }}>
              <Zap size={24} color="#fff" fill="#fff" />
            </div>
            <h1 style={{ fontSize: '32px', fontWeight: 800, color: '#111', letterSpacing: '-0.04em', display: 'flex', alignItems: 'flex-end', height: '32px' }}>
              quick<span style={{ color: '#FF9900', fontSize: '36px', lineHeight: '18px' }}>.</span>
            </h1>
          </div>
          <h2 style={{ fontSize: '32px', fontWeight: 700, color: '#111', lineHeight: 1.1, letterSpacing: '-0.02em', marginBottom: '12px' }}>
            {step === 'phone' ? 'Get anything delivered in minutes.' : 'Enter your security code.'}
          </h2>
          <p style={{ fontSize: '16px', color: '#6B7280', lineHeight: 1.5 }}>
            {step === 'phone' ? 'Sign in to start your zero-browsing shopping experience.' : `We've sent a 6-digit code to +91 ${phone}`}
          </p>
        </motion.div>

        {/* ── Forms ─────────────────────────────────────────────── */}
        <AnimatePresence mode="wait">
          {step === 'phone' ? (
            <motion.div
              key="phone"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.3 }}
              style={{ width: '100%', flex: 1, display: 'flex', flexDirection: 'column' }}
            >
              <div style={{ background: '#f8f9fa', borderRadius: '24px', padding: '8px 8px 8px 20px', display: 'flex', alignItems: 'center', gap: '12px', border: '1px solid #e5e7eb', boxShadow: 'inset 0 2px 4px rgba(0,0,0,0.02)', marginBottom: '24px' }}>
                <span style={{ fontSize: '18px', fontWeight: 600, color: '#111', display: 'flex', alignItems: 'center', gap: '8px' }}>
                  🇮🇳 +91
                </span>
                <div style={{ width: 1, height: 24, background: '#d1d5db' }} />
                <input
                  type="tel"
                  placeholder="Mobile number"
                  value={phone}
                  onChange={e => setPhone(fmt(e.target.value))}
                  onKeyDown={e => e.key === 'Enter' && sendOtp()}
                  maxLength={10}
                  autoFocus
                  style={{ flex: 1, background: 'transparent', border: 'none', outline: 'none', fontSize: '20px', fontWeight: 600, color: '#111', letterSpacing: '2px', padding: '12px 0' }}
                />
              </div>

              {error && (
                <motion.p initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }} style={{ color: '#EF4444', fontSize: '14px', marginBottom: '24px', fontWeight: 500, display: 'flex', alignItems: 'center', gap: '6px' }}>
                  <div style={{ width: 6, height: 6, borderRadius: '50%', background: '#EF4444' }} /> {error}
                </motion.p>
              )}

              <div style={{ marginTop: 'auto', paddingBottom: '40px' }}>
                <button 
                  onClick={sendOtp} 
                  disabled={loading || phone.length < 10}
                  style={{ 
                    width: '100%', padding: '20px', borderRadius: '20px', 
                    background: phone.length === 10 ? 'linear-gradient(135deg, #FF9900, #FEB811)' : '#f3f4f6', 
                    color: phone.length === 10 ? '#fff' : '#9CA3AF', 
                    fontSize: '18px', fontWeight: 700, border: 'none', 
                    display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '12px',
                    boxShadow: phone.length === 10 ? '0 12px 32px rgba(255,153,0,0.3)' : 'none',
                    cursor: phone.length === 10 ? 'pointer' : 'not-allowed',
                    transition: 'all 0.3s ease'
                  }}
                >
                  {loading ? <Loader2 size={24} className="spin" /> : <>Continue <ArrowRight size={20} /></>}
                </button>
                <p style={{ textAlign: 'center', fontSize: '12px', color: '#9CA3AF', marginTop: '16px' }}>
                  By continuing, you agree to Quick's Terms of Service and Privacy Policy.
                </p>
              </div>
            </motion.div>
          ) : (
            <motion.div
              key="otp"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 20 }}
              transition={{ duration: 0.3 }}
              style={{ width: '100%', flex: 1, display: 'flex', flexDirection: 'column' }}
            >
              <div style={{ display: 'flex', gap: '10px', marginBottom: '24px', justifyContent: 'space-between' }}>
                {otp.map((v, i) => (
                  <input
                    key={i}
                    ref={el => inputRefs.current[i] = el}
                    type="tel" 
                    maxLength={1} 
                    value={v}
                    onChange={e => handleOtp(e.target.value, i)}
                    onKeyDown={e => handleKeyDown(e, i)}
                    autoFocus={i === 0}
                    style={{
                      width: '100%', aspectRatio: '1/1.1', maxWidth: '56px', textAlign: 'center',
                      fontSize: '28px', fontWeight: 700,
                      background: v ? '#fff' : '#f8f9fa',
                      border: `2px solid ${v ? '#FF9900' : '#e5e7eb'}`,
                      borderRadius: '16px',
                      color: '#111', outline: 'none',
                      transition: 'all 0.2s ease',
                      boxShadow: v ? '0 4px 12px rgba(255,153,0,0.1)' : 'none'
                    }}
                  />
                ))}
              </div>

              {error && (
                <motion.p initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }} style={{ color: '#EF4444', fontSize: '14px', marginBottom: '24px', fontWeight: 500, display: 'flex', alignItems: 'center', gap: '6px' }}>
                  <div style={{ width: 6, height: 6, borderRadius: '50%', background: '#EF4444' }} /> {error}
                </motion.p>
              )}

              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '40px' }}>
                <p style={{ fontSize: '14px', color: '#6B7280' }}>Didn't receive the code?</p>
                <button style={{ background: 'none', border: 'none', color: '#FF9900', fontSize: '14px', fontWeight: 700, cursor: 'pointer' }}>
                  Resend OTP
                </button>
              </div>

              <div style={{ marginTop: 'auto', paddingBottom: '40px' }}>
                <div style={{ padding: '16px', borderRadius: '16px', background: 'rgba(255,153,0,0.1)', marginBottom: '24px', display: 'flex', gap: '12px', alignItems: 'flex-start' }}>
                  <Sparkles size={20} color="#FF9900" style={{ flexShrink: 0, marginTop: '2px' }} />
                  <div>
                    <p style={{ fontSize: '14px', fontWeight: 600, color: '#111', marginBottom: '4px' }}>Demo Mode Active</p>
                    <p style={{ fontSize: '13px', color: '#6B7280', lineHeight: 1.4 }}>Use code <strong style={{ color: '#FF9900' }}>123456</strong> to automatically verify and sign in for testing.</p>
                  </div>
                </div>

                <button 
                  onClick={verifyOtp} 
                  disabled={loading || otp.join('').length < 6}
                  style={{ 
                    width: '100%', padding: '20px', borderRadius: '20px', 
                    background: otp.join('').length === 6 ? 'linear-gradient(135deg, #FF9900, #FEB811)' : '#f3f4f6', 
                    color: otp.join('').length === 6 ? '#fff' : '#9CA3AF', 
                    fontSize: '18px', fontWeight: 700, border: 'none', 
                    display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '12px',
                    boxShadow: otp.join('').length === 6 ? '0 12px 32px rgba(255,153,0,0.3)' : 'none',
                    cursor: otp.join('').length === 6 ? 'pointer' : 'not-allowed',
                    transition: 'all 0.3s ease'
                  }}
                >
                  {loading ? <Loader2 size={24} className="spin" /> : 'Verify & Sign In'}
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
