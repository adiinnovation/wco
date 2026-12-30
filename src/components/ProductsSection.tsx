import React, { useState } from 'react';
import {
  ASSETS,
  PRODUCT_FILTERS,
  PRODUCTS,
  type ProductCategory,
} from '../data/siteData';
import { BrandImage } from './BrandImage';
import { PacketPowderStage } from './ParticleLayers';

interface ProductsSectionProps {
  onSelectProduct: (productName: string) => void;
}

const CoffeePouchBadge: React.FC = () => (
  <div
    className="packet-badge-pulse absolute bottom-2.5 right-3 z-20 pointer-events-none drop-shadow-md"
    aria-hidden="true"
  >
    <svg
      width="48"
      height="54"
      viewBox="0 0 48 54"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        d="M9 12L13 6H35L39 12L37 49C36.9 50.7 35.5 52 33.8 52H14.2C12.5 52 11.1 50.7 11 49L9 12Z"
        fill="#241F1B"
        stroke="#C68B59"
        strokeWidth="1.5"
      />
      <ellipse
        cx="24"
        cy="12"
        rx="14"
        ry="3.5"
        fill="#17120F"
        stroke="#FAB983"
        strokeOpacity="0.6"
        strokeWidth="1.2"
      />
      <ellipse cx="24" cy="12.5" rx="9" ry="2" fill="#845326" />
      <rect
        x="15"
        y="24"
        width="18"
        height="14"
        rx="2"
        fill="#C68B59"
        fillOpacity="0.22"
        stroke="#C68B59"
        strokeOpacity="0.55"
        strokeWidth="1"
      />
      <circle cx="24" cy="31" r="2.5" fill="#FAB983" />
    </svg>
  </div>
);

export const ProductsSection: React.FC<ProductsSectionProps> = ({
  onSelectProduct,
}) => {
  const [activeFilter, setActiveFilter] = useState<ProductCategory>('all');

  const visibleProducts =
    activeFilter === 'all'
      ? PRODUCTS
      : PRODUCTS.filter((p) => p.category === activeFilter);

  return (
    <section
      id="products"
      className="scroll-mt-24 bg-light-surface py-20 md:py-24 border-t border-light-outline-variant"
    >
      <div className="max-w-6xl mx-auto px-6 md:px-10 flex flex-col gap-12">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="flex flex-col gap-3">
            <div className="flex items-center gap-3">
              <BrandImage
                src={ASSETS.logoDark}
                alt="Wayan Bean"
                className="h-10 w-auto object-contain transition-transform duration-300 hover:scale-105"
                fallbackVariant="emblem"
              />
              <span className="font-body text-label-sm uppercase text-light-primary">
                Curated Harvests, Roasts &amp; Brew Bar
              </span>
            </div>
            <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-light-on-surface">
              Products
            </h2>
          </div>

          <p className="font-body text-body-md text-light-on-surface-variant max-w-md text-pretty">
            Explore our curated single-origin roasts, espresso blends, and export green coffee lots.
          </p>
        </div>

        {/* Interactive Product Filter Bar */}
        <div
          role="group"
          aria-label="Filter products by category"
          className="flex flex-wrap items-center gap-3"
        >
          {PRODUCT_FILTERS.map((filter) => {
            const isActive = activeFilter === filter.id;
            return (
              <button
                key={filter.id}
                type="button"
                aria-pressed={isActive}
                onClick={() => setActiveFilter(filter.id)}
                className={`px-5 py-2 rounded-full border font-label text-label-sm uppercase whitespace-nowrap shrink-0 transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary cursor-pointer ${
                  isActive
                    ? 'border-light-primary bg-light-primary text-light-on-primary'
                    : 'border-light-outline-variant bg-light-surface-container-lowest text-light-on-surface hover:border-light-primary hover:text-light-primary'
                }`}
              >
                {filter.label}
              </button>
            );
          })}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-stretch">
          {visibleProducts.map((product, index) => (
            <article
              key={`${activeFilter}-${product.id}`}
              onClick={() => onSelectProduct(product.name)}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  onSelectProduct(product.name);
                }
              }}
              aria-label={`Inquire about ${product.name}`}
              className="group h-full bg-light-surface-container-lowest border border-light-outline-variant rounded-lg overflow-hidden flex flex-col transition-all duration-300 ease-out hover:-translate-y-1.5 hover:shadow-lg cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary"
            >
              <div className="relative w-full h-56 bg-light-surface-container overflow-hidden">
                <BrandImage
                  src={product.image}
                  alt={product.imageAlt}
                  className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                  fallbackLabel={product.name}
                  loading="lazy"
                />
                <PacketPowderStage seedOffset={index + 1} />
                <CoffeePouchBadge />
              </div>

              <div className="p-6 flex flex-col gap-3 flex-1">
                <header className="flex flex-col gap-1">
                  <span className="font-body text-label-sm text-light-primary uppercase">
                    {product.kicker}
                  </span>
                  <h3 className="font-title text-title-lg text-light-on-surface">
                    {product.name}
                  </h3>
                </header>

                <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
                  {product.description}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};
