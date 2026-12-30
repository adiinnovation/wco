import { useState, useEffect, useCallback } from 'react';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { AboutSection } from './components/AboutSection';
import { ProductsSection } from './components/ProductsSection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { INQUIRY_PRODUCT_OPTIONS } from './data/siteData';

export default function App() {
  const [activeSection, setActiveSection] = useState<string>('');
  const [selectedProduct, setSelectedProduct] = useState<string>(
    INQUIRY_PRODUCT_OPTIONS[0]
  );

  useEffect(() => {
    const sectionIds = ['about', 'products', 'how-to-find-us'];
    const sections = sectionIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);

    if (!sections.length || !('IntersectionObserver' in window)) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      { rootMargin: '-35% 0px -50% 0px', threshold: 0 }
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  const handleSelectProductAndScroll = useCallback((productName: string) => {
    setSelectedProduct(productName);
    const target = document.getElementById('how-to-find-us');
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  }, []);

  return (
    <div className="min-h-screen flex flex-col">
      <Header activeSection={activeSection} />
      <HeroSection />
      <main className="flex-1">
        <AboutSection />
        <ProductsSection onSelectProduct={handleSelectProductAndScroll} />
        <ContactSection
          selectedProduct={selectedProduct}
          onProductChange={setSelectedProduct}
        />
      </main>
      <Footer />
    </div>
  );
}
