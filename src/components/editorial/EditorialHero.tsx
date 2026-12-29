'use client';

import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useScroll, useSpring, useTransform } from 'framer-motion';
import { ArrowDownRight, Code2, Layers } from 'lucide-react';
import { useLanguage } from '@/lib/LanguageContext';
import { PROFILE } from '@/lib/editorialData';

const WORDS = ['DEVELOPER', 'PORTFOLIO'];

function LetterRollWord({ word }: { word: string }) {
  return (
    <div
      aria-label={word}
      style={{
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        width: '100%',
        lineHeight: 0.86,
        fontFamily: 'var(--font-display)',
        fontWeight: 800,
        letterSpacing: '-0.055em',
        color: 'var(--ink)',
        fontSize: 'clamp(3.15rem, 16.2vw, 17.2rem)',
        textTransform: 'uppercase',
      }}
    >
      {word.split('').map((char, i) => (
        <span
          key={i}
          style={{
            display: 'inline-block',
            overflow: 'hidden',
            height: '0.96em',
            lineHeight: '0.96em',
            position: 'relative',
          }}
        >
          <AnimatePresence mode="popLayout" initial={false}>
            <motion.span
              key={`${word}-${i}`}
              initial={{ y: '108%', opacity: 0.15 }}
              animate={{ y: '0%', opacity: 1 }}
              exit={{ y: '-108%', opacity: 0.1 }}
              transition={{
                duration: 0.65,
                delay: i * 0.032,
                ease: [0.22, 1, 0.36, 1],
              }}
              style={{ display: 'inline-block' }}
            >
              {char}
            </motion.span>
          </AnimatePresence>
        </span>
      ))}
    </div>
  );
}

export default function EditorialHero() {
  const { lang } = useLanguage();
  const [wordIndex, setWordIndex] = useState(0);
  const sectionRef = useRef<HTMLElement>(null);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  });

  // 120Hz silky spring scroll parallax
  const smoothScroll = useSpring(scrollYProgress, {
    stiffness: 240,
    damping: 32,
    mass: 0.2,
    restDelta: 0.0005,
  });

  // Like video 00:02 -> 00:03: letters fade & drift upward cleanly on scroll while portrait holds
  const wordY = useTransform(smoothScroll, [0, 0.7], [0, -70]);
  const wordOpacity = useTransform(smoothScroll, [0, 0.48], [1, 0]);
  const portraitScale = useTransform(smoothScroll, [0, 1], [1, 1.05]);
  const metaOpacity = useTransform(smoothScroll, [0, 0.45], [1, 0]);

  useEffect(() => {
    const id = setInterval(() => {
      setWordIndex((prev) => (prev + 1) % WORDS.length);
    }, 3000);
    return () => clearInterval(id);
  }, []);

  const activeWord = WORDS[wordIndex];
  const stats = [
    { value: '8+', label: lang === 'fr' ? 'Projets' : 'Projects' },
    { value: '3+', label: lang === 'fr' ? 'Entreprises' : 'Companies' },
    { value: '13', label: lang === 'fr' ? 'Écoles' : 'Schools' },
  ];

  return (
    <section id="top" ref={sectionRef} className="ed-hero">
      <div className="ed-hero-stage">
        {/* Giant Background Letter-Roll Word */}
        <motion.div
          className="ed-hero-word-wrap"
          style={{ y: wordY, opacity: wordOpacity }}
        >
          <LetterRollWord word={activeWord} />
        </motion.div>

        {/* Subtle Left/Right Pointer Callouts (matches video 00:00-00:02) */}
        <motion.div
          className="ed-hero-callouts"
          style={{ opacity: metaOpacity }}
          aria-hidden="true"
        >
          <span className="ed-hero-callout-left">
            <span className="ed-callout-dot" />
            {lang === 'fr' ? 'À propos' : 'About me'}
          </span>
          <span className="ed-hero-callout-right">
            <span className="ed-callout-dot" />
            {lang === 'fr' ? 'Produits web' : 'Building products'}
          </span>
        </motion.div>

        {/* Left Tagline & Right Vertical Stats */}
        <motion.div className="ed-hero-meta-grid" style={{ opacity: metaOpacity }}>
          <motion.div
            className="ed-hero-left"
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
          >
            <p className="ed-hero-tagline">
              {lang === 'fr' ? (
                <>
                  Je conçois en React.
                  <br />
                  <span style={{ color: 'var(--muted-light)' }}>Je livre en Next.js.</span>
                </>
              ) : (
                <>
                  I build in React.
                  <br />
                  <span style={{ color: 'var(--muted-light)' }}>I ship in Next.js.</span>
                </>
              )}
            </p>
            <p className="ed-hero-submeta">
              <span className="ed-live-dot" aria-hidden="true" />
              <span>
                {lang === 'fr'
                  ? 'Karbura SA · B3 IA & Big Data · Douala'
                  : 'Karbura SA · B3 AI & Big Data · Douala'}
              </span>
            </p>
          </motion.div>

          <div aria-hidden="true" />

          <motion.div
            className="ed-hero-right"
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.22, ease: [0.22, 1, 0.36, 1] }}
          >
            {stats.map((stat) => (
              <div key={stat.label} className="ed-hero-stat">
                <span className="ed-hero-stat-val">{stat.value}</span>
                <span className="ed-hero-stat-lbl">{stat.label}</span>
              </div>
            ))}
          </motion.div>
        </motion.div>

        {/* Center Cutout Monochrome Portrait */}
        <motion.div
          className="ed-hero-portrait-wrap"
          style={{ scale: portraitScale }}
          initial={{ opacity: 0, y: 30, scale: 0.97 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.85, delay: 0.05, ease: [0.22, 1, 0.36, 1] }}
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={PROFILE.portrait}
            alt={PROFILE.fullName}
            className="ed-hero-portrait"
            loading="eager"
          />
        </motion.div>

        {/* Bottom Floating Pill Dock (centered via Framer Motion x: '-50%') */}
        <motion.div
          className="ed-hero-pill-dock"
          style={{ x: '-50%' }}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.35, ease: [0.22, 1, 0.36, 1] }}
        >
          <button
            type="button"
            className="ed-dock-item"
            style={{ position: 'relative', color: wordIndex === 0 ? '#ffffff' : 'var(--muted)' }}
            onClick={() => {
              setWordIndex(0);
              document.getElementById('experience')?.scrollIntoView({ behavior: 'smooth' });
            }}
          >
            {wordIndex === 0 && (
              <motion.span
                layoutId="heroDockPill"
                transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                style={{
                  position: 'absolute',
                  inset: 0,
                  borderRadius: 9999,
                  background: 'var(--ink)',
                  zIndex: -1,
                }}
              />
            )}
            <Code2 size={14} />
            <span>{lang === 'fr' ? 'Développeur' : 'Developer'}</span>
          </button>

          <button
            type="button"
            className="ed-dock-item"
            style={{ position: 'relative', color: wordIndex === 1 ? '#ffffff' : 'var(--muted)' }}
            onClick={() => {
              setWordIndex(1);
              document.getElementById('work')?.scrollIntoView({ behavior: 'smooth' });
            }}
          >
            {wordIndex === 1 && (
              <motion.span
                layoutId="heroDockPill"
                transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                style={{
                  position: 'absolute',
                  inset: 0,
                  borderRadius: 9999,
                  background: 'var(--ink)',
                  zIndex: -1,
                }}
              />
            )}
            <Layers size={14} />
            <span>Portfolio</span>
            <ArrowDownRight size={13} />
          </button>
        </motion.div>
      </div>

      <style>{`
        .ed-hero-callouts {
          position: absolute;
          top: 56%;
          left: 50%;
          transform: translateX(-50%);
          width: min(86vw, 760px);
          display: flex;
          justify-content: space-between;
          align-items: center;
          z-index: 4;
          pointer-events: none;
        }
        .ed-hero-callout-left,
        .ed-hero-callout-right {
          display: inline-flex;
          align-items: center;
          gap: 6px;
          font-size: 0.72rem;
          font-weight: 500;
          color: var(--muted);
        }
        .ed-callout-dot {
          width: 6px;
          height: 6px;
          border-radius: 50%;
          background: var(--ink);
        }
        .ed-hero-tagline {
          font-family: var(--font-display);
          font-size: clamp(1.2rem, 1.8vw, 1.55rem);
          font-weight: 600;
          letter-spacing: -0.03em;
          line-height: 1.22;
          color: var(--ink);
        }
        .ed-hero-submeta {
          margin-top: 0.65rem;
          font-size: 0.78rem;
          color: var(--muted);
          display: flex;
          align-items: center;
          gap: 0.45rem;
          flex-wrap: wrap;
        }
        @media (max-width: 900px) {
          .ed-hero-callouts {
            display: none;
          }
          .ed-hero-tagline {
            text-align: center;
            font-size: 1.45rem;
          }
          .ed-hero-submeta {
            justify-content: center;
            font-size: 0.74rem;
          }
        }
      `}</style>
    </section>
  );
}
