'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUp, Check, Copy, Download, Mail, Send, X } from 'lucide-react';
import { useLanguage } from '@/lib/LanguageContext';
import { projects } from '@/lib/data';
import { PROFILE } from '@/lib/editorialData';

type FormState = 'idle' | 'sending' | 'success' | 'error';

export default function EditorialFooterCTA() {
  const { lang } = useLanguage();
  const [modalOpen, setModalOpen] = useState(false);
  const [copied, setCopied] = useState(false);
  const [doualaTime, setDoualaTime] = useState('');
  const [formState, setFormState] = useState<FormState>('idle');
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' });

  useEffect(() => {
    const tick = () => {
      try {
        const formatted = new Intl.DateTimeFormat(lang === 'fr' ? 'fr-FR' : 'en-GB', {
          timeZone: PROFILE.timezone,
          hour: '2-digit',
          minute: '2-digit',
        }).format(new Date());
        setDoualaTime(formatted);
      } catch {
        setDoualaTime('');
      }
    };
    tick();
    const id = setInterval(tick, 30000);
    return () => clearInterval(id);
  }, [lang]);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Fallback ignored
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setFormState('sending');
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      });
      const data = await res.json();
      if (res.ok && data.success) {
        setFormState('success');
        setForm({ name: '', email: '', subject: '', message: '' });
        setTimeout(() => {
          setFormState('idle');
          setModalOpen(false);
        }, 2200);
      } else {
        setFormState('error');
      }
    } catch {
      setFormState('error');
    }
  };

  return (
    <footer
      id="contact"
      style={{
        background: 'var(--bg)',
        borderTop: '1px solid var(--border)',
        overflow: 'hidden',
      }}
    >
      {/* Top Centered CTA Block (white on desktop, sleek dark on mobile matching video 00:22) */}
      <div
        className="ed-container ed-cta-block"
        style={{
          paddingTop: 'clamp(4.5rem, 10vw, 8.5rem)',
          paddingBottom: 'clamp(3.5rem, 7vw, 6.5rem)',
          textAlign: 'center',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
        }}
      >
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.5 }}
          style={{
            width: 58,
            height: 58,
            borderRadius: '50%',
            overflow: 'hidden',
            border: '1px solid var(--border-strong)',
            background: '#f2f2f2',
            marginBottom: '1.5rem',
            boxShadow: 'var(--shadow-sm)',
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
              filter: 'grayscale(100%) contrast(1.06)',
            }}
          />
        </motion.div>

        <motion.h2
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="ed-heading"
          style={{
            fontSize: 'clamp(2.2rem, 5.2vw, 4.4rem)',
            maxWidth: 780,
          }}
        >
          {lang === 'fr' ? (
            <>
              Un projet en tête ?
              <br />
              <span style={{ color: 'var(--muted-light)' }}>Concrétisons-le.</span>
            </>
          ) : (
            <>
              Have something to build?
              <br />
              <span style={{ color: 'var(--muted-light)' }}>Let’s make it real.</span>
            </>
          )}
        </motion.h2>

        <div
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            justifyContent: 'center',
            gap: '0.75rem',
            marginTop: '2.25rem',
          }}
        >
          <button
            type="button"
            onClick={() => setModalOpen(true)}
            className="ed-pill-btn ed-pill-btn-dark"
          >
            <Mail size={15} />
            <span>{lang === 'fr' ? 'Me contacter' : 'Email me'}</span>
          </button>

          <a
            href={PROFILE.cvUrl}
            download
            className="ed-pill-btn ed-pill-btn-light"
          >
            <Download size={15} />
            <span>{lang === 'fr' ? 'Télécharger le CV' : 'Download CV'}</span>
          </a>
        </div>

        <p
          style={{
            marginTop: '1.35rem',
            fontSize: '0.78rem',
            color: 'var(--muted-light)',
            display: 'inline-flex',
            alignItems: 'center',
            gap: '0.45rem',
            flexWrap: 'wrap',
            justifyContent: 'center',
          }}
        >
          <span className="ed-live-dot" aria-hidden="true" />
          <span>
            {lang === 'fr'
              ? 'Disponible pour stages, freelance & collaborations · Douala, Cameroun'
              : 'Available for internships, freelance & collaborations · Douala, Cameroon'}
          </span>
        </p>
      </div>

      {/* Solid Jet-Black Footer Block (matches video 00:22-00:23 Desktop + Mobile) */}
      <div
        style={{
          background: '#0A0A0A',
          color: '#FFFFFF',
          borderTopLeftRadius: '28px',
          borderTopRightRadius: '28px',
          overflow: 'hidden',
        }}
      >
        <div
          className="ed-container"
          style={{
            paddingTop: 'clamp(3rem, 6vw, 4.5rem)',
            paddingBottom: '2.25rem',
            display: 'grid',
            gridTemplateColumns: '1.6fr 1fr 1fr 1fr',
            gap: '2.25rem',
          }}
          id="ed-footer-grid"
        >
          {/* Left Email & Live Time */}
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', flexWrap: 'wrap' }}>
              <a
                href={`mailto:${PROFILE.email}`}
                style={{
                  fontFamily: 'var(--font-display)',
                  fontSize: 'clamp(1.1rem, 1.8vw, 1.45rem)',
                  fontWeight: 700,
                  letterSpacing: '-0.03em',
                  color: '#FFFFFF',
                }}
              >
                {PROFILE.email}
              </a>
              <button
                type="button"
                onClick={handleCopyEmail}
                aria-label={lang === 'fr' ? 'Copier l’email' : 'Copy email'}
                style={{
                  width: 30,
                  height: 30,
                  borderRadius: '9999px',
                  border: '1px solid rgba(255,255,255,0.2)',
                  display: 'inline-flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  color: copied ? 'var(--accent-green)' : 'rgba(255,255,255,0.65)',
                }}
              >
                {copied ? <Check size={13} /> : <Copy size={13} />}
              </button>
            </div>
            <p style={{ marginTop: '0.6rem', fontSize: '0.8rem', color: 'rgba(255,255,255,0.6)' }}>
              {PROFILE.location[lang]}
              {doualaTime ? ` · ${doualaTime} WAT` : ''}
            </p>
            <p style={{ marginTop: '0.25rem', fontSize: '0.8rem', color: 'rgba(255,255,255,0.42)' }}>
              <a href={PROFILE.phoneHref} style={{ color: 'inherit' }}>
                {PROFILE.phone}
              </a>
            </p>
          </div>

          {/* Column 1: Projects */}
          <div>
            <p style={{ fontSize: '0.72rem', fontWeight: 600, color: 'rgba(255,255,255,0.42)', marginBottom: '0.75rem' }}>
              {lang === 'fr' ? 'Projets' : 'Selected work'}
            </p>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.45rem' }}>
              {projects.map((p) => (
                <Link
                  key={p.slug}
                  href={`/projects/${p.slug}`}
                  style={{ fontSize: '0.82rem', fontWeight: 500, color: 'rgba(255,255,255,0.78)' }}
                >
                  {p.title}
                </Link>
              ))}
            </div>
          </div>

          {/* Column 2: Social */}
          <div>
            <p style={{ fontSize: '0.72rem', fontWeight: 600, color: 'rgba(255,255,255,0.42)', marginBottom: '0.75rem' }}>
              {lang === 'fr' ? 'Réseaux' : 'Elsewhere'}
            </p>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.45rem' }}>
              <a href={PROFILE.linkedin} target="_blank" rel="noopener noreferrer" style={{ fontSize: '0.82rem', fontWeight: 500, color: 'rgba(255,255,255,0.78)' }}>
                LinkedIn
              </a>
              <a href={PROFILE.github} target="_blank" rel="noopener noreferrer" style={{ fontSize: '0.82rem', fontWeight: 500, color: 'rgba(255,255,255,0.78)' }}>
                GitHub
              </a>
              <a href={PROFILE.whatsappHref} target="_blank" rel="noopener noreferrer" style={{ fontSize: '0.82rem', fontWeight: 500, color: 'rgba(255,255,255,0.78)' }}>
                WhatsApp
              </a>
              <button
                type="button"
                onClick={() => setModalOpen(true)}
                style={{ fontSize: '0.82rem', fontWeight: 500, color: 'rgba(255,255,255,0.78)', textAlign: 'left' }}
              >
                {lang === 'fr' ? 'Envoyer un message' : 'Send a message'}
              </button>
            </div>
          </div>

          {/* Column 3: Info */}
          <div>
            <p style={{ fontSize: '0.72rem', fontWeight: 600, color: 'rgba(255,255,255,0.42)', marginBottom: '0.75rem' }}>
              {lang === 'fr' ? 'Plus' : 'More'}
            </p>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.45rem' }}>
              <a href={PROFILE.cvUrl} download style={{ fontSize: '0.82rem', fontWeight: 500, color: 'rgba(255,255,255,0.78)' }}>
                CV (PDF)
              </a>
              <a href="#experience" style={{ fontSize: '0.82rem', fontWeight: 500, color: 'rgba(255,255,255,0.78)' }}>
                {lang === 'fr' ? 'Expérience' : 'Experience'}
              </a>
              <a href="#toolkit" style={{ fontSize: '0.82rem', fontWeight: 500, color: 'rgba(255,255,255,0.78)' }}>
                {lang === 'fr' ? 'Compétences' : 'Toolkit'}
              </a>
              <button
                type="button"
                onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
                style={{
                  fontSize: '0.82rem',
                  fontWeight: 500,
                  color: 'rgba(255,255,255,0.78)',
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '0.3rem',
                  textAlign: 'left',
                }}
              >
                <span>{lang === 'fr' ? 'Haut de page' : 'Back to top'}</span>
                <ArrowUp size={13} />
              </button>
            </div>
          </div>
        </div>

        {/* Monumental Edge-to-Edge White Wordmark */}
        <div
          className="ed-footer-wordmark"
          style={{ color: '#FFFFFF', paddingBottom: '0.35rem' }}
          aria-hidden="true"
        >
          {PROFILE.wordmark.split('').map((char, idx) => (
            <span
              key={idx}
              style={{
                display: 'inline-block',
                overflow: 'hidden',
                verticalAlign: 'bottom',
              }}
            >
              <motion.span
                initial={{ y: '100%', opacity: 0.2 }}
                whileInView={{ y: '0%', opacity: 1 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: 0.7,
                  delay: idx * 0.04,
                  ease: [0.22, 1, 0.36, 1],
                }}
                style={{ display: 'inline-block' }}
              >
                {char === ' ' ? '\u00A0' : char}
              </motion.span>
            </span>
          ))}
        </div>

        {/* Tiny Legal Row */}
        <div
          className="ed-container"
          style={{
            paddingTop: '1rem',
            paddingBottom: '1.25rem',
            display: 'flex',
            justifyContent: 'space-between',
            flexWrap: 'wrap',
            gap: '0.5rem',
            fontSize: '0.7rem',
            color: 'rgba(255,255,255,0.38)',
            borderTop: '1px solid rgba(255,255,255,0.08)',
          }}
        >
          <span>© {new Date().getFullYear()} {PROFILE.fullName}</span>
          <span>{lang === 'fr' ? 'Conçu avec Next.js & TypeScript' : 'Built with Next.js & TypeScript'}</span>
        </div>
      </div>

      {/* Contact Modal */}
      <AnimatePresence>
        {modalOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setModalOpen(false)}
            style={{
              position: 'fixed',
              inset: 0,
              zIndex: 100,
              background: 'rgba(10,10,10,0.52)',
              backdropFilter: 'blur(8px)',
              WebkitBackdropFilter: 'blur(8px)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              padding: '1rem',
            }}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.94, y: 18 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 10 }}
              transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
              onClick={(e) => e.stopPropagation()}
              style={{
                width: '100%',
                maxWidth: 520,
                background: '#ffffff',
                borderRadius: '24px',
                padding: 'clamp(1.5rem, 3vw, 2.25rem)',
                boxShadow: '0 32px 80px rgba(0,0,0,0.22)',
                position: 'relative',
              }}
            >
              <button
                type="button"
                onClick={() => setModalOpen(false)}
                aria-label={lang === 'fr' ? 'Fermer' : 'Close'}
                style={{
                  position: 'absolute',
                  top: '1.1rem',
                  right: '1.1rem',
                  width: 34,
                  height: 34,
                  borderRadius: '9999px',
                  border: '1px solid var(--border-strong)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  color: 'var(--ink)',
                }}
              >
                <X size={16} />
              </button>

              <h3 className="ed-heading" style={{ fontSize: '1.65rem', marginBottom: '0.35rem' }}>
                {lang === 'fr' ? 'Parlons de votre projet' : 'Let’s talk about your project'}
              </h3>
              <p style={{ fontSize: '0.84rem', color: 'var(--muted)', marginBottom: '1.5rem' }}>
                {lang === 'fr'
                  ? 'Je réponds rapidement par email ou WhatsApp.'
                  : 'I reply quickly via email or WhatsApp.'}
              </p>

              <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '0.9rem' }}>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.75rem' }} id="modal-name-email">
                  <input
                    type="text"
                    required
                    className="ed-input"
                    placeholder={lang === 'fr' ? 'Nom complet' : 'Full name'}
                    value={form.name}
                    onChange={(e) => setForm((p) => ({ ...p, name: e.target.value }))}
                  />
                  <input
                    type="email"
                    required
                    className="ed-input"
                    placeholder={lang === 'fr' ? 'Email' : 'Email address'}
                    value={form.email}
                    onChange={(e) => setForm((p) => ({ ...p, email: e.target.value }))}
                  />
                </div>
                <input
                  type="text"
                  required
                  className="ed-input"
                  placeholder={lang === 'fr' ? 'Sujet (projet, stage, freelance...)' : 'Subject (project, internship...)'}
                  value={form.subject}
                  onChange={(e) => setForm((p) => ({ ...p, subject: e.target.value }))}
                />
                <textarea
                  required
                  rows={4}
                  className="ed-input"
                  placeholder={lang === 'fr' ? 'Décrivez votre besoin...' : 'Describe your project or request...'}
                  value={form.message}
                  onChange={(e) => setForm((p) => ({ ...p, message: e.target.value }))}
                />

                {formState === 'success' && (
                  <p style={{ fontSize: '0.84rem', color: 'var(--accent-green)', fontWeight: 600 }}>
                    {lang === 'fr'
                      ? 'Message envoyé avec succès ! Je vous répondrai très vite.'
                      : 'Message sent successfully! I will reply very soon.'}
                  </p>
                )}
                {formState === 'error' && (
                  <p style={{ fontSize: '0.84rem', color: '#dc2626', fontWeight: 600 }}>
                    {lang === 'fr'
                      ? 'Une erreur est survenue. Vous pouvez aussi écrire directement à marcnzenang@gmail.com.'
                      : 'Something went wrong. You can email marcnzenang@gmail.com directly.'}
                  </p>
                )}

                <button
                  type="submit"
                  disabled={formState === 'sending'}
                  className="ed-pill-btn ed-pill-btn-dark"
                  style={{ width: '100%', marginTop: '0.35rem', opacity: formState === 'sending' ? 0.75 : 1 }}
                >
                  <Send size={15} />
                  <span>
                    {formState === 'sending'
                      ? lang === 'fr' ? 'Envoi en cours...' : 'Sending...'
                      : lang === 'fr' ? 'Envoyer le message' : 'Send message'}
                  </span>
                </button>
              </form>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <style>{`
        @media (max-width: 860px) {
          #contact {
            background: #0A0A0A !important;
            color: #FFFFFF !important;
          }
          .ed-cta-block .ed-heading {
            color: #FFFFFF !important;
          }
          .ed-cta-block .ed-pill-btn-dark {
            background: #FFFFFF !important;
            color: #0A0A0A !important;
          }
          .ed-cta-block .ed-pill-btn-light {
            background: rgba(255,255,255,0.08) !important;
            color: #FFFFFF !important;
            border-color: rgba(255,255,255,0.22) !important;
          }
          #ed-footer-grid {
            grid-template-columns: 1fr 1fr !important;
            gap: 1.75rem !important;
            border-top: 1px solid rgba(255,255,255,0.08);
          }
          #ed-footer-grid > div:first-child {
            grid-column: 1 / -1;
          }
          #modal-name-email {
            grid-template-columns: 1fr !important;
          }
          .ed-footer-wordmark {
            background: #0A0A0A;
            color: #FFFFFF;
            padding: 1.5rem 0.5rem 1.15rem;
            margin-bottom: 0;
            font-size: clamp(2.8rem, 13.8vw, 5rem);
          }
        }
      `}</style>
    </footer>
  );
}
