import React, { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';
import { ASSETS, NAV_LINKS } from '../data/siteData';
import { BrandImage } from './BrandImage';

interface HeaderProps {
  activeSection: string;
}

export const Header: React.FC<HeaderProps> = ({ activeSection }) => {
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-dark-surface/90 backdrop-blur-md border-b border-dark-outline-variant/40">
      <div className="max-w-6xl mx-auto px-6 md:px-10 py-3.5 flex items-center justify-between gap-6">
        <a
          href="#top"
          onClick={() => setMobileOpen(false)}
          className="inline-flex items-center shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent rounded-lg"
        >
          <BrandImage
            src={ASSETS.logoLight}
            alt="Wayan Bean Global FZ. LLC — Connecting Coffee to the World"
            className="h-14 md:h-16 w-auto object-contain"
            fallbackVariant="dark"
            fallbackLabel="Wayan Bean"
          />
        </a>

        <nav aria-label="Primary navigation" className="hidden md:flex items-center gap-8">
          {NAV_LINKS.map((link) => {
            const sectionId = link.href.slice(1);
            const isActive = activeSection === sectionId;
            const isAccent = 'accent' in link && link.accent;
            return (
              <a
                key={link.href}
                href={link.href}
                className={`font-label text-label-lg uppercase whitespace-nowrap shrink-0 transition-colors duration-150 relative py-1 ${
                  isAccent
                    ? 'text-accent hover:text-dark-primary'
                    : isActive
                    ? 'text-accent'
                    : 'text-dark-on-surface hover:text-accent'
                }`}
              >
                {link.label}
                {isActive && (
                  <span
                    aria-hidden="true"
                    className="absolute left-0 right-0 -bottom-0.5 h-0.5 bg-accent rounded-full"
                  />
                )}
              </a>
            );
          })}
        </nav>

        <button
          type="button"
          aria-label="Toggle navigation menu"
          aria-expanded={mobileOpen}
          onClick={() => setMobileOpen((prev) => !prev)}
          className="md:hidden inline-flex items-center justify-center w-10 h-10 rounded-full border border-dark-outline-variant text-dark-on-surface hover:bg-dark-surface-container transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
        >
          {mobileOpen ? (
            <X className="w-5 h-5" aria-hidden="true" />
          ) : (
            <Menu className="w-5 h-5" aria-hidden="true" />
          )}
        </button>
      </div>

      {mobileOpen && (
        <div className="md:hidden max-w-6xl mx-auto px-6 pb-4">
          <nav
            aria-label="Mobile navigation"
            className="bg-dark-surface-container border border-dark-outline-variant rounded-lg p-4 flex flex-col gap-3"
          >
            {NAV_LINKS.map((link) => {
              const isAccent = 'accent' in link && link.accent;
              return (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className={`font-label text-label-lg uppercase py-2 ${
                    isAccent ? 'text-accent' : 'text-dark-on-surface'
                  }`}
                >
                  {link.label}
                </a>
              );
            })}
          </nav>
        </div>
      )}
    </header>
  );
};
