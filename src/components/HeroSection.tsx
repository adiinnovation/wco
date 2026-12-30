import React from 'react';
import { ASSETS } from '../data/siteData';
import { BrandImage } from './BrandImage';
import { CoffeeBeansStage, HeroPowderStream } from './ParticleLayers';

export const HeroSection: React.FC = () => {
  return (
    <section
      id="top"
      className="relative min-h-screen flex flex-col justify-between bg-dark-surface text-dark-on-surface overflow-hidden pt-24 md:pt-28 pb-20 md:pb-24"
    >
      {/* Right-aligned Roasted Coffee Beans Background */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <BrandImage
          src={ASSETS.heroBeans}
          alt="Roasted specialty coffee beans in a dark stoneware bowl"
          className="hero-beans-motion w-full h-full object-cover object-right opacity-85"
          fallbackVariant="dark"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-dark-surface via-dark-surface/90 to-dark-surface/25" />
        <div className="absolute inset-0 bg-gradient-to-t from-dark-surface via-transparent to-dark-surface/60" />
      </div>

      {/* Animated Floating & Tumbling Coffee Beans Layer */}
      <CoffeeBeansStage />

      {/* Hero Centered Editorial Copy */}
      <div className="relative z-20 flex-1 flex flex-col items-center justify-center max-w-4xl mx-auto px-6 py-16 md:py-24 text-center gap-6">
        <HeroPowderStream />

        <h1 className="hero-enter font-display text-display-lg-mobile md:text-display-lg text-dark-on-surface text-balance tracking-tight">
          Start your Day with
          <br />
          a Perfect <span className="text-accent">Coffee</span>
        </h1>

        <p className="hero-enter-delay font-body text-body-md md:text-body-lg text-dark-on-surface-variant max-w-md text-pretty">
          “Connecting Coffee to the World — hand-selected specialty harvests roasted and traded for unforgettable mornings.”
        </p>
      </div>

      {/* Sweeping Curved Bottom Transition into White Section */}
      <div className="absolute bottom-0 left-0 right-0 w-full overflow-hidden leading-none pointer-events-none z-20">
        <svg
          viewBox="0 0 1440 110"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          preserveAspectRatio="none"
          className="w-full h-16 md:h-28 block"
        >
          <path d="M0 0C360 96 960 112 1440 36V110H0V0Z" fill="#FFFFFF" />
        </svg>
      </div>
    </section>
  );
};
