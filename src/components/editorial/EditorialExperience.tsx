'use client';

import { useRef, useState } from 'react';
import {
  AnimatePresence,
  motion,
  useMotionValueEvent,
  useScroll,
  useSpring,
  useTransform,
} from 'framer-motion';
import { useLanguage } from '@/lib/LanguageContext';
import { JOURNEY_ITEMS, PROFILE } from '@/lib/editorialData';

export default function EditorialExperience() {
  const { lang } = useLanguage();
  const containerRef = useRef<HTMLElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end end'],
  });

  // 120Hz smooth continuous dot rotation on the center gauge
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 220,
    damping: 30,
    mass: 0.2,
    restDelta: 0.0005,
  });
  const gaugeRotate = useTransform(smoothProgress, [0, 1], [-55, 55]);

  useMotionValueEvent(scrollYProgress, 'change', (latest) => {
    const idx = Math.min(
      JOURNEY_ITEMS.length - 1,
      Math.max(0, Math.floor(latest * JOURNEY_ITEMS.length))
    );
    setActiveIndex((prev) => (prev !== idx ? idx : prev));
  });

  const jumpToIndex = (idx: number) => {
    setActiveIndex(idx);
    const el = containerRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const docTop = window.scrollY + rect.top;
    const scrollable = el.offsetHeight - window.innerHeight;
    if (scrollable > 0) {
      const targetY = docTop + ((idx + 0.15) / JOURNEY_ITEMS.length) * scrollable;
      window.scrollTo({ top: targetY, behavior: 'smooth' });
    }
  };

  const activeItem = JOURNEY_ITEMS[activeIndex];

  return (
    <section
      id="experience"
      ref={containerRef}
      style={{
        position: 'relative',
        height: `${JOURNEY_ITEMS.length * 52 + 65}vh`,
        background: 'var(--bg)',
        borderTop: '1px solid var(--border)',
      }}
    >
      <div
        style={{
          position: 'sticky',
          top: 0,
          height: '100svh',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'center',
          overflow: 'hidden',
          padding: 'calc(var(--nav-h) + 0.5rem) 0 1.5rem',
        }}
      >
        <div className="ed-container">
          {/* Header (centered like video 00:08-00:11) */}
          <div style={{ textAlign: 'center', marginBottom: 'clamp(1.25rem, 3.2vh, 2.75rem)' }}>
            <span className="ed-section-eyebrow">
              {lang === 'fr' ? 'Mon parcours' : 'My experience'}
            </span>
            <h2
              className="ed-heading"
              style={{ fontSize: 'clamp(1.75rem, 3.8vw, 3rem)' }}
            >
              {lang === 'fr' ? (
                <>
                  Où j’ai travaillé,
                  <br />
                  <span style={{ color: 'var(--muted-light)' }}>et ce que j’ai livré.</span>
                </>
              ) : (
                <>
                  Where I’ve worked,
                  <br />
                  <span style={{ color: 'var(--muted-light)' }}>and what I shipped.</span>
                </>
              )}
            </h2>
          </div>

          {/* Mobile Icon Row (matches video 00:08-00:11 mobile) */}
          <div className="ed-exp-icon-bar">
            {JOURNEY_ITEMS.map((item, idx) => {
              const isActive = idx === activeIndex;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => jumpToIndex(idx)}
                  aria-label={item.org}
                  style={{
                    flex: '0 0 auto',
                    width: 48,
                    height: 48,
                    borderRadius: '13px',
                    background: item.logo ? '#ffffff' : isActive ? '#111111' : '#f5f5f5',
                    color: isActive ? '#ffffff' : 'var(--ink-soft)',
                    border: isActive ? '1.5px solid var(--ink)' : '1px solid var(--border)',
                    boxShadow: isActive ? '0 8px 18px rgba(0,0,0,0.1)' : 'none',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    padding: item.logo ? 5 : 0,
                    fontFamily: 'var(--font-display)',
                    fontSize: item.bigNumber && item.bigNumber.length > 2 ? '0.62rem' : '0.84rem',
                    fontWeight: 800,
                    transform: isActive ? 'scale(1.08)' : 'scale(0.96)',
                    opacity: isActive ? 1 : 0.6,
                    transition: 'all 0.25s var(--ease)',
                    overflow: 'hidden',
                  }}
                >
                  {item.logo ? (
                    /* eslint-disable-next-line @next/next/no-img-element */
                    <img
                      src={item.logo}
                      alt={item.org}
                      style={{
                        width: '100%',
                        height: '100%',
                        objectFit: 'contain',
                        borderRadius: 7,
                      }}
                    />
                  ) : (
                    <span>{item.bigNumber || item.org.slice(0, 2)}</span>
                  )}
                </button>
              );
            })}
          </div>

          {/* 3-Column Sticky Stage */}
          <div className="ed-exp-stage-grid">
            {/* LEFT: Single Active White Bordered Card */}
            <div style={{ width: '100%' }}>
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeItem.id}
                  initial={{ opacity: 0, x: 24, scale: 0.98 }}
                  animate={{ opacity: 1, x: 0, scale: 1 }}
                  exit={{ opacity: 0, x: -24, scale: 0.98 }}
                  transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
                  style={{
                    background: '#ffffff',
                    borderRadius: '22px',
                    border: '1px solid var(--border-strong)',
                    boxShadow: 'var(--shadow-sm)',
                    padding: 'clamp(1.15rem, 2.5vw, 1.85rem)',
                  }}
                >
                  <div style={{ paddingBottom: '0.85rem', borderBottom: '1px solid var(--border)' }}>
                    <div style={{ fontSize: '0.72rem', fontWeight: 600, color: 'var(--muted-light)' }}>
                      {lang === 'fr' ? 'Poste' : 'Role'}
                    </div>
                    <div
                      style={{
                        fontFamily: 'var(--font-display)',
                        fontSize: 'clamp(1.05rem, 1.5vw, 1.25rem)',
                        fontWeight: 700,
                        letterSpacing: '-0.025em',
                        color: 'var(--ink)',
                        marginTop: '0.15rem',
                      }}
                    >
                      {activeItem.role[lang]}
                    </div>
                  </div>

                  <div
                    style={{
                      display: 'grid',
                      gridTemplateColumns: '1fr 1fr',
                      gap: '0.75rem',
                      padding: '0.8rem 0',
                      borderBottom: '1px solid var(--border)',
                    }}
                  >
                    <div>
                      <div style={{ fontSize: '0.68rem', color: 'var(--muted-light)' }}>
                        {lang === 'fr' ? 'Entreprise' : 'Company'}
                      </div>
                      <div style={{ fontSize: '0.86rem', fontWeight: 600, color: 'var(--ink)', marginTop: 2 }}>
                        {activeItem.org}
                      </div>
                    </div>
                    <div>
                      <div style={{ fontSize: '0.68rem', color: 'var(--muted-light)' }}>
                        {lang === 'fr' ? 'Période' : 'Period'}
                      </div>
                      <div style={{ fontSize: '0.86rem', fontWeight: 600, color: activeItem.accentBg, marginTop: 2 }}>
                        {activeItem.period}
                      </div>
                    </div>
                  </div>

                  <p style={{ fontSize: '0.84rem', color: 'var(--muted)', lineHeight: 1.55, marginTop: '0.85rem' }}>
                    {activeItem.summary[lang]}
                  </p>

                  <ul
                    style={{
                      marginTop: '0.75rem',
                      paddingLeft: '1rem',
                      display: 'flex',
                      flexDirection: 'column',
                      gap: '0.35rem',
                      fontSize: '0.8rem',
                      color: 'var(--ink-soft)',
                      lineHeight: 1.45,
                    }}
                  >
                    {activeItem.bullets[lang].slice(0, 3).map((b, i) => (
                      <li key={i}>{b}</li>
                    ))}
                  </ul>
                </motion.div>
              </AnimatePresence>
            </div>

            {/* CENTER: Circular Portrait inside Curved Dashed Gauge (Desktop) */}
            <div className="ed-exp-center-gauge">
              <div style={{ position: 'relative', width: 170, height: 170, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <svg viewBox="0 0 180 180" width="170" height="170" aria-hidden="true" style={{ position: 'absolute', inset: 0 }}>
                  <circle
                    cx="90"
                    cy="90"
                    r="76"
                    fill="none"
                    stroke="rgba(14,14,14,0.12)"
                    strokeWidth="1.2"
                    strokeDasharray="4 6"
                  />
                </svg>

                {/* 120fps Continuous Rotating Progress Dot on the Circle */}
                <motion.div
                  style={{
                    position: 'absolute',
                    inset: 0,
                    rotate: gaugeRotate,
                    pointerEvents: 'none',
                    willChange: 'transform',
                  }}
                >
                  <span
                    style={{
                      position: 'absolute',
                      right: 9,
                      top: '50%',
                      marginTop: -5,
                      width: 10,
                      height: 10,
                      borderRadius: '50%',
                      background: activeItem.accentBg,
                      boxShadow: `0 0 0 4px rgba(0,0,0,0.06)`,
                      transition: 'background 0.3s ease',
                    }}
                  />
                </motion.div>

                {/* Monochrome Portrait */}
                <div
                  style={{
                    width: 92,
                    height: 92,
                    borderRadius: '50%',
                    padding: 4,
                    background: '#ffffff',
                    border: '1px solid var(--border-strong)',
                    boxShadow: 'var(--shadow-md)',
                    position: 'relative',
                    zIndex: 2,
                  }}
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={PROFILE.avatar}
                    alt={PROFILE.shortName}
                    style={{
                      width: '100%',
                      height: '100%',
                      objectFit: 'cover',
                      objectPosition: '50% 18%',
                      borderRadius: '50%',
                      filter: 'grayscale(100%) contrast(1.06)',
                      background: '#f5f5f5',
                    }}
                  />
                </div>
              </div>

              {/* Tiny step indicator */}
              <div style={{ display: 'flex', gap: '5px', marginTop: '0.5rem' }}>
                {JOURNEY_ITEMS.map((item, idx) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => jumpToIndex(idx)}
                    aria-label={item.org}
                    style={{
                      width: idx === activeIndex ? 18 : 6,
                      height: 6,
                      borderRadius: 9999,
                      background: idx === activeIndex ? activeItem.accentBg : '#d4d4d4',
                      transition: 'all 0.25s var(--ease)',
                    }}
                  />
                ))}
              </div>
            </div>

            {/* RIGHT: Clean Vibrant Floating Brand Mark (Desktop, matches video 00:08-00:11) */}
            <div className="ed-exp-right-brand">
              <AnimatePresence mode="wait">
                <motion.div
                  key={`brand-${activeItem.id}`}
                  initial={{ opacity: 0, scale: 0.78, y: 24, rotate: -6 }}
                  animate={{ opacity: 1, scale: 1, y: 0, rotate: 0 }}
                  exit={{ opacity: 0, scale: 0.85, y: -20, rotate: 6 }}
                  transition={{ type: 'spring', stiffness: 280, damping: 24 }}
                  style={{
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    textAlign: 'center',
                  }}
                >
                  {activeItem.logo ? (
                    <div
                      style={{
                        width: 230,
                        height: 120,
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        marginBottom: '1.25rem',
                      }}
                    >
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={activeItem.logo}
                        alt={activeItem.org}
                        style={{
                          maxWidth: '100%',
                          maxHeight: '100%',
                          width: 'auto',
                          height: 'auto',
                          objectFit: 'contain',
                          borderRadius: activeItem.id === 'novadev' ? '18px' : '0px',
                        }}
                      />
                    </div>
                  ) : (
                    <div
                      style={{
                        width: 124,
                        height: 124,
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        marginBottom: '1rem',
                      }}
                    >
                      <span
                        style={{
                          fontFamily: 'var(--font-display)',
                          fontSize: activeItem.bigNumber && activeItem.bigNumber.length > 2 ? '3.2rem' : '4.5rem',
                          fontWeight: 800,
                          letterSpacing: '-0.06em',
                          color: 'var(--ink)',
                        }}
                      >
                        {activeItem.bigNumber}
                      </span>
                    </div>
                  )}

                  <div
                    style={{
                      fontFamily: 'var(--font-display)',
                      fontSize: '1.4rem',
                      fontWeight: 700,
                      letterSpacing: '-0.03em',
                      color: 'var(--ink)',
                    }}
                  >
                    {activeItem.org}
                  </div>
                  <div style={{ fontSize: '0.82rem', color: 'var(--muted)', marginTop: '0.25rem' }}>
                    {activeItem.location} · {activeItem.badge}
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </div>
      </div>

      <style>{`
        .ed-exp-icon-bar {
          display: none;
          justify-content: center;
          gap: 0.5rem;
          overflow-x: auto;
          padding: 0.25rem 0 1.25rem;
          scrollbar-width: none;
        }
        .ed-exp-stage-grid {
          display: grid;
          grid-template-columns: 1.15fr 0.6fr 1fr;
          gap: clamp(1.5rem, 3vw, 3rem);
          align-items: center;
        }
        .ed-exp-center-gauge,
        .ed-exp-right-brand {
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
        }
        @media (max-width: 960px) {
          .ed-exp-icon-bar {
            display: flex;
          }
          .ed-exp-stage-grid {
            grid-template-columns: 1fr;
          }
          .ed-exp-center-gauge,
          .ed-exp-right-brand {
            display: none;
          }
        }
      `}</style>
    </section>
  );
}
