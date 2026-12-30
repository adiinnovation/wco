import React, { useState, useEffect } from 'react';
import {
  MapPin,
  Mail,
  Phone,
  MessageCircle,
  Map as MapIcon,
  ExternalLink,
  Store,
  Copy,
  Check,
} from 'lucide-react';
import {
  ASSETS,
  CONTACT_INFO,
  INQUIRY_PRODUCT_OPTIONS,
} from '../data/siteData';
import { BrandImage } from './BrandImage';

interface ContactSectionProps {
  selectedProduct: string;
  onProductChange: (product: string) => void;
}

export const ContactSection: React.FC<ContactSectionProps> = ({
  selectedProduct,
  onProductChange,
}) => {
  const [name, setName] = useState('');
  const [company, setCompany] = useState('');
  const [quantity, setQuantity] = useState('');
  const [message, setMessage] = useState('');
  const [submittedData, setSubmittedData] = useState<{
    waUrl: string;
    preview: string;
  } | null>(null);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!copied) return;
    const timer = window.setTimeout(() => setCopied(false), 2000);
    return () => window.clearTimeout(timer);
  }, [copied]);

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const cleanName = name.trim();
    const cleanCompany = company.trim();
    const cleanQty = quantity.trim();
    const cleanMsg = message.trim();

    const lines = [
      `Hello ${CONTACT_INFO.company},`,
      `Name: ${cleanName}`,
    ];
    if (cleanCompany) lines.push(`Company/Cafe: ${cleanCompany}`);
    lines.push(`Product: ${selectedProduct || 'Coffee Inquiry'}`);
    if (cleanQty) lines.push(`Quantity: ${cleanQty}`);
    if (cleanMsg) lines.push(`Message: ${cleanMsg}`);

    const text = lines.join('\n');
    const waUrl = `https://wa.me/${CONTACT_INFO.whatsappNumber}?text=${encodeURIComponent(text)}`;

    setSubmittedData({ waUrl, preview: text });
    setCopied(false);
  };

  const handleCopy = async () => {
    if (!submittedData) return;
    try {
      await navigator.clipboard.writeText(submittedData.preview);
      setCopied(true);
    } catch {
      // Ignore clipboard permission errors inside restricted sandboxes
    }
  };

  return (
    <section
      id="how-to-find-us"
      className="scroll-mt-24 bg-light-surface-container-lowest py-20 md:py-24 border-t border-light-outline-variant"
    >
      <div className="max-w-6xl mx-auto px-6 md:px-10 grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
        {/* Left Column: Location & Direct Contact */}
        <div className="lg:col-span-5 flex flex-col gap-6">
          <BrandImage
            src={ASSETS.logoDark}
            alt="Wayan Bean Global FZ. LLC"
            className="h-16 w-auto object-contain self-start transition-transform duration-300 hover:scale-105"
            fallbackVariant="emblem"
          />

          <div className="flex flex-col gap-2">
            <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-light-on-surface">
              How to Find Us
            </h2>
            <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
              Reach our trade and wholesale desk directly on WhatsApp for sample requests, pricing sheets, and container schedules.
            </p>
          </div>

          <div className="flex flex-col gap-4 pt-2">
            <div className="flex items-start gap-3 transition-transform duration-200 hover:translate-x-1">
              <MapPin
                className="w-5 h-5 text-light-primary mt-0.5 shrink-0"
                aria-hidden="true"
              />
              <div className="flex flex-col">
                <span className="font-title text-title-md text-light-on-surface">
                  {CONTACT_INFO.company}
                </span>
                <span className="font-body text-body-sm text-light-on-surface-variant">
                  {CONTACT_INFO.location}
                </span>
              </div>
            </div>

            <div className="flex items-start gap-3 transition-transform duration-200 hover:translate-x-1">
              <Mail
                className="w-5 h-5 text-light-primary mt-0.5 shrink-0"
                aria-hidden="true"
              />
              <div className="flex flex-col">
                <span className="font-title text-title-md text-light-on-surface">
                  Email
                </span>
                <a
                  href={`mailto:${CONTACT_INFO.email}`}
                  className="font-body text-body-sm text-light-primary hover:underline"
                >
                  {CONTACT_INFO.email}
                </a>
              </div>
            </div>

            <div className="flex items-start gap-3 transition-transform duration-200 hover:translate-x-1">
              <Phone
                className="w-5 h-5 text-light-primary mt-0.5 shrink-0"
                aria-hidden="true"
              />
              <div className="flex flex-col">
                <span className="font-title text-title-md text-light-on-surface">
                  Mobile (UAE)
                </span>
                <a
                  href={CONTACT_INFO.phoneHref}
                  className="font-body text-body-sm text-light-primary hover:underline tabular-nums"
                >
                  {CONTACT_INFO.phoneDisplay}
                </a>
              </div>
            </div>

            <div className="flex items-start gap-3 transition-transform duration-200 hover:translate-x-1">
              <MessageCircle
                className="w-5 h-5 text-light-primary mt-0.5 shrink-0"
                aria-hidden="true"
              />
              <div className="flex flex-col">
                <span className="font-title text-title-md text-light-on-surface">
                  WhatsApp Trade Desk
                </span>
                <a
                  href={`https://wa.me/${CONTACT_INFO.whatsappNumber}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-body text-body-sm text-light-primary hover:underline tabular-nums"
                >
                  {CONTACT_INFO.whatsappDisplay}
                </a>
              </div>
            </div>
          </div>

          {/* Dubai, UAE Location Map Card */}
          <div className="mt-2 bg-light-surface border border-light-outline-variant rounded-xl overflow-hidden shadow-sm hover:shadow-md transition-shadow duration-300">
            <div className="px-4 py-3 bg-light-surface-container-low border-b border-light-outline-variant flex items-center justify-between gap-3">
              <div className="flex items-center gap-2">
                <MapIcon
                  className="w-4 h-4 text-light-primary shrink-0"
                  aria-hidden="true"
                />
                <span className="font-title text-title-md text-light-on-surface">
                  Dubai, UAE
                </span>
              </div>
              <span className="font-body text-label-sm text-light-on-surface-variant tabular-nums whitespace-nowrap">
                {CONTACT_INFO.coordinates}
              </span>
            </div>

            <div className="relative bg-light-surface-container h-48 overflow-hidden">
              <svg
                viewBox="0 0 800 360"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                className="w-full h-full object-cover"
                aria-label="Map of Dubai, UAE showing Wayan Bean Global FZ. LLC"
              >
                <rect width="800" height="360" fill="#F2E6DF" />
                <path
                  d="M0 140 C140 130, 260 95, 390 105 C460 110, 510 85, 560 65 C630 40, 720 30, 800 18 L800 360 L0 360 Z"
                  fill="#FFF8F5"
                />
                <path
                  d="M510 85 C525 130, 555 160, 540 210 C530 240, 560 270, 610 295"
                  stroke="#E3D8D1"
                  strokeWidth="16"
                  strokeLinecap="round"
                />
                <path
                  d="M40 300 L760 75"
                  stroke="#D6C3B6"
                  strokeWidth="4"
                  strokeDasharray="8 6"
                />
                <path d="M120 340 L780 155" stroke="#E3D8D1" strokeWidth="3" />
                <text
                  x="110"
                  y="76"
                  fill="#51443B"
                  fontFamily="PT Sans, sans-serif"
                  fontSize="14"
                  fontWeight="700"
                  letterSpacing="1.5"
                >
                  ARABIAN GULF
                </text>
                <text
                  x="565"
                  y="150"
                  fill="#847469"
                  fontFamily="PT Sans, sans-serif"
                  fontSize="13"
                >
                  Dubai Creek
                </text>
                <text
                  x="415"
                  y="235"
                  fill="#847469"
                  fontFamily="PT Sans, sans-serif"
                  fontSize="13"
                >
                  Sheikh Zayed Rd (E11)
                </text>
                <circle cx="425" cy="172" r="32" fill="#C68B59" fillOpacity="0.24" />
                <circle
                  cx="425"
                  cy="172"
                  r="13"
                  fill="#845326"
                  stroke="#FFFFFF"
                  strokeWidth="3"
                />
              </svg>

              <div className="absolute bottom-3 left-3 right-3 bg-light-surface-container-lowest/95 backdrop-blur-sm border border-light-outline-variant rounded-lg px-3.5 py-2.5 shadow-sm flex items-center justify-between gap-3">
                <div className="flex flex-col min-w-0">
                  <span className="font-title text-title-md text-light-on-surface truncate">
                    {CONTACT_INFO.company}
                  </span>
                  <span className="font-body text-body-sm text-light-on-surface-variant">
                    Dubai, UAE
                  </span>
                </div>
                <a
                  href={CONTACT_INFO.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-light-primary text-light-on-primary font-label text-label-sm uppercase hover:bg-light-on-primary-container transition-colors duration-200 whitespace-nowrap shrink-0"
                >
                  <span>Open Map</span>
                  <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Right Column: WhatsApp Inquiry Form */}
        <div className="lg:col-span-7 bg-light-surface border border-light-outline-variant rounded-xl p-6 md:p-8 shadow-sm hover:shadow-md transition-shadow duration-300">
          <form onSubmit={handleSubmit} className="flex flex-col gap-5">
            <div className="flex flex-col gap-1">
              <h3 className="font-title text-title-lg text-light-on-surface">
                Send a WhatsApp Inquiry
              </h3>
              <p className="font-body text-body-sm text-light-on-surface-variant">
                Fill in your details below — submitting prepares a pre-filled WhatsApp chat with our trade desk.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <label className="flex flex-col gap-1.5">
                <span className="font-title text-title-md text-light-on-surface">
                  Full Name
                </span>
                <input
                  id="wa-name"
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Your name"
                  className="w-full px-4 py-3 rounded-lg bg-light-surface-container-lowest border border-light-outline-variant text-light-on-surface font-body text-body-md placeholder:text-light-on-surface-variant focus:outline-none focus:border-light-primary focus:ring-1 focus:ring-light-primary"
                />
              </label>

              <label className="flex flex-col gap-1.5">
                <span className="font-title text-title-md text-light-on-surface">
                  Company / Café
                </span>
                <div className="relative flex items-center">
                  <Store
                    className="w-5 h-5 text-light-on-surface-variant absolute left-3.5 pointer-events-none"
                    aria-hidden="true"
                  />
                  <input
                    id="wa-company"
                    type="text"
                    value={company}
                    onChange={(e) => setCompany(e.target.value)}
                    placeholder="Roastery or business name"
                    className="w-full pl-11 pr-4 py-3 rounded-lg bg-light-surface-container-lowest border border-light-outline-variant text-light-on-surface font-body text-body-md placeholder:text-light-on-surface-variant focus:outline-none focus:border-light-primary focus:ring-1 focus:ring-light-primary"
                  />
                </div>
              </label>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <label className="flex flex-col gap-1.5">
                <span className="font-title text-title-md text-light-on-surface">
                  Product Interest
                </span>
                <select
                  id="wa-product"
                  value={selectedProduct}
                  onChange={(e) => onProductChange(e.target.value)}
                  className="w-full px-4 py-3 rounded-lg bg-light-surface-container-lowest border border-light-outline-variant text-light-on-surface font-body text-body-md focus:outline-none focus:border-light-primary focus:ring-1 focus:ring-light-primary"
                >
                  {INQUIRY_PRODUCT_OPTIONS.map((option) => (
                    <option key={option} value={option}>
                      {option}
                    </option>
                  ))}
                </select>
              </label>

              <label className="flex flex-col gap-1.5">
                <span className="font-title text-title-md text-light-on-surface">
                  Estimated Quantity
                </span>
                <input
                  id="wa-qty"
                  type="text"
                  value={quantity}
                  onChange={(e) => setQuantity(e.target.value)}
                  placeholder="e.g. 25 kg sample or 1 container"
                  className="w-full px-4 py-3 rounded-lg bg-light-surface-container-lowest border border-light-outline-variant text-light-on-surface font-body text-body-md placeholder:text-light-on-surface-variant focus:outline-none focus:border-light-primary focus:ring-1 focus:ring-light-primary"
                />
              </label>
            </div>

            <label className="flex flex-col gap-1.5">
              <span className="font-title text-title-md text-light-on-surface">
                Message
              </span>
              <textarea
                id="wa-message"
                rows={3}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Tell us about your roast profile, delivery port, or sample request..."
                className="w-full px-4 py-3 rounded-lg bg-light-surface-container-lowest border border-light-outline-variant text-light-on-surface font-body text-body-md placeholder:text-light-on-surface-variant focus:outline-none focus:border-light-primary focus:ring-1 focus:ring-light-primary"
              />
            </label>

            <div className="pt-2 flex flex-wrap items-center justify-between gap-4">
              <button
                type="submit"
                className="inline-flex items-center justify-center gap-2 px-8 py-3.5 rounded-full bg-light-primary text-light-on-primary uppercase transition-all duration-200 ease-out hover:bg-light-on-primary-container hover:-translate-y-0.5 hover:shadow-md active:translate-y-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent cursor-pointer whitespace-nowrap"
              >
                <MessageCircle className="w-5 h-5" aria-hidden="true" />
                <span className="font-label text-label-lg">Send via WhatsApp</span>
              </button>
            </div>

            {submittedData && (
              <div
                role="status"
                aria-live="polite"
                className="p-4 rounded-lg bg-light-surface-container border border-light-outline-variant flex flex-col gap-3"
              >
                <p className="font-body text-body-sm text-light-on-surface">
                  Your WhatsApp message is ready. Tap below to open the pre-filled chat with our trade desk:
                </p>
                <pre className="p-3 rounded bg-light-surface-container-lowest border border-light-outline-variant/70 font-body text-body-sm text-light-on-surface-variant whitespace-pre-wrap break-words">
                  {submittedData.preview}
                </pre>
                <div className="flex flex-wrap items-center gap-4">
                  <a
                    href={submittedData.waUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-label text-label-lg uppercase text-light-primary hover:underline inline-flex items-center gap-1.5"
                  >
                    <span>Open WhatsApp Chat</span>
                    <span aria-hidden="true">→</span>
                  </a>
                  <button
                    type="button"
                    onClick={handleCopy}
                    className="inline-flex items-center gap-1.5 font-label text-label-sm uppercase text-light-on-surface-variant hover:text-light-primary transition-colors cursor-pointer"
                  >
                    {copied ? (
                      <>
                        <Check className="w-4 h-4" aria-hidden="true" />
                        <span>Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-4 h-4" aria-hidden="true" />
                        <span>Copy Message</span>
                      </>
                    )}
                  </button>
                </div>
              </div>
            )}
          </form>
        </div>
      </div>
    </section>
  );
};
