'use client';

import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';
import { useLanguage } from '@/lib/LanguageContext';
import { PROFILE } from '@/lib/editorialData';

export default function EditorialNavbar() {
  const { lang, toggleLang } = useLanguage();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const links = [
    { href: '#work', label: lang === 'fr' ? 'Projets' : 'Work' },
    { href: '#experience', label: lang === 'fr' ? 'Expérience' : 'Experience' },
    { href: '#toolkit', label: lang === 'fr' ? 'Stack' : 'Toolkit' },
    { href: '#map', label: lang === 'fr' ? 'Parcours' : 'Highlights' },
    { href: '#contact', label: 'Contact' },
  ];

  const handleNavClick = (href: string) => {
    setMenuOpen(false);
    const id = href.replace('#', '');
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <>
      <header className={`ed-nav ${scrolled ? 'scrolled' : ''}`}>
        <div className="ed-container ed-nav-inner">
          <a
            href="#top"
            className="ed-nav-brand"
            onClick={(e) => {
              e.preventDefault();
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={PROFILE.avatar}
              alt={PROFILE.shortName}
              style={{
                width: 28,
                height: 28,
                borderRadius: '50%',
                objectFit: 'cover',
                objectPosition: '50% 18%',
                filter: 'grayscale(100%) contrast(1.06)',
                background: '#f5f5f5',
                border: '1px solid var(--border-strong)',
              }}
            />
            <span>{PROFILE.shortName}</span>
          </a>

          <nav className="ed-nav-links" aria-label="Main navigation">
            {links.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="ed-nav-link"
                onClick={(e) => {
                  e.preventDefault();
                  handleNavClick(item.href);
                }}
              >
                {item.label}
              </a>
            ))}
          </nav>

          <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
            <button
              type="button"
              onClick={toggleLang}
              className="ed-lang-btn"
              aria-label="Toggle language"
            >
              {lang === 'fr' ? 'EN' : 'FR'}
            </button>

            <button
              type="button"
              className="ed-menu-toggle"
              onClick={() => setMenuOpen((prev) => !prev)}
              aria-label={menuOpen ? 'Close menu' : 'Open menu'}
            >
              {menuOpen ? <X size={18} /> : <Menu size={18} />}
            </button>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
            style={{
              position: 'fixed',
              top: 'var(--nav-h)',
              left: 0,
              right: 0,
              zIndex: 49,
              background: 'rgba(255,255,255,0.97)',
              backdropFilter: 'blur(16px)',
              WebkitBackdropFilter: 'blur(16px)',
              borderBottom: '1px solid var(--border)',
              padding: '1.25rem 1.5rem 1.75rem',
              display: 'flex',
              flexDirection: 'column',
              gap: '0.85rem',
              boxShadow: 'var(--shadow-md)',
            }}
          >
            {links.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={(e) => {
                  e.preventDefault();
                  handleNavClick(item.href);
                }}
                style={{
                  fontSize: '1.1rem',
                  fontWeight: 600,
                  letterSpacing: '-0.02em',
                  color: 'var(--ink)',
                  padding: '0.4rem 0',
                  borderBottom: '1px solid var(--border)',
                }}
              >
                {item.label}
              </a>
            ))}
            <a
              href={PROFILE.cvUrl}
              download
              className="ed-pill-btn ed-pill-btn-dark"
              style={{ marginTop: '0.5rem', width: '100%' }}
            >
              {lang === 'fr' ? 'Télécharger le CV' : 'Download CV'}
            </a>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
