'use client';

import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { motion, useScroll, useSpring, useTransform } from 'framer-motion';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { useLanguage } from '@/lib/LanguageContext';
import { Project, projects } from '@/lib/data';

function ProjectCardItem({
  project,
  idx,
  isActive,
  lang,
  registerRef,
}: {
  project: Project;
  idx: number;
  isActive: boolean;
  lang: 'fr' | 'en';
  registerRef: (el: HTMLDivElement | null) => void;
}) {
  const localRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: localRef,
    offset: ['start end', 'end start'],
  });

  const smoothCard = useSpring(scrollYProgress, {
    stiffness: 240,
    damping: 32,
    mass: 0.2,
    restDelta: 0.0005,
  });

  const imgY = useTransform(smoothCard, [0, 1], ['-4%', '5%']);
  const cardScale = useTransform(smoothCard, [0, 0.4, 0.85, 1], [0.96, 1, 1, 0.97]);
  const coverImg = project.images[0];
  const primaryMetric = project.metrics?.[0];

  return (
    <div
      ref={(el) => {
        localRef.current = el;
        registerRef(el);
      }}
      className="ed-work-card-slot"
      style={{ ['--card-idx' as string]: idx }}
    >
      <motion.div
        style={{ scale: cardScale }}
        initial={{ opacity: 0, y: 36 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.15 }}
        transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
      >
        <Link
          href={`/projects/${project.slug}`}
          style={{
            display: 'block',
            borderRadius: '24px',
            overflow: 'hidden',
            background: '#111111',
            border: isActive
              ? '1.5px solid rgba(14,14,14,0.28)'
              : '1px solid rgba(14,14,14,0.08)',
            boxShadow: isActive ? 'var(--shadow-lg)' : 'var(--shadow-sm)',
            transition: 'transform 0.35s var(--ease), box-shadow 0.35s var(--ease)',
            position: 'relative',
          }}
          className="ed-project-card"
        >
          {/* Top Floating Meta Pill */}
          <div
            style={{
              position: 'absolute',
              top: '1rem',
              left: '1rem',
              right: '1rem',
              zIndex: 3,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              gap: '0.75rem',
              pointerEvents: 'none',
            }}
          >
            <div
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.5rem',
                padding: '6px 12px',
                borderRadius: '9999px',
                background: 'rgba(14,14,14,0.72)',
                backdropFilter: 'blur(12px)',
                WebkitBackdropFilter: 'blur(12px)',
                color: '#ffffff',
                fontSize: '0.74rem',
                fontWeight: 600,
                border: '1px solid rgba(255,255,255,0.14)',
              }}
            >
              <span style={{ opacity: 0.6 }}>0{idx + 1}</span>
              <span>{project.year}</span>
            </div>

            {primaryMetric && (
              <div
                style={{
                  padding: '6px 12px',
                  borderRadius: '9999px',
                  background: 'rgba(255,255,255,0.92)',
                  color: 'var(--ink)',
                  fontSize: '0.72rem',
                  fontWeight: 700,
                  letterSpacing: '-0.01em',
                  boxShadow: '0 4px 14px rgba(0,0,0,0.16)',
                }}
              >
                {primaryMetric.value}
              </div>
            )}
          </div>

          {/* Image Showcase with Scroll Parallax */}
          <div
            style={{
              position: 'relative',
              width: '100%',
              aspectRatio: '16 / 10',
              background: '#181818',
              overflow: 'hidden',
            }}
          >
            <motion.img
              src={coverImg}
              alt={project.title}
              loading={idx === 0 ? 'eager' : 'lazy'}
              style={{
                width: '100%',
                height: '112%',
                objectFit: 'cover',
                objectPosition: 'top center',
                y: imgY,
                transition: 'transform 0.55s var(--ease)',
              }}
              className="ed-project-card-img"
            />
            <div
              style={{
                position: 'absolute',
                inset: 0,
                background:
                  'linear-gradient(to top, rgba(10,10,10,0.88) 0%, rgba(10,10,10,0.14) 45%, transparent 100%)',
              }}
            />
          </div>

          {/* Bottom Info Overlay */}
          <div
            style={{
              position: 'absolute',
              left: 0,
              right: 0,
              bottom: 0,
              zIndex: 3,
              padding: 'clamp(1.1rem, 2.5vw, 1.65rem)',
              display: 'flex',
              alignItems: 'flex-end',
              justifyContent: 'space-between',
              gap: '1rem',
              color: '#ffffff',
            }}
          >
            <div>
              <h3
                style={{
                  fontFamily: 'var(--font-display)',
                  fontSize: 'clamp(1.25rem, 2vw, 1.6rem)',
                  fontWeight: 700,
                  letterSpacing: '-0.03em',
                  lineHeight: 1.15,
                }}
              >
                {project.title}
              </h3>
              <p
                style={{
                  marginTop: '0.35rem',
                  fontSize: '0.84rem',
                  color: 'rgba(255,255,255,0.78)',
                  maxWidth: 440,
                  lineHeight: 1.45,
                }}
              >
                {project.description[lang]}
              </p>
            </div>

            <div
              style={{
                width: 40,
                height: 40,
                borderRadius: '9999px',
                background: '#ffffff',
                color: 'var(--ink)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                flexShrink: 0,
                boxShadow: '0 6px 18px rgba(0,0,0,0.2)',
                transition: 'transform 0.3s var(--ease)',
              }}
              className="ed-project-card-arrow"
            >
              <ArrowUpRight size={18} />
            </div>
          </div>
        </Link>
      </motion.div>
    </div>
  );
}

export default function EditorialSelectedWork() {
  const { lang } = useLanguage();
  const [activeSlug, setActiveSlug] = useState(projects[0].slug);
  const cardRefs = useRef<Record<string, HTMLDivElement | null>>({});

  useEffect(() => {
    const observers: IntersectionObserver[] = [];

    projects.forEach((project) => {
      const el = cardRefs.current[project.slug];
      if (!el) return;

      const obs = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) {
            setActiveSlug(project.slug);
          }
        },
        {
          rootMargin: '-32% 0px -45% 0px',
          threshold: 0.1,
        }
      );

      obs.observe(el);
      observers.push(obs);
    });

    return () => observers.forEach((o) => o.disconnect());
  }, []);

  const scrollToProject = (slug: string) => {
    setActiveSlug(slug);
    cardRefs.current[slug]?.scrollIntoView({ behavior: 'smooth', block: 'center' });
  };

  return (
    <section
      id="work"
      style={{
        background: 'var(--bg)',
        padding: 'clamp(4.5rem, 9vw, 8rem) 0',
        borderTop: '1px solid var(--border)',
      }}
    >
      <div className="ed-container">
        <div className="ed-work-grid">
          {/* Left Column: Vertical Stack of Large Rounded Showcase Cards */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: 'clamp(2rem, 4vw, 3.25rem)' }}>
            {projects.map((project, idx) => (
              <ProjectCardItem
                key={project.slug}
                project={project}
                idx={idx}
                isActive={activeSlug === project.slug}
                lang={lang}
                registerRef={(el) => {
                  cardRefs.current[project.slug] = el;
                }}
              />
            ))}
          </div>

          {/* Right Column: Sticky Index Heading & Smooth Sliding Active Pill */}
          <div className="ed-work-sticky">
            <span className="ed-section-eyebrow">
              {lang === 'fr' ? 'Portfolio · 2025' : 'Showcase · 2025'}
            </span>
            <h2
              className="ed-heading"
              style={{
                fontSize: 'clamp(2.2rem, 4vw, 3.4rem)',
                marginBottom: '0.9rem',
              }}
            >
              {lang === 'fr' ? 'Projets sélectionnés' : 'Selected work'}
            </h2>
            <p
              style={{
                fontSize: '0.92rem',
                color: 'var(--muted)',
                lineHeight: 1.6,
                maxWidth: 360,
                marginBottom: '2.25rem',
              }}
            >
              {lang === 'fr'
                ? 'Des applications web full-stack, plateformes B2B et expériences temps réel conçues et déployées de bout en bout.'
                : 'Full-stack web apps, B2B platforms and real-time experiences designed and shipped end to end.'}
            </p>

            {/* Interactive List with layoutId Sliding Black Pill (Desktop only — mobile uses direct card stack like video 00:04-00:07) */}
            <div className="ed-work-desktop-list" style={{ display: 'flex', flexDirection: 'column', gap: '0.25rem' }}>
              {projects.map((project, idx) => {
                const isActive = activeSlug === project.slug;
                return (
                  <button
                    key={project.slug}
                    type="button"
                    onClick={() => scrollToProject(project.slug)}
                    style={{
                      position: 'relative',
                      width: '100%',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      gap: '1rem',
                      padding: isActive ? '14px 18px' : '12px 14px',
                      borderRadius: '9999px',
                      color: isActive ? '#ffffff' : 'var(--muted)',
                      borderBottom: isActive ? '1px solid transparent' : '1px solid var(--border)',
                      transition: 'color 0.25s ease, padding 0.25s ease',
                      textAlign: 'left',
                    }}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="activeWorkPill"
                        transition={{ type: 'spring', stiffness: 360, damping: 32 }}
                        style={{
                          position: 'absolute',
                          inset: 0,
                          borderRadius: '9999px',
                          background: 'var(--ink)',
                          boxShadow: '0 8px 24px rgba(0,0,0,0.16)',
                          zIndex: 0,
                        }}
                      />
                    )}
                    <div
                      style={{
                        position: 'relative',
                        zIndex: 1,
                        display: 'flex',
                        alignItems: 'center',
                        gap: '0.75rem',
                        minWidth: 0,
                      }}
                    >
                      <span
                        style={{
                          fontSize: '0.7rem',
                          fontWeight: 600,
                          opacity: isActive ? 0.65 : 0.45,
                          fontVariantNumeric: 'tabular-nums',
                        }}
                      >
                        0{idx + 1}
                      </span>
                      <span
                        style={{
                          fontSize: isActive ? '0.95rem' : '0.88rem',
                          fontWeight: isActive ? 600 : 500,
                          letterSpacing: '-0.015em',
                          whiteSpace: 'nowrap',
                          overflow: 'hidden',
                          textOverflow: 'ellipsis',
                        }}
                      >
                        {project.title}
                      </span>
                    </div>

                    <div
                      style={{
                        position: 'relative',
                        zIndex: 1,
                        display: 'flex',
                        alignItems: 'center',
                        gap: '0.5rem',
                        flexShrink: 0,
                      }}
                    >
                      {isActive ? (
                        <ArrowRight size={15} />
                      ) : (
                        <span style={{ fontSize: '0.72rem', opacity: 0.55 }}>
                          {project.roomTheme.subLabel.split('·')[0].trim()}
                        </span>
                      )}
                    </div>
                  </button>
                );
              })}
            </div>

            {/* Active project quick tags */}
            {(() => {
              const current = projects.find((p) => p.slug === activeSlug) || projects[0];
              return (
                <div className="ed-work-desktop-list" style={{ marginTop: '1.75rem', paddingTop: '1.25rem', borderTop: '1px solid var(--border)' }}>
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.4rem', marginBottom: '1rem' }}>
                    {current.tech.map((t) => (
                      <span
                        key={t}
                        style={{
                          padding: '4px 10px',
                          borderRadius: '9999px',
                          fontSize: '0.72rem',
                          fontWeight: 500,
                          background: 'var(--bg-subtle)',
                          color: 'var(--ink-soft)',
                          border: '1px solid var(--border)',
                        }}
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                  <Link
                    href={`/projects/${current.slug}`}
                    className="ed-pill-btn ed-pill-btn-light"
                    style={{ height: 38, padding: '0 16px', fontSize: '0.8rem' }}
                  >
                    <span>{lang === 'fr' ? 'Voir l’étude de cas' : 'View case study'}</span>
                    <ArrowUpRight size={14} />
                  </Link>
                </div>
              );
            })()}
          </div>
        </div>
      </div>

      <style>{`
        .ed-project-card:hover .ed-project-card-img {
          transform: scale(1.045);
        }
        .ed-project-card:hover .ed-project-card-arrow {
          transform: translate(2px, -2px) scale(1.08);
        }
        @media (max-width: 960px) {
          .ed-work-desktop-list {
            display: none !important;
          }
          .ed-work-card-slot {
            position: sticky;
            top: calc(var(--nav-h) + 12px + var(--card-idx, 0) * 14px);
            z-index: calc(2 + var(--card-idx, 0));
          }
        }
      `}</style>
    </section>
  );
}
