import React from 'react';
import { ASSETS, CONTACT_INFO, NAV_LINKS } from '../data/siteData';
import { BrandImage } from './BrandImage';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-dark-surface text-dark-on-surface py-12 border-t border-dark-outline-variant">
      <div className="max-w-6xl mx-auto px-6 md:px-10 flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="flex items-center gap-4">
          <BrandImage
            src={ASSETS.logoLight}
            alt={CONTACT_INFO.company}
            className="h-14 w-auto object-contain"
            fallbackVariant="dark"
            fallbackLabel="Wayan Bean"
          />
        </div>

        <nav
          aria-label="Footer navigation"
          className="flex flex-wrap items-center justify-center gap-6"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="font-label text-label-lg uppercase text-dark-on-surface-variant hover:text-accent transition-colors duration-150 whitespace-nowrap"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <p className="font-body text-body-sm text-dark-on-surface-variant text-center md:text-right">
          © 2026 {CONTACT_INFO.company}. Connecting Coffee to the World.
        </p>
      </div>
    </footer>
  );
};
