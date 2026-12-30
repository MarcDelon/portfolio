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
import { HOBBIES_DATA, LANGUAGES_DATA, TOOLKIT_ITEMS } from '@/lib/editorialData';

export default function EditorialToolkit() {
  const { lang } = useLanguage();
  const containerRef = useRef<HTMLElement>(null);
  const [activeIdx, setActiveIdx] = useState(0);
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end end'],
  });

  // 120Hz GPU-accelerated smooth spring rotation for mobile & desktop touch scrolling
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 200,
    damping: 28,
    mass: 0.22,
    restDelta: 0.0005,
  });

  const orbitRotate = useTransform(smoothProgress, [0, 1], [-55, 135]);
  const counterRotate = useTransform(orbitRotate, (deg) => -deg);

  useMotionValueEvent(scrollYProgress, 'change', (latest) => {
    const idx = Math.min(
      TOOLKIT_ITEMS.length - 1,
      Math.max(0, Math.floor(latest * TOOLKIT_ITEMS.length))
    );
    setActiveIdx((prev) => (prev !== idx ? idx : prev));
  });

  const shownIndex = hoveredIdx !== null ? hoveredIdx : activeIdx;
  const activeTool = TOOLKIT_ITEMS[shownIndex];

  return (
    <section
      id="toolkit"
      ref={containerRef}
      style={{
        position: 'relative',
        background: 'var(--bg)',
        borderTop: '1px solid var(--border)',
      }}
    >
      {/* Scroll-Driven Sticky Orbit Stage */}
      <div style={{ height: '240vh', position: 'relative' }}>
        <div
          style={{
            position: 'sticky',
            top: 0,
            height: '100svh',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between',
            overflow: 'hidden',
            padding: 'calc(var(--nav-h) + 0.85rem) 0 1.25rem',
          }}
        >
          <div
            className="ed-container"
            style={{
              flex: 1,
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between',
            }}
          >
            {/* Top Heading */}
            <div className="ed-tk-header">
              <span className="ed-section-eyebrow">
                {lang === 'fr' ? 'Ma stack technique' : 'My toolkit'}
              </span>
              <h2 className="ed-heading" style={{ fontSize: 'clamp(1.6rem, 3vw, 2.35rem)' }}>
                {lang === 'fr'
                  ? 'Du code au déploiement.'
                  : 'From design to deploy.'}
              </h2>
            </div>

            {/* Radial Starburst Stage (GPU 60fps Orbit on BOTH Desktop & Mobile) */}
            <div className="ed-tk-stage">
              {/* Thin Black Starburst Rays with Black Tip Dots */}
              {Array.from({ length: 14 }).map((_, i) => {
                const deg = (i * 360) / 14;
                return (
                  <div
                    key={`ray-${i}`}
                    aria-hidden="true"
                    className="ed-tk-ray"
                    style={{ transform: `rotate(${deg}deg)` }}
                  >
                    <span className="ed-tk-ray-dot" />
                  </div>
                );
              })}

              {/* GPU Rotating Orbit Ring */}
              <motion.div
                style={{
                  position: 'absolute',
                  inset: 0,
                  rotate: orbitRotate,
                  willChange: 'transform',
                }}
              >
                {TOOLKIT_ITEMS.map((item, idx) => {
                  const baseDeg = (idx * 360) / TOOLKIT_ITEMS.length;
                  const rad = (baseDeg * Math.PI) / 180;
                  const isHighlighted = idx === shownIndex;

                  return (
                    <motion.button
                      key={item.name}
                      type="button"
                      onMouseEnter={() => setHoveredIdx(idx)}
                      onMouseLeave={() => setHoveredIdx(null)}
                      onClick={() => setHoveredIdx(idx)}
                      aria-label={item.name}
                      className={`ed-tk-node ${idx % 2 === 0 ? 'ed-tk-node-inner' : 'ed-tk-node-outer'}`}
                      style={{
                        ['--cos' as string]: Math.cos(rad),
                        ['--sin' as string]: Math.sin(rad),
                        x: '-50%',
                        y: '-50%',
                        rotate: counterRotate,
                        scale: isHighlighted ? 1.22 : 1,
                        background: '#ffffff',
                        borderColor: isHighlighted ? item.color : 'var(--border-strong)',
                        borderWidth: isHighlighted ? '2px' : '1px',
                        boxShadow: isHighlighted
                          ? `0 14px 32px ${item.color}33`
                          : 'var(--shadow-sm)',
                        zIndex: isHighlighted ? 15 : 4,
                      }}
                    >
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={item.logo}
                        alt={item.name}
                        className="ed-tk-logo-img"
                        loading="eager"
                      />
                    </motion.button>
                  );
                })}
              </motion.div>

              {/* Center Focal Text */}
              <div style={{ position: 'relative', zIndex: 6, textAlign: 'center', pointerEvents: 'none' }}>
                <div className="ed-heading ed-tk-center-num">
                  {TOOLKIT_ITEMS.length}
                  <span className="ed-tk-desktop-word">
                    {lang === 'fr' ? ' outils.' : ' tools.'}
                  </span>
                </div>
                <div className="ed-tk-center-sub">
                  {lang === 'fr' ? 'Full-stack.' : 'Zero handoffs.'}
                </div>
              </div>
            </div>

            {/* Bottom Dark Active Tool Card (video 00:12-00:14) */}
            <div style={{ display: 'flex', justifyContent: 'center' }}>
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeTool.name}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.2 }}
                  style={{
                    width: '100%',
                    maxWidth: 420,
                    background: '#111111',
                    color: '#ffffff',
                    borderRadius: '18px',
                    padding: '0.85rem 1.1rem',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '0.85rem',
                    boxShadow: '0 16px 36px rgba(0,0,0,0.18)',
                  }}
                >
                  <div
                    style={{
                      width: 40,
                      height: 40,
                      borderRadius: '11px',
                      background: '#ffffff',
                      padding: 7,
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      flexShrink: 0,
                    }}
                  >
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={activeTool.logo}
                      alt={activeTool.name}
                      style={{ width: '100%', height: '100%', objectFit: 'contain' }}
                    />
                  </div>
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                      <span style={{ fontWeight: 700, fontSize: '0.88rem' }}>{activeTool.name}</span>
                      <span style={{ fontSize: '0.72rem', opacity: 0.7 }}>{activeTool.level}%</span>
                    </div>
                    <div style={{ fontSize: '0.72rem', color: 'rgba(255,255,255,0.65)', marginTop: 2 }}>
                      {activeTool.category[lang]}
                    </div>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </div>
      </div>

      {/* Languages & Interests Compact Bar */}
      <div
        className="ed-container"
        style={{
          paddingTop: '2.5rem',
          paddingBottom: '4rem',
          borderTop: '1px solid var(--border)',
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))',
          gap: '2rem',
        }}
      >
        <div>
          <span className="ed-section-eyebrow">
            {lang === 'fr' ? 'Langues' : 'Languages'}
          </span>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem', marginTop: '0.4rem' }}>
            {LANGUAGES_DATA.map((l) => (
              <div key={l.code}>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.84rem', marginBottom: '0.3rem' }}>
                  <span style={{ fontWeight: 600, color: 'var(--ink)' }}>{l.name}</span>
                  <span style={{ color: 'var(--muted)' }}>{l.level[lang]}</span>
                </div>
                <div style={{ height: 4, borderRadius: 9999, background: '#ececec', overflow: 'hidden' }}>
                  <div style={{ width: `${l.pct}%`, height: '100%', background: 'var(--ink)' }} />
                </div>
              </div>
            ))}
          </div>
        </div>

        <div>
          <span className="ed-section-eyebrow">
            {lang === 'fr' ? 'Centres d’intérêt' : 'Interests'}
          </span>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem', marginTop: '0.5rem' }}>
            {HOBBIES_DATA.map((h) => (
              <span
                key={h.fr}
                style={{
                  padding: '7px 14px',
                  borderRadius: '9999px',
                  background: 'var(--bg-subtle)',
                  border: '1px solid var(--border)',
                  fontSize: '0.8rem',
                  fontWeight: 500,
                  color: 'var(--ink-soft)',
                }}
              >
                {h[lang]}
              </span>
            ))}
          </div>
        </div>
      </div>

      <style>{`
        .ed-tk-header {
          text-align: center;
        }
        .ed-tk-stage {
          position: relative;
          width: 100%;
          max-width: 680px;
          height: clamp(310px, 56vh, 490px);
          margin: 0 auto;
          display: flex;
          align-items: center;
          justify-content: center;
          --r-inner: 155px;
          --r-outer: 225px;
          --ray-start: 84px;
          --ray-len: 44px;
        }
        .ed-tk-ray {
          position: absolute;
          left: 50%;
          top: 50%;
          width: 0;
          height: 0;
          pointer-events: none;
        }
        .ed-tk-ray::before {
          content: '';
          position: absolute;
          left: var(--ray-start);
          top: -0.5px;
          width: var(--ray-len);
          height: 1px;
          background: rgba(14, 14, 14, 0.22);
        }
        .ed-tk-ray-dot {
          position: absolute;
          left: calc(var(--ray-start) + var(--ray-len));
          top: -2.5px;
          width: 5px;
          height: 5px;
          border-radius: 50%;
          background: var(--ink);
        }
        .ed-tk-node {
          position: absolute;
          left: calc(50% + var(--cos) * var(--r-outer));
          top: calc(50% + var(--sin) * var(--r-outer));
          width: 54px;
          height: 54px;
          padding: 10px;
          border-radius: 15px;
          border: 1px solid var(--border-strong);
          display: flex;
          align-items: center;
          justify-content: center;
          transition: border-color 0.2s ease, box-shadow 0.2s ease;
        }
        .ed-tk-logo-img {
          width: 100%;
          height: 100%;
          object-fit: contain;
          display: block;
          pointer-events: none;
        }
        .ed-tk-node-inner {
          left: calc(50% + var(--cos) * var(--r-inner));
          top: calc(50% + var(--sin) * var(--r-inner));
        }
        .ed-tk-center-num {
          font-size: clamp(1.65rem, 2.6vw, 2.2rem);
        }
        .ed-tk-center-sub {
          font-size: 0.95rem;
          font-weight: 600;
          color: var(--muted-light);
          margin-top: 2px;
        }
        @media (max-width: 720px) {
          .ed-tk-header {
            text-align: left;
          }
          .ed-tk-stage {
            height: 300px;
            --r-inner: 92px;
            --r-outer: 132px;
            --ray-start: 46px;
            --ray-len: 26px;
          }
          .ed-tk-node {
            width: 40px;
            height: 40px;
            padding: 7px;
            border-radius: 11px;
          }
          .ed-tk-desktop-word {
            display: none;
          }
          .ed-tk-center-num {
            font-size: 2.35rem;
            line-height: 0.95;
          }
          .ed-tk-center-sub {
            font-size: 0.72rem;
          }
        }
      `}</style>
    </section>
  );
}
