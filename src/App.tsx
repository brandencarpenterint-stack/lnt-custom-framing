import { useState } from 'react';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { FramingSection } from './components/FramingSection';
import { GallerySection } from './components/GallerySection';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { HowItWorksSection } from './components/HowItWorksSection';
import {
  getVisibleSections,
  siteConfig,
  type InquiryService,
} from './config/siteConfig';

export function App() {
  const visibleSections = getVisibleSections();
  const [selectedService, setSelectedService] = useState<InquiryService>('general');
  const [activeGalleryCategory, setActiveGalleryCategory] = useState<string>(
    siteConfig.gallery.allFilterLabel
  );

  return (
    <>
      <a className="skip-link" href="#main-content">
        Skip to content
      </a>

      <Header navLinks={visibleSections} />

      <main id="main-content">
        <Hero onSelectGalleryCategory={setActiveGalleryCategory} />
        <GallerySection
          activeCategory={activeGalleryCategory}
          onSelectCategory={setActiveGalleryCategory}
        />
        <FramingSection
          onRequestKidsNameFrame={() => setSelectedService('kids-name-frame')}
          onSelectService={setSelectedService}
        />
        <HowItWorksSection />
        <ContactSection
          selectedService={selectedService}
          onSelectService={setSelectedService}
        />
      </main>

      <Footer navLinks={visibleSections} />
    </>
  );
}

export default App;
