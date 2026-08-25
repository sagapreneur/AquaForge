import React from 'react';
import { ChevronRight, CheckCircle, ShieldCheck, ArrowRight } from 'lucide-react';
import { SOLUTIONS } from '../data/solutions';
import { PRODUCTS } from '../data/products';
import { ProductCard } from '../components/products/ProductCard';
import { Product } from '../types';

interface SolutionDetailPageProps {
  solutionId: string;
  onNavigate: (path: string) => void;
  onRequestRFQ: (prefill?: { solutionName?: string; productModel?: string }) => void;
  onViewDatasheet: (product: Product) => void;
  onCursorChange?: (variant: 'default' | 'button' | 'view' | 'rfq' | 'image' | 'hidden', text?: string) => void;
}

export const SolutionDetailPage: React.FC<SolutionDetailPageProps> = ({
  solutionId,
  onNavigate,
  onRequestRFQ,
  onViewDatasheet,
  onCursorChange
}) => {
  const solution = SOLUTIONS.find(s => s.id === solutionId) || SOLUTIONS[0];

  // Recommended products for this solution
  const recommendedProducts = PRODUCTS.filter(p => solution.recommendedProductIds.includes(p.id));

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 pt-28 pb-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Breadcrumb Navigation */}
        <div className="flex items-center gap-2 text-xs font-mono text-slate-500 mb-8 overflow-x-auto whitespace-nowrap">
          <button onClick={() => onNavigate('/')} className="hover:text-slate-900 transition-colors">
            Home
          </button>
          <ChevronRight className="w-3.5 h-3.5 text-slate-400" />
          <button onClick={() => onNavigate('/solutions')} className="hover:text-slate-900 transition-colors">
            Solutions
          </button>
          <ChevronRight className="w-3.5 h-3.5 text-slate-400" />
          <span className="text-sky-800 font-bold">{solution.code}: {solution.name}</span>
        </div>

        {/* Hero Section */}
        <div className="relative rounded-2xl overflow-hidden border border-slate-200 bg-white shadow-2xs p-8 sm:p-12 mb-12">
          <div className="relative z-10 max-w-3xl space-y-4">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-sky-50 border border-sky-200 text-sky-800 text-xs font-mono font-bold uppercase tracking-wider">
              <span>SYSTEM ARCHITECTURE {solution.code}</span>
              <span>•</span>
              <span className="text-slate-600">{solution.typicalCapacityRange}</span>
            </div>

            <h1 className="text-3xl sm:text-5xl font-black text-slate-900 font-heading tracking-tight">
              {solution.name}
            </h1>

            <p className="text-sm sm:text-base text-sky-800 font-mono">
              {solution.tagline}
            </p>

            <p className="text-sm sm:text-base text-slate-600 leading-relaxed max-w-2xl">
              {solution.description}
            </p>

            <div className="pt-4 flex flex-wrap items-center gap-4">
              <button
                onClick={() => onRequestRFQ({ solutionName: solution.name })}
                className="px-6 py-3 rounded-xl bg-sky-600 hover:bg-sky-500 text-white font-mono font-bold text-xs uppercase tracking-wider flex items-center gap-2 shadow-2xs cursor-pointer transition-all"
              >
                <span>Request Custom {solution.code} Proposal</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <button
                onClick={() => onNavigate('/resources')}
                className="px-5 py-3 rounded-xl bg-white hover:bg-slate-100 text-slate-800 text-xs font-semibold border border-slate-200 transition-colors shadow-2xs cursor-pointer"
              >
                Download Design Whitepaper
              </button>
            </div>
          </div>
        </div>

        {/* Process Flow & Unit Operations Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 mb-12">
          
          {/* Left: Unit Operations Process Steps */}
          <div className="lg:col-span-7 space-y-6">
            <div>
              <div className="text-xs font-mono font-bold text-sky-800 uppercase tracking-wider mb-1">
                Process Flow & Mechanics
              </div>
              <h2 className="text-2xl font-extrabold text-slate-900 font-heading">
                Integrated Unit Operations
              </h2>
            </div>

            <div className="space-y-3">
              {solution.processFlow.map((step, idx) => (
                <div
                  key={idx}
                  className="p-4 rounded-xl bg-white border border-slate-200 flex items-start gap-4 shadow-2xs"
                >
                  <div className="w-8 h-8 rounded-lg bg-sky-50 text-sky-800 border border-sky-200 font-mono text-xs font-bold flex items-center justify-center shrink-0 mt-0.5">
                    0{idx + 1}
                  </div>
                  <div>
                    <h4 className="text-sm font-bold text-slate-900 font-heading">
                      {step}
                    </h4>
                    <p className="text-xs text-slate-600 mt-1">
                      Designed with automated sensor feedback, pneumatic actuation, and fail-safe safety bypass interlocks.
                    </p>
                  </div>
                </div>
              ))}
            </div>

            {/* Key Benefits */}
            <div className="p-6 rounded-2xl bg-white border border-slate-200 space-y-3 shadow-2xs">
              <h3 className="text-xs font-mono font-bold uppercase tracking-wider text-slate-700">
                Key Engineering Advantages:
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {solution.keyBenefits.map((b, bIdx) => (
                  <div key={bIdx} className="flex items-start gap-2 text-xs text-slate-600">
                    <CheckCircle className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                    <span>{b}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right: Influent vs Effluent Performance Benchmark */}
          <div className="lg:col-span-5 space-y-6">
            <div>
              <div className="text-xs font-mono font-bold text-sky-800 uppercase tracking-wider mb-1">
                Output Performance Guarantee
              </div>
              <h2 className="text-2xl font-extrabold text-slate-900 font-heading">
                Influent vs Treated Benchmark
              </h2>
            </div>

            <div className="rounded-2xl bg-white border border-slate-200 overflow-hidden shadow-2xs">
              <div className="p-4 bg-slate-50 border-b border-slate-200 text-xs font-mono font-bold uppercase text-slate-600 grid grid-cols-12 gap-2">
                <span className="col-span-4">Parameter</span>
                <span className="col-span-4">Typical Raw</span>
                <span className="col-span-4 text-sky-800">Treated Norm</span>
              </div>

              <div className="divide-y divide-slate-100 font-mono text-xs">
                {solution.inletVsOutletBenchmarks.map((item, idx) => (
                  <div key={idx} className="p-4 grid grid-cols-12 gap-2 items-center">
                    <span className="col-span-4 font-bold text-slate-900">{item.parameter}</span>
                    <span className="col-span-4 text-slate-500">{item.rawRange}</span>
                    <span className="col-span-4 font-bold text-emerald-600">{item.treatedStandard}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Compliance Badge */}
            <div className="p-4 rounded-xl bg-white border border-slate-200 flex items-start gap-3 shadow-2xs">
              <ShieldCheck className="w-5 h-5 text-sky-600 shrink-0 mt-0.5" />
              <div className="text-xs text-slate-600">
                <strong className="text-slate-900">Full Regulatory Consent:</strong> Output parameters are guaranteed to meet Central Pollution Control Board (CPCB) general discharge standards and State SPCB Zero Liquid Discharge guidelines.
              </div>
            </div>
          </div>

        </div>

        {/* Featured Project Case Study Snippet */}
        {solution.featuredCaseStudy && (
          <div className="mb-14 p-8 rounded-2xl bg-white border border-slate-200 flex flex-col md:flex-row items-center justify-between gap-6 shadow-2xs">
            <div className="space-y-2">
              <div className="text-xs font-mono font-bold text-sky-800 uppercase tracking-wider">
                Active Installation Reference
              </div>
              <h3 className="text-xl sm:text-2xl font-bold text-slate-900 font-heading">
                {solution.featuredCaseStudy.title}
              </h3>
              <p className="text-xs text-slate-500 font-mono">
                Location: {solution.featuredCaseStudy.location} • Capacity: {solution.featuredCaseStudy.capacity}
              </p>
              <p className="text-xs sm:text-sm text-slate-600 max-w-xl">
                Outcome: {solution.featuredCaseStudy.achievement}
              </p>
            </div>

            <button
              onClick={() => onNavigate('/projects')}
              className="px-5 py-2.5 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-800 text-xs font-semibold border border-slate-200 shrink-0 cursor-pointer transition-colors"
            >
              View Full Case Study →
            </button>
          </div>
        )}

        {/* Recommended Equipment Catalog for this Solution */}
        {recommendedProducts.length > 0 && (
          <div className="pt-8 border-t border-slate-200">
            <div className="flex items-center justify-between mb-8">
              <div>
                <h3 className="text-xl sm:text-2xl font-bold text-slate-900 font-heading">
                  Engineered Equipment for {solution.name}
                </h3>
                <p className="text-xs text-slate-600">
                  Standard pre-engineered modules deployed in this system architecture.
                </p>
              </div>
              <button
                onClick={() => onNavigate('/products')}
                className="text-xs font-mono font-bold uppercase text-sky-700 hover:text-sky-900 flex items-center gap-1"
              >
                <span>View Full Catalog</span>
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

