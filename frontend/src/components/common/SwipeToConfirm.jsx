import { useState, useRef, useEffect } from 'react';
import { motion, useAnimation, useMotionValue, useTransform } from 'framer-motion';
import { ChevronRight, Loader2 } from 'lucide-react';

export default function SwipeToConfirm({ onConfirm, loading, text = "Swipe to Place Order" }) {
  const [confirmed, setConfirmed] = useState(false);
  const containerRef = useRef(null);
  const x = useMotionValue(0);
  const controls = useAnimation();
  const [containerWidth, setContainerWidth] = useState(0);
  
  // Thumb width = 52px, left padding = 4px, right padding = 4px
  // Max X translation = containerWidth - 52 - 8 = containerWidth - 60
  
  useEffect(() => {
    if (containerRef.current) {
      setContainerWidth(containerRef.current.offsetWidth);
    }
  }, []);

  // Update on window resize just in case
  useEffect(() => {
    const handleResize = () => {
      if (containerRef.current) setContainerWidth(containerRef.current.offsetWidth);
    };
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const handleDragEnd = async (e, info) => {
    const maxX = containerWidth - 60;
    if (info.offset.x >= maxX * 0.7) {
      // Confirmed!
      setConfirmed(true);
      await controls.start({ x: maxX, transition: { type: "spring", stiffness: 300, damping: 25 } });
      onConfirm();
    } else {
      // Snap back
      controls.start({ x: 0, transition: { type: "spring", stiffness: 300, damping: 25 } });
    }
  };

  const textOpacity = useTransform(x, [0, 100], [1, 0]);

  return (
    <div 
      ref={containerRef}
      style={{
        width: '100%',
        height: '60px',
        background: '#111',
        borderRadius: '30px',
        position: 'relative',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        overflow: 'hidden',
        boxShadow: '0 4px 12px rgba(0,0,0,0.1)'
      }}
    >
      <motion.span 
        style={{ 
          position: 'absolute', 
          color: '#fff', 
          fontWeight: 600, 
          fontSize: '16px',
          opacity: confirmed || loading ? 1 : textOpacity,
          zIndex: 1,
          pointerEvents: 'none',
          letterSpacing: '0.3px'
        }}
      >
        {loading ? (
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <Loader2 size={18} className="spin" /> Placing Order...
          </div>
        ) : confirmed ? 'Confirmed!' : text}
      </motion.span>

      {!confirmed && !loading && (
        <motion.div
          drag="x"
          dragConstraints={{ left: 0, right: containerWidth > 60 ? containerWidth - 60 : 0 }}
          dragElastic={0.05}
          onDragEnd={handleDragEnd}
          animate={controls}
          style={{ x }}
          className="swipe-thumb"
        >
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', width: '100%', height: '100%' }}>
            <ChevronRight size={24} color="#111" />
            <ChevronRight size={24} color="#111" style={{ marginLeft: '-14px', opacity: 0.5 }} />
          </div>
        </motion.div>
      )}

      <style>{`
        .swipe-thumb {
          position: absolute;
          left: 4px;
          width: 52px;
          height: 52px;
          background: #fff;
          border-radius: 50%;
          cursor: grab;
          z-index: 2;
          box-shadow: 0 4px 12px rgba(0,0,0,0.15);
          border: 1px solid #E5E7EB;
        }
        .swipe-thumb:active {
          cursor: grabbing;
        }
      `}</style>
    </div>
  );
}
