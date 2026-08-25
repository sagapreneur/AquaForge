import React from 'react';
import { ChevronRight, Download, FileText, CheckCircle2, Shield, ArrowRight } from 'lucide-react';
import { PRODUCTS } from '../data/products';
import { Product } from '../types';
import { ProductCard } from '../components/products/ProductCard';

interface ProductDetailPageProps {
  productId: string;
  onNavigate: (path: string) => void;
  onRequestRFQ: (prefill?: { productModel?: string; productName?: string }) => void;
  onViewDatasheet: (product: Product) => void;
  onCursorChange?: (variant: 'default' | 'button' | 'view' | 'rfq' | 'image' | 'hidden', text?: string) => void;
}

export const ProductDetailPage: React.FC<ProductDetailPageProps> = ({
  productId,
  onNavigate,
  onRequestRFQ,
  onViewDatasheet,
  onCursorChange
}) => {
  const product = PRODUCTS.find(p => p.id === productId) || PRODUCTS[0];

  // Related products from same category
  const relatedProducts = PRODUCTS.filter(p => p.category === product.category && p.id !== product.id).slice(0, 4);

  const capacityVal = product.specifications.capacityLPH || product.specifications.capacity || product.capacity;
  const metallurgyVal = product.specifications.constructionMetallurgy || product.specifications.material || 'SS 304 / FRP';
  const automationVal = product.specifications.automationGrade || product.specifications.automation || 'Fully Automated PLC with 7" Color HMI';
  const pressureVal = product.specifications.operatingPressure || '14 – 18 bar';
  const powerVal = product.specifications.powerRequirement || '11 kW, 415V, 3-Phase';
  const mountingVal = product.specifications.skidOrMounting || product.specifications.footprint || 'Skid Mounted';
  const recoveryVal = product.specifications.recoveryPercentage || product.specifications.recoveryRate || '70% – 80%';
  const maxTdsVal = product.specifications.maxInletTDS || product.specifications.feedTDSLimit || 'Up to 3,500 ppm';
  const footprintVal = product.specifications.dimensions || product.specifications.footprint || 'Custom Dimensions';
  const taglineVal = product.tagline || product.shortDescription || product.application || 'Industrial Water Purification System';
  const descriptionVal = product.description || product.fullDescription || product.shortDescription || '';
  const featuresList = product.features || product.keyFeatures || [];
  const applicationsList = product.applications || product.industries || (product.application ? [product.application] : ['Industrial Process Water', 'Boiler Feed']);

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 pt-28 pb-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Breadcrumb Navigation */}
        <div className="flex items-center gap-2 text-xs font-mono text-slate-500 mb-8 overflow-x-auto whitespace-nowrap">
          <button onClick={() => onNavigate('/')} className="hover:text-slate-900 transition-colors">
            Home
          </button>
          <ChevronRight className="w-3.5 h-3.5 text-slate-400" />
          <button onClick={() => onNavigate('/products')} className="hover:text-slate-900 transition-colors">
            Equipment Catalog
          </button>
          <ChevronRight className="w-3.5 h-3.5 text-slate-400" />
          <span className="text-sky-800 font-bold">{product.model}</span>
        </div>

        {/* Top Product Hero Block */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 mb-12">
          
          {/* Left: Product Visuals */}
          <div className="lg:col-span-6 space-y-4">
            <div className="relative rounded-2xl overflow-hidden border border-slate-200 bg-white shadow-2xs">
              <img
                src={product.image}
                alt={product.name}
                className="w-full h-80 sm:h-96 object-cover"
              />
              
              {/* Floating Model Badge */}
              <div className="absolute top-4 left-4 px-3 py-1 rounded-md bg-white/95 border border-sky-200 text-sky-800 font-mono text-sm font-bold shadow-2xs">
                {product.model}
              </div>

              {/* Category Pill */}
              <div className="absolute top-4 right-4 px-3 py-1 rounded-md bg-slate-900/90 text-white text-xs font-mono uppercase shadow-2xs">
                {product.category}
              </div>

              {/* Bottom Capacity Banner */}
              <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between p-3 rounded-xl bg-white/95 border border-slate-200 backdrop-blur-md shadow-2xs">
                <div>
                  <span className="text-[10px] font-mono text-slate-500 uppercase block">Rated Capacity</span>
                  <span className="text-base font-bold text-sky-800 font-mono">{product.capacity}</span>
                </div>
                <div className="text-right">
                  <span className="text-[10px] font-mono text-slate-500 uppercase block">Metallurgy</span>
                  <span className="text-sm font-semibold text-slate-800 font-mono">{metallurgyVal}</span>
                </div>
              </div>
            </div>

            {/* Quick Actions Strip */}
            <div className="grid grid-cols-2 gap-3">
              <button
                onClick={() => onViewDatasheet(product)}
                className="py-3 px-4 rounded-xl bg-white hover:bg-slate-100 text-slate-800 border border-slate-200 text-xs font-mono font-bold uppercase flex items-center justify-center gap-2 transition-colors cursor-pointer shadow-2xs"
              >
                <FileText className="w-4 h-4 text-sky-600" />
                <span>View Datasheet (PDF)</span>
              </button>

              <button
                onClick={() => onRequestRFQ({ productModel: product.model, productName: product.name })}
                className="py-3 px-4 rounded-xl bg-sky-600 hover:bg-sky-500 text-white font-mono font-bold text-xs uppercase flex items-center justify-center gap-2 transition-all shadow-2xs cursor-pointer"
              >
                <span>Request RFQ Quote</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Right: Technical Overview */}
          <div className="lg:col-span-6 space-y-6">
            <div>
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-sky-50 text-sky-800 text-xs font-mono font-bold tracking-wider uppercase mb-2 border border-sky-200">
                <Shield className="w-3.5 h-3.5 text-sky-600" />
                <span>ASME / IS 2825 Engineering Reference</span>
              </div>
              <h1 className="text-2xl sm:text-4xl font-extrabold text-slate-900 font-heading tracking-tight">
                {product.name}
              </h1>
              <p className="mt-2 text-sm text-sky-800 font-medium font-mono">
                {taglineVal}
              </p>
            </div>

            <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
              {descriptionVal}
            </p>

            {/* Salient Features Bullet Matrix */}
            {featuresList.length > 0 && (
              <div className="p-5 rounded-xl bg-white border border-slate-200 space-y-3 shadow-2xs">
                <h3 className="text-xs font-mono font-bold uppercase tracking-wider text-slate-500 flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-sky-600"></span>
                  Key Design Features & Automation Protections
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {featuresList.map((feat, idx) => (
                    <div key={idx} className="flex items-start gap-2 text-xs text-slate-700">
                      <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                      <span>{feat}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Target Applications */}
            {applicationsList.length > 0 && (
              <div>
                <h4 className="text-xs font-mono font-bold uppercase tracking-wider text-slate-500 mb-2">
                  Recommended Applications
                </h4>
                <div className="flex flex-wrap gap-1.5">
                  {applicationsList.map((app, idx) => (
                    <span
                      key={idx}
                      className="px-3 py-1 rounded-lg bg-white border border-slate-200 text-xs text-slate-700 font-mono shadow-2xs"
                    >
                      {app}
                    </span>
                  ))}
                </div>
              </div>
            )}

          </div>

        </div>

        {/* Detailed Engineering Specifications Matrix */}
        <div className="mb-16">
          <div className="flex items-center justify-between mb-6">
            <div>
              <div className="text-xs font-mono font-bold text-sky-800 uppercase tracking-wider">
                Full Technical Data Sheet
              </div>
              <h2 className="text-2xl font-extrabold text-slate-900 font-heading">
                Engineering Specifications & Operating Limits
              </h2>
            </div>
            <button
              onClick={() => onViewDatasheet(product)}
              className="hidden sm:inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-white hover:bg-slate-100 text-xs font-mono font-bold text-slate-800 border border-slate-200 shadow-2xs cursor-pointer"
            >
              <Download className="w-3.5 h-3.5 text-sky-600" />
              <span>Printable Datasheet</span>
            </button>
          </div>

          <div className="rounded-2xl bg-white border border-slate-200 overflow-hidden shadow-2xs">
            <div className="grid grid-cols-1 md:grid-cols-2 divide-y md:divide-y-0 md:divide-x divide-slate-200">
              
              {/* Left Column */}
              <div className="p-6 space-y-4 font-mono text-xs">
                <div className="flex justify-between py-2 border-b border-slate-100">
                  <span className="text-slate-500">Model Identifier:</span>
                  <span className="font-bold text-sky-800">{product.model}</span>
                </div>
                <div className="flex justify-between py-2 border-b border-slate-100">
                  <span className="text-slate-500">Rated Volumetric Flow:</span>
                  <span className="font-bold text-slate-900">{capacityVal}</span>
                </div>
                <div className="flex justify-between py-2 border-b border-slate-100">
                  <span className="text-slate-500">Recovery / Efficiency Yield:</span>
                  <span className="font-bold text-emerald-600">{recoveryVal}</span>
                </div>
                <div className="flex justify-between py-2 border-b border-slate-100">
                  <span className="text-slate-500">Operating Design Pressure:</span>
                  <span className="font-bold text-slate-900">{pressureVal}</span>
                </div>
                <div className="flex justify-between py-2 border-b border-slate-100">
                  <span className="text-slate-500">Maximum Feed TDS / COD:</span>
                  <span className="font-bold text-slate-900">{maxTdsVal}</span>
                </div>
              </div>

              {/* Right Column */}
              <div className="p-6 space-y-4 font-mono text-xs">
                <div className="flex justify-between py-2 border-b border-slate-100">
                  <span className="text-slate-500">Construction Metallurgy (MOC):</span>
                  <span className="font-bold text-slate-900">{metallurgyVal}</span>
                </div>
                <div className="flex justify-between py-2 border-b border-slate-100">
                  <span className="text-slate-500">Automation Grade:</span>
                  <span className="font-bold text-slate-900">{automationVal}</span>
                </div>
                <div className="flex justify-between py-2 border-b border-slate-100">
                  <span className="text-slate-500">Electrical Power Requirements:</span>
                  <span className="font-bold text-slate-900">{powerVal}</span>
                </div>
                <div className="flex justify-between py-2 border-b border-slate-100">
                  <span className="text-slate-500">Skid / Mounting Arrangement:</span>
                  <span className="font-bold text-slate-900">{mountingVal}</span>
                </div>
                {footprintVal && (
                  <div className="flex justify-between py-2 border-b border-slate-100">
                    <span className="text-slate-500">Skid Footprint (L × W × H):</span>
                    <span className="font-bold text-slate-900">{footprintVal}</span>
                  </div>
                )}
              </div>

            </div>
          </div>
        </div>

        {/* Process Flow & P&ID Schematic Block */}
        <div className="mb-16 p-8 rounded-2xl bg-white border border-slate-200 relative overflow-hidden shadow-2xs">
          <div className="max-w-3xl">
            <div className="text-xs font-mono font-bold uppercase text-sky-800 mb-2">
              System Architecture & Flow Topology
            </div>
            <h3 className="text-xl sm:text-2xl font-bold text-slate-900 font-heading">
              How the {product.model} System Operates
            </h3>
            <p className="mt-3 text-xs sm:text-sm text-slate-600 leading-relaxed">
              Equipped with automated differential pressure sensors, automatic high/low pressure safety trip switches, motorized actuated valves, and continuous conductivity/flow transmitters connected to a central Siemens/Schneider PLC control processor.
            </p>
          </div>

          <div className="mt-6 p-4 rounded-xl bg-slate-50 border border-slate-200 flex flex-wrap items-center justify-between gap-3 text-xs font-mono">
            <div className="flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full bg-sky-600"></span>
              <span className="text-slate-700">Inlet Feed</span>
              <span className="text-slate-400">→</span>
              <span className="text-slate-700">Pre-filtration</span>
              <span className="text-slate-400">→</span>
              <span className="text-slate-700">High-Pressure Staging</span>
              <span className="text-slate-400">→</span>
              <span className="text-emerald-600 font-bold">Pure Permeate</span>
            </div>
            <span className="text-slate-500">P&ID Code: AF-{product.model}-PID-01</span>
          </div>
        </div>

        {/* Related Equipment Section */}
        {relatedProducts.length > 0 && (
          <div className="pt-8 border-t border-slate-200">
            <div className="flex items-center justify-between mb-8">
              <div>
                <h3 className="text-xl sm:text-2xl font-bold text-slate-900 font-heading">
                  Related Equipment in this Category
                </h3>
                <p className="text-xs text-slate-600">
                  Explore other capacities and configurations in the {product.category} family.
                </p>
              </div>
              <button
                onClick={() => onNavigate('/products')}
                className="text-xs font-mono font-bold uppercase text-sky-700 hover:text-sky-900 flex items-center gap-1 cursor-pointer"
              >
                <span>View All Products</span>
                <ChevronRight className="w-3.5 h-3.5" />
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {relatedProducts.map((p) => (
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

