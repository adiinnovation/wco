import React from 'react';
import { ASSETS } from '../data/siteData';
import { BrandImage } from './BrandImage';
import { AboutPowderStage } from './ParticleLayers';

export const AboutSection: React.FC = () => {
  return (
    <section
      id="about"
      className="scroll-mt-24 relative overflow-hidden bg-light-surface-container-lowest pt-20 pb-20 md:pt-28 md:pb-24"
    >
      <AboutPowderStage />

      <div className="relative z-10 max-w-6xl mx-auto px-6 md:px-10 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        <div className="lg:col-span-7 flex flex-col gap-6">
          <div className="flex items-center gap-4">
            <BrandImage
              src={ASSETS.logoDark}
              alt="Wayan Bean Global FZ. LLC transparent emblem"
              className="h-16 w-auto object-contain transition-transform duration-300 hover:scale-105"
              fallbackVariant="emblem"
            />
            <span className="font-body text-label-sm uppercase text-light-primary tracking-widest">
              Our Philosophy &amp; Heritage
            </span>
          </div>

          <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-light-on-surface text-balance">
            From Highland Coffee Estates to Global Coffee Tables
          </h2>

          <p className="font-body text-body-md md:text-body-lg text-light-on-surface-variant text-pretty max-w-prose">
            <strong className="font-bold text-light-on-surface">
              Wayan Bean Global FZ. LLC
            </strong>{' '}
            bridges premier shade-grown coffee estates with specialty roasters, cafés, and hospitality partners across the globe. Every harvest is hand-picked at peak ripeness, sun-dried on raised beds, and graded for consistency.
          </p>

          <p className="font-body text-body-md text-light-on-surface-variant text-pretty max-w-prose">
            Whether you are sourcing single-origin green lots by container or freshly roasted espresso blends for your counter, our trade desk ensures transparent origin traceability and reliable international fulfillment.
          </p>
        </div>

        <div className="lg:col-span-5">
          <div className="group rounded-xl overflow-hidden border border-light-outline-variant bg-light-surface-container shadow-sm hover:shadow-xl transition-shadow duration-300">
            <BrandImage
              src={ASSETS.aboutCraft}
              alt="Artisan coffee cupping table with ceramic bowls, roasted beans, and brass cupping spoon"
              className="w-full h-80 md:h-96 object-cover transition-transform duration-500 ease-out group-hover:scale-105"
              fallbackLabel="Artisan Coffee Cupping"
            />
          </div>
        </div>
      </div>
    </section>
  );
};
