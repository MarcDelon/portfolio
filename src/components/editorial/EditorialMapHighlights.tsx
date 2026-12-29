'use client';

import { memo, useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import {
  MotionValue,
  motion,
  useMotionValueEvent,
  useScroll,
  useSpring,
  useTransform,
} from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { useLanguage } from '@/lib/LanguageContext';
import { MAP_MILESTONES, MapMilestone } from '@/lib/editorialData';

/* Dotted World Map Matrix */
const DOTTED_CONTINENTS: [number, number][] = (() => {
  const dots: [number, number][] = [];
  const regions = [
    { x0: 8, x1: 28, y0: 16, y1: 42 },
    { x0: 15, x1: 24, y0: 42, y1: 52 },
    { x0: 23, x1: 35, y0: 54, y1: 82 },
    { x0: 44, x1: 58, y0: 16, y1: 35 },
    { x0: 43, x1: 60, y0: 38, y1: 76 },
    { x0: 58, x1: 89, y0: 15, y1: 52 },
    { x0: 74, x1: 86, y0: 54, y1: 64 },
    { x0: 78, x1: 91, y0: 66, y1: 82 },
  ];

  for (const r of regions) {
    for (let x = r.x0; x <= r.x1; x += 2.4) {
      for (let y = r.y0; y <= r.y1; y += 3.0) {
        const n = Math.sin(x * 0.45 + y * 0.3) * Math.cos(x * 0.22 - y * 0.38);
        if (n > -0.45) {
          dots.push([x, y]);
        }
      }
    }
  }
  return dots;
})();

/* Offsets in px from center (50%, 50%) so 100% of animation stays on GPU transform (x, y, scale, rotate)! */
const PIN_OFFSETS_DESKTOP = [
  { x: -310, y: 78, rot: -6 },
  { x: -155, y: 42, rot: 4 },
  { x: 0, y: 76, rot: -3 },
  { x: 155, y: 42, rot: 5 },
  { x: 310, y: 78, rot: -5 },
];

const PIN_OFFSETS_MOBILE = [
  { x: -116, y: 66, rot: -6 },
  { x: -58, y: 38, rot: 4 },
  { x: 0, y: 68, rot: -3 },
  { x: 58, y: 38, rot: 5 },
  { x: 116, y: 66, rot: -5 },
];

const DottedWorldSvg = memo(function DottedWorldSvg() {
  return (
    <svg
      viewBox="0 0 100 92"
      preserveAspectRatio="xMidYMid meet"
      aria-hidden="true"
      style={{ width: '100%', height: '100%', display: 'block', pointerEvents: 'none' }}
    >
      {DOTTED_CONTINENTS.map(([x, y], i) => (
        <circle key={i} cx={x} cy={y} r="0.52" fill="#cccccc" />
      ))}
    </svg>
  );
});

function PolaroidPinCard({
  item,
  idx,
  count,
  smoothProgress,
  isMobile,
  lang,
  onSelect,
}: {
  item: MapMilestone;
  idx: number;
  count: number;
  smoothProgress: MotionValue<number>;
  isMobile: boolean;
  lang: 'fr' | 'en';
  onSelect: () => void;
}) {
  const step = 1 / (count + 0.55);
  const t0 = idx * step;
  const tShow = t0 + step * 0.16;
  const tHoldEnd = t0 + step * 0.64;
  const tPin = t0 + step * 0.94;

  const target = isMobile ? PIN_OFFSETS_MOBILE[idx] : PIN_OFFSETS_DESKTOP[idx];
  const pinnedScale = isMobile ? 0.34 : 0.48;
  const spotlightRot = idx % 2 === 0 ? -1.5 : 1.5;

  // 100% GPU-composited MotionValues (ZERO React re-renders per frame -> true 120fps!)
  const opacity = useTransform(smoothProgress, [t0, tShow, tPin], [0, 1, 1]);
  const scale = useTransform(
    smoothProgress,
    [t0, tShow, tHoldEnd, tPin],
    [0.45, 1, 1, pinnedScale]
  );
  const tx = useTransform(
    smoothProgress,
    [t0, tShow, tHoldEnd, tPin],
    [0, 0, 0, target.x]
  );
  const ty = useTransform(
    smoothProgress,
    [t0, tShow, tHoldEnd, tPin],
    [32, -8, -8, target.y]
  );
  const rotate = useTransform(
    smoothProgress,
    [t0, tShow, tHoldEnd, tPin],
    [-6, spotlightRot, spotlightRot, target.rot]
  );
  const zIndex = useTransform(smoothProgress, (v) => {
    if (v >= t0 && v < tPin) return 30;
    return 10 + idx;
  });

  return (
    <motion.div
      onClick={onSelect}
      className="ed-map-polaroid"
      style={{
        position: 'absolute',
        left: '50%',
        top: '50%',
        marginLeft: isMobile ? -115 : -130,
        marginTop: isMobile ? -105 : -118,
        x: tx,
        y: ty,
        scale,
        rotate,
        opacity,
        zIndex,
        willChange: 'transform, opacity',
        backfaceVisibility: 'hidden',
      }}
    >
      <span
        aria-hidden="true"
        style={{
          position: 'absolute',
          top: -6,
          left: '50%',
          transform: 'translateX(-50%)',
          width: 11,
          height: 11,
          borderRadius: '50%',
          background: '#2563eb',
          border: '2px solid #ffffff',
          boxShadow: '0 2px 6px rgba(0,0,0,0.22)',
        }}
      />

      <div
        style={{
          width: '100%',
          aspectRatio: '16 / 10',
          borderRadius: '11px',
          overflow: 'hidden',
          background: '#f2f2f2',
          marginBottom: '0.6rem',
        }}
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={item.image}
          alt={item.label}
          style={{ width: '100%', height: '100%', objectFit: 'cover', objectPosition: 'top center' }}
        />
      </div>

      <p style={{ fontSize: '0.76rem', color: 'var(--ink-soft)', lineHeight: 1.4, fontWeight: 500 }}>
        {item.quote[lang]}
      </p>

      <div
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          marginTop: '0.55rem',
          paddingTop: '0.5rem',
          borderTop: '1px solid var(--border)',
        }}
      >
        <div style={{ minWidth: 0 }}>
          <div style={{ fontSize: '0.76rem', fontWeight: 700, color: 'var(--ink)' }}>
            {item.label}
          </div>
          <div style={{ fontSize: '0.64rem', color: 'var(--muted-light)' }}>
            {item.subtitle[lang]}
          </div>
        </div>
        {item.slug && (
          <Link
            href={`/projects/${item.slug}`}
            onClick={(e) => e.stopPropagation()}
            style={{
              width: 26,
              height: 26,
              borderRadius: '9999px',
              background: 'var(--ink)',
              color: '#ffffff',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              flexShrink: 0,
            }}
            aria-label={item.label}
          >
            <ArrowUpRight size={13} />
          </Link>
        )}
      </div>
    </motion.div>
  );
}

export default function EditorialMapHighlights() {
  const { lang } = useLanguage();
  const containerRef = useRef<HTMLElement>(null);
  const [activeStep, setActiveStep] = useState(0);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const check = () => setIsMobile(window.innerWidth <= 680);
    check();
    window.addEventListener('resize', check);
    return () => window.removeEventListener('resize', check);
  }, []);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end end'],
  });

  // 120Hz silky spring over scroll progress
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 210,
    damping: 30,
    mass: 0.25,
    restDelta: 0.0005,
  });

  const count = MAP_MILESTONES.length;

  // Discrete step update only (max 5 renders across entire section)
  useMotionValueEvent(scrollYProgress, 'change', (v) => {
    const step = Math.min(count - 1, Math.max(0, Math.floor(v * (count + 0.35))));
    setActiveStep((prev) => (prev !== step ? step : prev));
  });

  const jumpToMilestone = (idx: number) => {
    const el = containerRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const docTop = window.scrollY + rect.top;
    const scrollable = el.offsetHeight - window.innerHeight;
    if (scrollable > 0) {
      const targetProgress = (idx + 0.42) / (count + 0.55);
      window.scrollTo({ top: docTop + targetProgress * scrollable, behavior: 'smooth' });
    }
  };

  return (
    <section
      id="map"
      ref={containerRef}
      style={{
        position: 'relative',
        height: '380vh',
        background: 'var(--bg-subtle)',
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
          padding: 'calc(var(--nav-h) + 0.5rem) 0 1.25rem',
        }}
      >
        <div className="ed-container">
          {/* Header */}
          <div style={{ textAlign: 'center', maxWidth: 640, margin: '0 auto 1rem' }}>
            <span className="ed-section-eyebrow">
              {lang === 'fr' ? 'Impact & Réalisations' : 'Built & Deployed'}
            </span>
            <h2 className="ed-heading" style={{ fontSize: 'clamp(1.85rem, 3.8vw, 3.1rem)' }}>
              {lang === 'fr' ? (
                <>
                  De Douala
                  <br />
                  <span style={{ color: 'var(--muted-light)' }}>au web mondial.</span>
                </>
              ) : (
                <>
                  From Douala
                  <br />
                  <span style={{ color: 'var(--muted-light)' }}>to the world.</span>
                </>
              )}
            </h2>
          </div>

          {/* 120fps GPU-Composited Dotted Map Stage */}
          <div className="ed-map-story-stage">
            <DottedWorldSvg />

            {MAP_MILESTONES.map((item, idx) => (
              <PolaroidPinCard
                key={item.id}
                item={item}
                idx={idx}
                count={count}
                smoothProgress={smoothProgress}
                isMobile={isMobile}
                lang={lang}
                onSelect={() => jumpToMilestone(idx)}
              />
            ))}
          </div>

          {/* Step Pills */}
          <div style={{ display: 'flex', justifyContent: 'center', flexWrap: 'wrap', gap: '0.4rem', marginTop: '0.75rem' }}>
            {MAP_MILESTONES.map((item, idx) => {
              const isCurrent = idx === activeStep;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => jumpToMilestone(idx)}
                  style={{
                    padding: '6px 12px',
                    borderRadius: '9999px',
                    fontSize: '0.72rem',
                    fontWeight: 600,
                    background: isCurrent ? 'var(--ink)' : '#ffffff',
                    color: isCurrent ? '#ffffff' : 'var(--muted)',
                    border: isCurrent ? '1px solid var(--ink)' : '1px solid var(--border-strong)',
                    transition: 'background 0.2s ease, color 0.2s ease',
                  }}
                >
                  {item.label}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      <style>{`
        .ed-map-story-stage {
          position: relative;
          width: 100%;
          max-width: 980px;
          height: clamp(310px, 52vh, 470px);
          margin: 0 auto;
          contain: layout style;
        }
        .ed-map-polaroid {
          width: 260px;
          background: #ffffff;
          border-radius: 18px;
          padding: 9px 9px 12px;
          border: 1px solid var(--border-strong);
          box-shadow: 0 22px 54px rgba(0, 0, 0, 0.16);
          cursor: pointer;
        }
        @media (max-width: 680px) {
          .ed-map-story-stage {
            height: 310px;
          }
          .ed-map-polaroid {
            width: 230px;
          }
        }
      `}</style>
    </section>
  );
}
