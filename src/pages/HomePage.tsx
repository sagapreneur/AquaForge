import React from 'react';
import { Hero } from '../components/home/Hero';
import { TrustStrip } from '../components/home/TrustStrip';
import { CertificateStrip } from '../components/home/CertificateStrip';
import { SolutionsSection } from '../components/home/SolutionsSection';
import { ProductCatalogSection } from '../components/home/ProductCatalogSection';
import { EngineeringProcess } from '../components/home/EngineeringProcess';
import { IndustriesSection } from '../components/home/IndustriesSection';
import { ProjectsSection } from '../components/home/ProjectsSection';
import { WhyAquaForge } from '../components/home/WhyAquaForge';
import { ServiceSupport } from '../components/home/ServiceSupport';
import { FAQSection } from '../components/home/FAQSection';
import { FinalCTA } from '../components/home/FinalCTA';
import { Product } from '../types';

interface HomePageProps {
  onNavigate: (path: string) => void;
  onRequestRFQ: (prefill?: { productModel?: string; solutionName?: string; industryName?: string }) => void;
  onViewDatasheet?: (product: Product) => void;
  onCursorChange?: (variant: 'default' | 'button' | 'view' | 'rfq' | 'image' | 'hidden', text?: string) => void;
}

export const HomePage: React.FC<HomePageProps> = ({
  onNavigate,
  onRequestRFQ,
  onViewDatasheet,
  onCursorChange
}) => {
  return (
    <div className="w-full min-h-screen bg-white text-slate-900">
      {/* 1. Cinematic Hero */}
      <Hero
        onExploreSolutions={() => onNavigate('/solutions')}
        onRequestRFQ={() => onRequestRFQ()}
        onCursorChange={onCursorChange}
      />

      {/* 2. Trust & Client Strip */}
      <TrustStrip />

      {/* 3. Standards & Certification Strip */}
      <CertificateStrip onNavigate={onNavigate} />

      {/* 4. Core Solutions (ETP, STP, RO, ZLD, DM, UF, WTP, MEE) */}
      <SolutionsSection
        onSelectSolution={(solId) => onNavigate(`/solutions/${solId}`)}
        onRequestRFQ={onRequestRFQ}
        onCursorChange={onCursorChange}
      />

      {/* 5. Fabricated Products Equipment Catalog */}
      <ProductCatalogSection
        onNavigateToProducts={() => onNavigate('/products')}
        onSelectProduct={(prodId) => onNavigate(`/products/${prodId}`)}
        onRequestRFQ={onRequestRFQ}
        onViewDatasheet={onViewDatasheet}
        onCursorChange={onCursorChange}
      />

      {/* 6. 6-Step Engineering Process Timeline */}
      <EngineeringProcess
        onRequestRFQ={() => onRequestRFQ()}
        onCursorChange={onCursorChange}
      />

      {/* 7. Sector Specialization (Industries) */}
      <IndustriesSection
        onSelectIndustry={(indId) => {
          if (indId === 'all') {
            onNavigate('/industries');
          } else {
            onNavigate(`/industries/${indId}`);
          }
        }}
        onRequestRFQ={onRequestRFQ}
        onCursorChange={onCursorChange}
      />

      {/* 8. Selected Installations & Case Studies */}
      <ProjectsSection
        onNavigateToProjects={() => onNavigate('/projects')}
        onRequestRFQ={() => onRequestRFQ()}
        onCursorChange={onCursorChange}
      />

      {/* 9. Why AquaForge (6 Engineering Pillars) */}
      <WhyAquaForge
        onRequestRFQ={() => onRequestRFQ()}
        onCursorChange={onCursorChange}
      />

      {/* 10. Lifecycle Support, AMC & Spares */}
      <ServiceSupport
        onRequestRFQ={onRequestRFQ}
        onCursorChange={onCursorChange}
      />

      {/* 11. Frequently Asked Questions */}
      <FAQSection
        onRequestRFQ={() => onRequestRFQ()}
        onCursorChange={onCursorChange}
      />

      {/* 12. Final High-Impact RFQ CTA */}
      <FinalCTA
        onRequestRFQ={() => onRequestRFQ()}
        onCursorChange={onCursorChange}
      />
    </div>
  );
};
