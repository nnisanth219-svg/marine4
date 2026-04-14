import React from 'react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import HeroSection from './components/HeroSection';
import MarketDataSection from './components/MarketDataSection';
import CaseStudiesSection from './components/CaseStudiesSection';
import RegulatorySection from './components/RegulatorySection';
import CoverageAuditForm from './components/CoverageAuditForm';
import StickyCTABar from './components/StickyCTABar';

export default function HomePage() {
  return (
    <div className="min-h-screen bg-deep">
      <Header />
      <main>
        <HeroSection />
        <MarketDataSection />
        <CaseStudiesSection />
        <RegulatorySection />
        <CoverageAuditForm />
      </main>
      <Footer />
      <StickyCTABar />
    </div>
  );
}