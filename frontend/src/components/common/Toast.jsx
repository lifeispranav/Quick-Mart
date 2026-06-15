import { AnimatePresence, motion } from 'framer-motion';
import useToastStore from '../../store/toastStore';
import { CheckCircle } from 'lucide-react';

export default function Toast() {
  const { toast } = useToastStore();

  return (
    <AnimatePresence>
      {toast && (
        <motion.div
          initial={{ opacity: 0, y: 50, scale: 0.9 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 20, scale: 0.9 }}
          style={{
            position: 'fixed',
            bottom: 80, // slightly above bottom nav
            left: '50%',
            transform: 'translateX(-50%)',
            zIndex: 9999,
            pointerEvents: 'none',
          }}
        >
          <div style={{
            background: 'var(--t1)',
            color: '#fff',
            padding: '12px 24px',
            borderRadius: 'var(--r-full)',
            fontSize: '14px',
            fontWeight: 600,
            display: 'flex',
            alignItems: 'center',
            gap: '8px',
            boxShadow: '0 8px 32px rgba(0,0,0,0.2)',
          }}>
            <CheckCircle size={16} color="var(--success)" />
            {toast}
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
