import React from 'react';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { ProblemSection } from './components/ProblemSection';
import { SolutionSection } from './components/SolutionSection';
import { FeaturesSection } from './components/FeaturesSection';
import { UseCasesSection } from './components/UseCasesSection';
import { TrustScoreSection } from './components/TrustScoreSection';
import { RoadmapSection } from './components/RoadmapSection';
import { ImpactSection } from './components/ImpactSection';
import { PartnersSection } from './components/PartnersSection';
import { CTASection } from './components/CTASection';
import { Footer } from './components/Footer';
export function App() {
  return (
    <div className="min-h-screen bg-white font-sans text-gray-900">
      <Navbar />
      <main>
        <HeroSection />
        <PartnersSection />
        <ProblemSection />
        <SolutionSection />
        <FeaturesSection />
        <UseCasesSection />
        <TrustScoreSection />
        <RoadmapSection />
        <ImpactSection />
        <CTASection />
      </main>
      <Footer />
    </div>);

}