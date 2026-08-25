import React from 'react';
import { ChevronRight, Factory, ShieldCheck, ArrowRight } from 'lucide-react';
import { INDUSTRIES } from '../data/industries';
import { PRODUCTS } from '../data/products';
import { ProductCard } from '../components/products/ProductCard';
import { Product } from '../types';

interface IndustryDetailPageProps {
  industryId: string;
  onNavigate: (path: string) => void;
  onRequestRFQ: (prefill?: { industryName?: string; solutionName?: string; productModel?: string }) => void;
  onViewDatasheet: (product: Product) => void;
  onCursorChange?: (variant: 'default' | 'button' | 'view' | 'rfq' | 'image' | 'hidden', text?: string) => void;
}

export const IndustryDetailPage: React.FC<IndustryDetailPageProps> = ({
  industryId,
  onNavigate,
  onRequestRFQ,
  onViewDatasheet,
  onCursorChange
}) => {
  const industry = INDUSTRIES.find(i => i.id === industryId) || INDUSTRIES[0];

  // Recommended products for this industry
  const recommendedProducts = PRODUCTS.filter(p => industry.recommendedProductIds.includes(p.id));

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 pt-28 pb-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Breadcrumb Navigation */}
        <div className="flex items-center gap-2 text-xs font-mono text-slate-500 mb-8 overflow-x-auto whitespace-nowrap">
          <button onClick={() => onNavigate('/')} className="hover:text-slate-900 transition-colors">
            Home
          </button>
          <ChevronRight className="w-3.5 h-3.5 text-slate-400" />
          <button onClick={() => onNavigate('/industries')} className="hover:text-slate-900 transition-colors">
            Industries
          </button>
          <ChevronRight className="w-3.5 h-3.5 text-slate-400" />
          <span className="text-sky-800 font-bold">{industry.name}</span>
        </div>

        {/* Hero Section */}
        <div className="relative rounded-2xl overflow-hidden border border-slate-200 bg-white shadow-2xs p-8 sm:p-12 mb-12">
          <div className="relative z-10 max-w-3xl space-y-4">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-sky-50 border border-sky-200 text-sky-800 text-xs font-mono font-bold uppercase tracking-wider">
              <Factory className="w-3.5 h-3.5 text-sky-600" />
              <span>SECTOR APPLICATION</span>
            </div>

            <h1 className="text-3xl sm:text-5xl font-black text-slate-900 font-heading tracking-tight">
              {industry.name}
            </h1>

            <p className="text-sm sm:text-base text-sky-800 font-mono">
              {industry.subtitle}
            </p>

            <p className="text-sm sm:text-base text-slate-600 leading-relaxed max-w-2xl">
              {industry.description}
            </p>

            <div className="pt-4 flex flex-wrap items-center gap-4">
              <button
                onClick={() => onRequestRFQ({ industryName: industry.name })}
                className="px-6 py-3 rounded-xl bg-sky-600 hover:bg-sky-500 text-white font-mono font-bold text-xs uppercase tracking-wider flex items-center gap-2 shadow-2xs cursor-pointer transition-all"
              >
                <span>Request {industry.name.split(' ')[0]} RFQ</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>

        {/* Sector Challenges & Inlet/Outlet Benchmarks Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 mb-12">
          
          {/* Left: Water Challenges */}
          <div className="lg:col-span-6 space-y-6">
            <div>
              <div className="text-xs font-mono font-bold text-sky-800 uppercase tracking-wider mb-1">
                Process Chemistry Challenges
              </div>
              <h2 className="text-2xl font-extrabold text-slate-900 font-heading">
                Typical Water Challenges
              </h2>
            </div>

            <div className="space-y-3">
              {industry.waterChallenges.map((challenge, idx) => (
                <div
                  key={idx}
                  className="p-4 rounded-xl bg-white border border-slate-200 flex items-start gap-3 shadow-2xs"
                >
                  <div className="w-6 h-6 rounded-md bg-amber-50 text-amber-700 border border-amber-200 font-mono text-xs font-bold flex items-center justify-center shrink-0 mt-0.5">
                    !
                  </div>
                  <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                    {challenge}
                  </p>
                </div>
              ))}
            </div>

            {/* Compliance Guidelines */}
            <div className="p-5 rounded-2xl bg-white border border-slate-200 space-y-2 shadow-2xs">
              <div className="text-xs font-mono font-bold uppercase text-slate-800 flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 text-sky-600" />
                <span>Sector Regulatory Guidelines:</span>
              </div>
              <div className="space-y-1">
                {industry.complianceGuidelines.map((g, idx) => (
                  <div key={idx} className="text-xs font-mono text-slate-600 flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-sky-600"></span>
                    <span>{g}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right: Inlet vs Outlet Characteristics */}
          <div className="lg:col-span-6 space-y-6">
            <div>
              <div className="text-xs font-mono font-bold text-sky-800 uppercase tracking-wider mb-1">
                Design Parameters
              </div>
              <h2 className="text-2xl font-extrabold text-slate-900 font-heading">
                Raw Effluent vs Treated Norms
              </h2>
            </div>

            <div className="rounded-2xl bg-white border border-slate-200 overflow-hidden shadow-2xs">
              <div className="p-4 bg-slate-50 border-b border-slate-200 text-xs font-mono font-bold uppercase text-slate-600 grid grid-cols-12 gap-2">
                <span className="col-span-4">Parameter</span>
                <span className="col-span-4">Raw / Untreated</span>
                <span className="col-span-4 text-sky-800">Treated Norm</span>
              </div>

              <div className="divide-y divide-slate-100 font-mono text-xs">
                {industry.inletOutletCharacteristics.map((item, idx) => (
                  <div key={idx} className="p-4 grid grid-cols-12 gap-2 items-center">
                    <span className="col-span-4 font-bold text-slate-900">{item.param}</span>
                    <span className="col-span-4 text-slate-500">{item.rawEffluent}</span>
                    <span className="col-span-4 font-bold text-emerald-600">{item.treatedNorm}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="p-4 rounded-xl bg-white border border-slate-200 text-xs text-slate-600 shadow-2xs">
              <span className="text-slate-900 font-bold">Estimated ROI:</span> {industry.typicalROI}
            </div>
          </div>

        </div>

        {/* Featured Project Case Study Snippet */}
        {industry.featuredProjectSnippet && (
          <div className="mb-14 p-8 rounded-2xl bg-white border border-slate-200 flex flex-col md:flex-row items-center justify-between gap-6 shadow-2xs">
            <div className="space-y-2">
              <div className="text-xs font-mono font-bold text-sky-800 uppercase tracking-wider">
                Installation in this Sector
              </div>
              <h3 className="text-xl sm:text-2xl font-bold text-slate-900 font-heading">
                {industry.featuredProjectSnippet.title}
              </h3>
              <p className="text-xs text-slate-500 font-mono">
                Location: {industry.featuredProjectSnippet.location} • Capacity: {industry.featuredProjectSnippet.capacity}
              </p>
              <p className="text-xs sm:text-sm text-slate-600 max-w-xl">
                Result: {industry.featuredProjectSnippet.achievement}
              </p>
            </div>

            <button
              onClick={() => onNavigate('/projects')}
              className="px-5 py-2.5 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-800 text-xs font-semibold border border-slate-200 shrink-0 cursor-pointer transition-colors"
            >
              View All Case Studies →
            </button>
          </div>
        )}

        {/* Recommended Products */}
        {recommendedProducts.length > 0 && (
          <div className="pt-8 border-t border-slate-200">
            <div className="flex items-center justify-between mb-8">
              <div>
                <h3 className="text-xl sm:text-2xl font-bold text-slate-900 font-heading">
                  Recommended Equipment for {industry.name}
                </h3>
                <p className="text-xs text-slate-600">
                  Standard pre-engineered modules deployed in this sector.
                </p>
              </div>
              <button
                onClick={() => onNavigate('/products')}
                className="text-xs font-mono font-bold uppercase text-sky-700 hover:text-sky-900 flex items-center gap-1"
              >
                <span>View All Products</span>
                <ChevronRight className="w-3.5 h-3.5" />
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {recommendedProducts.map((p) => (
                <ProductCard
                  key={p.id}
                  product={p}
                  onSelectProduct={(id) => onNavigate(`/products/${id}`)}
                  onRequestRFQ={onRequestRFQ}
                  onViewDatasheet={onViewDatasheet}
                  onCursorChange={onCursorChange}
                />
              ))}
            </div>
          </div>
        )}

      </div>
    </div>
  );
};

