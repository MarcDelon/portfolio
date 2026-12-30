'use client';

import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';

export default function EditorialPreloader() {
  const [progress, setProgress] = useState(0);
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const start = performance.now();
    const duration = 1150; // Crisp, snappy ~1.15s editorial reveal
    let rafId = 0;

    const tick = (now: number) => {
      const elapsed = now - start;
      const t = Math.min(1, elapsed / duration);
      // Smooth easeOutExpo curve
      const eased = t === 1 ? 1 : 1 - Math.pow(2, -10 * t);
      setProgress(Math.round(eased * 100));

      if (t < 1) {
        rafId = requestAnimationFrame(tick);
      } else {
        setTimeout(() => setVisible(false), 180);
      }
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, []);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          key="editorial-preloader"
          initial={{ y: '0%' }}
          exit={{ y: '-100%' }}
          transition={{ duration: 0.72, ease: [0.76, 0, 0.24, 1] }}
          aria-label="Chargement du portfolio"
          style={{
            position: 'fixed',
            inset: 0,
            zIndex: 9999,
            background: '#FFFFFF',
            color: '#0E0E0E',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            willChange: 'transform',
            overflow: 'hidden',
          }}
        >
          {/* Center Monogram MD */}
          <motion.div
            initial={{ opacity: 0, y: 18, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -24 }}
            transition={{ duration: 0.48, ease: [0.22, 1, 0.36, 1] }}
            style={{
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              gap: '1.1rem',
            }}
          >
            <div
              style={{
                fontFamily: 'var(--font-display)',
                fontSize: 'clamp(4.2rem, 12vw, 7.5rem)',
                fontWeight: 900,
                letterSpacing: '-0.07em',
                lineHeight: 0.9,
                color: '#0E0E0E',
                userSelect: 'none',
              }}
            >
              MD
            </div>

            {/* Minimal Progress Track */}
            <div
              style={{
                width: 'min(220px, 56vw)',
                height: 2,
                background: 'rgba(14, 14, 14, 0.1)',
                borderRadius: 9999,
                overflow: 'hidden',
              }}
            >
              <div
                style={{
                  width: `${progress}%`,
                  height: '100%',
                  background: '#0E0E0E',
                  transition: 'width 60ms linear',
                }}
              />
            </div>
          </motion.div>

          {/* Bottom Corner Editorial Counter */}
          <div
            style={{
              position: 'absolute',
              bottom: 'clamp(1.25rem, 4vw, 2.25rem)',
              left: 'clamp(1.25rem, 4vw, 2.5rem)',
              right: 'clamp(1.25rem, 4vw, 2.5rem)',
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              fontSize: '0.74rem',
              fontWeight: 600,
              letterSpacing: '0.06em',
              textTransform: 'uppercase',
              color: '#8E8E8E',
            }}
          >
            <span>MARC DELON</span>
            <span style={{ color: '#0E0E0E', fontVariantNumeric: 'tabular-nums' }}>
              {String(progress).padStart(2, '0')}%
            </span>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
