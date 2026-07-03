import React from 'react';
import TopBar from '@/components/TopBar';
import MegaMenu from '@/components/MegaMenu';
import Hero from '@/components/Hero';
import WebstoreSection from '@/components/WebstoreSection';
import OrderNowSection from '@/components/OrderNowSection';
import GallerySection from '@/components/GallerySection';
import MenuCategories from '@/components/MenuCategories';
import DrinksHookahSection from '@/components/DrinksHookahSection';
import TestimonialSection from '@/components/TestimonialSection';
import PrivateDiningSection from '@/components/PrivateDiningSection';
import CateringSection from '@/components/CateringSection';
import LocationsSection from '@/components/LocationsSection';
import MoreSection from '@/components/MoreSection';
import FAQSection from '@/components/FAQSection';
import Footer from '@/components/Footer';

export default function Home() {
  return (
    <main className="min-vh-100 d-flex flex-column bg-dark">
      <header className="position-absolute w-100" style={{ zIndex: 1000 }}>
        <TopBar />
        <MegaMenu />
      </header>
      <Hero />
      
      {/* ORDER NOW */}
      <OrderNowSection />
      
      {/* LOCATIONS */}
      <LocationsSection />
      
      {/* MENUS */}
      <MenuCategories />
      <WebstoreSection />
      <DrinksHookahSection />
      
      {/* CATERING */}
      <CateringSection />
      
      {/* PRIVATE DINING */}
      <PrivateDiningSection />
      
      {/* MORE */}
      <MoreSection />
      
      {/* ADDITIONAL SECTIONS */}
      <GallerySection />
      <TestimonialSection />
      <FAQSection />
      <Footer />
    </main>
  );
}
