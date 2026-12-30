'use client';

import { use, useState } from 'react';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowLeft, ArrowRight, CheckCircle2, ExternalLink, Globe, Maximize2, X } from 'lucide-react';
import { useLanguage } from '@/lib/LanguageContext';
import { projects } from '@/lib/data';
import { PROFILE } from '@/lib/editorialData';
import AcamVieSimulator from '@/components/editorial/AcamVieSimulator';

interface PageProps {
  params: Promise<{ slug: string }>;
}

export default function ProjectDetailsPage({ params }: PageProps) {
  const resolvedParams = use(params);
  const { lang, toggleLang } = useLanguage();
  const [activeImage, setActiveImage] = useState<string | null>(null);

  const projectIndex = projects.findIndex(
    (p) => p.slug === resolvedParams.slug || p.id.toString() === resolvedParams.slug
  );

  if (projectIndex === -1) {
    notFound();
  }

  const project = projects[projectIndex];
  const prevProject = projectIndex > 0 ? projects[projectIndex - 1] : null;
  const nextProject = projectIndex < projects.length - 1 ? projects[projectIndex + 1] : null;

  return (
    <main className="proj-detail-main">
      {/* Top Minimal Nav */}
      <header className="proj-detail-nav">
        <div
          className="ed-container"
          style={{
            height: '100%',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: '1rem',
          }}
        >
          <Link
            href="/#work"
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '0.45rem',
              fontSize: '0.84rem',
              fontWeight: 600,
              color: 'var(--ink)',
            }}
          >
            <ArrowLeft size={16} />
            <span>{lang === 'fr' ? 'Retour aux projets' : 'Back to work'}</span>
          </Link>

          <span style={{ fontSize: '0.74rem', fontWeight: 600, color: 'var(--muted-light)' }}>
            0{projectIndex + 1} / 0{projects.length}
          </span>

          <button type="button" onClick={toggleLang} className="ed-lang-btn">
            {lang === 'fr' ? 'EN' : 'FR'}
          </button>
        </div>
      </header>

      {/* Hero Header */}
      <section style={{ padding: 'clamp(3rem, 7vw, 5.5rem) 0 clamp(2rem, 4vw, 3.5rem)' }}>
        <div className="ed-container" style={{ maxWidth: 1020 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', flexWrap: 'wrap', marginBottom: '1rem' }}>
            <span
              style={{
                padding: '4px 12px',
                borderRadius: '9999px',
                background: 'var(--bg-subtle)',
                border: '1px solid var(--border)',
                fontSize: '0.72rem',
                fontWeight: 600,
                color: 'var(--ink-soft)',
              }}
            >
              {project.year}
            </span>
            <span
              style={{
                padding: '4px 12px',
                borderRadius: '9999px',
                background: 'var(--bg-subtle)',
                border: '1px solid var(--border)',
                fontSize: '0.72rem',
                fontWeight: 600,
                color: 'var(--muted)',
                textTransform: 'uppercase',
              }}
            >
              {project.category}
            </span>
          </div>

          <h1
            className="ed-heading"
            style={{ fontSize: 'clamp(2.4rem, 6vw, 4.5rem)', marginBottom: '1rem' }}
          >
            {project.title}
          </h1>

          {project.tagline && (
            <p style={{ fontSize: 'clamp(1.05rem, 1.8vw, 1.3rem)', color: 'var(--muted)', maxWidth: 720, lineHeight: 1.5 }}>
              {project.tagline[lang]}
            </p>
          )}

          {/* Actions */}
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.75rem', marginTop: '2rem' }}>
            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="ed-pill-btn ed-pill-btn-dark"
              >
                <Globe size={15} />
                <span>
                  {project.slug === 'acam-vie'
                    ? lang === 'fr' ? 'ACAM Vie Cameroun' : 'ACAM Vie Cameroon'
                    : lang === 'fr' ? 'Visiter le site en ligne' : 'Visit live site'}
                </span>
                <ExternalLink size={14} />
              </a>
            )}
            {project.secondaryLiveUrl && (
              <a
                href={project.secondaryLiveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="ed-pill-btn ed-pill-btn-light"
              >
                <Globe size={15} />
                <span>{project.secondaryLiveLabel?.[lang] || 'Portal'}</span>
                <ExternalLink size={14} />
              </a>
            )}
            <a
              href={PROFILE.github}
              target="_blank"
              rel="noopener noreferrer"
              className="ed-pill-btn ed-pill-btn-light"
            >
              <span>GitHub</span>
              <ExternalLink size={14} />
            </a>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <section style={{ paddingBottom: 'clamp(4rem, 8vw, 7rem)' }}>
        <div className="ed-container" style={{ maxWidth: 1020 }}>
          {/* Overview */}
          <div
            style={{
              padding: 'clamp(1.5rem, 3vw, 2.25rem)',
              borderRadius: '24px',
              background: 'var(--bg-subtle)',
              border: '1px solid var(--border)',
              marginBottom: '2.5rem',
            }}
          >
            <span className="ed-section-eyebrow">
              {lang === 'fr' ? 'Présentation & Architecture' : 'Overview & Architecture'}
            </span>
            <p style={{ fontSize: '1rem', color: 'var(--ink-soft)', lineHeight: 1.7 }}>
              {project.longDescription[lang]}
            </p>

            {/* Metrics */}
            {project.metrics && project.metrics.length > 0 && (
              <div
                style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(auto-fit, minmax(160px, 1fr))',
                  gap: '1rem',
                  marginTop: '1.75rem',
                  paddingTop: '1.5rem',
                  borderTop: '1px solid var(--border)',
                }}
              >
                {project.metrics.map((m, idx) => (
                  <div key={idx}>
                    <div className="ed-heading" style={{ fontSize: '1.45rem' }}>
                      {m.value}
                    </div>
                    <div style={{ fontSize: '0.76rem', color: 'var(--muted)', marginTop: '0.2rem' }}>
                      {m.label[lang]}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Interactive Embedded Product Simulator for ACAM Vie */}
          {project.slug === 'acam-vie' && <AcamVieSimulator />}

          {/* Gallery */}
          {project.images.length > 0 && (
            <div style={{ marginBottom: '3rem' }}>
              <span className="ed-section-eyebrow">
                {lang === 'fr' ? 'Captures d’écran' : 'Screenshots'}
              </span>
              <div className="proj-detail-gallery" style={{ marginTop: '0.5rem' }}>
                {project.images.map((src, idx) => (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => setActiveImage(src)}
                    style={{
                      position: 'relative',
                      width: '100%',
                      aspectRatio: '16 / 10',
                      borderRadius: '18px',
                      overflow: 'hidden',
                      background: '#f2f2f2',
                      border: '1px solid var(--border-strong)',
                      boxShadow: 'var(--shadow-sm)',
                    }}
                  >
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={src}
                      alt={`${project.title} ${idx + 1}`}
                      style={{ width: '100%', height: '100%', objectFit: 'cover', objectPosition: 'top center' }}
                    />
                    <span
                      style={{
                        position: 'absolute',
                        bottom: 10,
                        right: 10,
                        width: 32,
                        height: 32,
                        borderRadius: '9999px',
                        background: 'rgba(14,14,14,0.75)',
                        color: '#fff',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                      }}
                    >
                      <Maximize2 size={14} />
                    </span>
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Tech Stack */}
          <div style={{ marginBottom: '3.5rem' }}>
            <span className="ed-section-eyebrow">
              {lang === 'fr' ? 'Technologies utilisées' : 'Tech Stack'}
            </span>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.6rem', marginTop: '0.5rem' }}>
              {project.tech.map((t) => (
                <span
                  key={t}
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '0.4rem',
                    padding: '9px 15px',
                    borderRadius: '9999px',
                    background: '#ffffff',
                    border: '1px solid var(--border-strong)',
                    fontSize: '0.84rem',
                    fontWeight: 600,
                    color: 'var(--ink)',
                  }}
                >
                  <CheckCircle2 size={14} color="#10b981" />
                  {t}
                </span>
              ))}
            </div>
          </div>

          {/* Prev / Next Navigation */}
          <nav
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              flexWrap: 'wrap',
              gap: '1rem',
              paddingTop: '2rem',
              borderTop: '1px solid var(--border)',
            }}
          >
            {prevProject ? (
              <Link
                href={`/projects/${prevProject.slug}`}
                className="ed-pill-btn ed-pill-btn-light"
              >
                <ArrowLeft size={15} />
                <span>{prevProject.title}</span>
              </Link>
            ) : (
              <span />
            )}

            {nextProject ? (
              <Link
                href={`/projects/${nextProject.slug}`}
                className="ed-pill-btn ed-pill-btn-dark"
              >
                <span>{nextProject.title}</span>
                <ArrowRight size={15} />
              </Link>
            ) : (
              <Link href="/#work" className="ed-pill-btn ed-pill-btn-dark">
                <span>{lang === 'fr' ? 'Tous les projets' : 'All projects'}</span>
              </Link>
            )}
          </nav>
        </div>
      </section>

      {/* Lightbox */}
      {activeImage && (
        <div
          onClick={() => setActiveImage(null)}
          style={{
            position: 'fixed',
            inset: 0,
            zIndex: 100,
            background: 'rgba(10,10,10,0.86)',
            backdropFilter: 'blur(10px)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            padding: '1.5rem',
          }}
        >
          <button
            type="button"
            onClick={() => setActiveImage(null)}
            aria-label="Close"
            style={{
              position: 'fixed',
              top: 20,
              right: 20,
              width: 40,
              height: 40,
              borderRadius: '9999px',
              background: '#ffffff',
              color: 'var(--ink)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            <X size={20} />
          </button>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={activeImage}
            alt="Zoomed screenshot"
            onClick={(e) => e.stopPropagation()}
            style={{
              maxWidth: '94vw',
              maxHeight: '88vh',
              borderRadius: '14px',
              objectFit: 'contain',
              boxShadow: '0 24px 70px rgba(0,0,0,0.5)',
            }}
          />
        </div>
      )}
    </main>
  );
}
