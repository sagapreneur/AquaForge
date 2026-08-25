import React from 'react';
import { motion } from 'motion/react';
import { ChevronRight, Factory } from 'lucide-react';
import { INDUSTRIES } from '../data/industries';

interface IndustriesPageProps {
  onSelectIndustry: (industryId: string) => void;
  onRequestRFQ: (prefill?: { industryName?: string }) => void;
  onCursorChange?: (variant: 'default' | 'button' | 'view' | 'rfq' | 'image' | 'hidden', text?: string) => void;
}

export const IndustriesPage: React.FC<IndustriesPageProps> = ({
  onSelectIndustry,
  onRequestRFQ,
  onCursorChange
}) => {
  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 pt-28 pb-20">
      
      {/* Header Banner */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-12">
        <div className="p-8 sm:p-12 rounded-2xl bg-white border border-slate-200 relative overflow-hidden shadow-2xs">
          <div className="relative z-10 max-w-3xl">
            <div className="inline-flex items-center gap-2 text-xs font-mono font-bold uppercase tracking-wider text-sky-800 mb-3 px-3 py-1 rounded-full bg-sky-50 border border-sky-200">
              <Factory className="w-3.5 h-3.5 text-sky-600" />
              <span>Sector Applications</span>
            </div>
            <h1 className="text-3xl sm:text-5xl font-black text-slate-900 font-heading tracking-tight">
              Industries We Serve
            </h1>
            <p className="mt-4 text-sm sm:text-base text-slate-600 leading-relaxed">
              From high-purity pharmaceutical USP loops to hypersaline textile dye Zero Liquid Discharge, explore tailored water and wastewater solutions engineered for India's primary manufacturing verticals.
            </p>
          </div>
        </div>
      </div>

      {/* Industries Grid */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {INDUSTRIES.map((ind, idx) => (
            <motion.div
              key={ind.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.45, delay: idx * 0.05 }}
              className="group rounded-2xl bg-white border border-slate-200 hover:border-sky-300 transition-all duration-300 flex flex-col justify-between overflow-hidden shadow-2xs"
            >
              {/* Image banner */}
              <div
                className="relative h-48 w-full overflow-hidden cursor-pointer"
                onClick={() => onSelectIndustry(ind.id)}
                onMouseEnter={() => onCursorChange?.('view', 'EXPLORE')}
                onMouseLeave={() => onCursorChange?.('default')}
              >
                <img
                  src={ind.image}
                  alt={ind.name}
                  className="w-full h-full object-cover group-hover:scale-104 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-900/80 via-transparent to-transparent" />
                
                <div className="absolute bottom-3 left-4 right-4">
                  <h3 className="text-lg font-bold text-white font-heading truncate">
                    {ind.name}
                  </h3>
                </div>
              </div>

              {/* Body */}
              <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
                <div>
                  <p className="text-xs text-sky-800 font-mono mb-2">
                    {ind.subtitle}
                  </p>
                  <p className="text-xs text-slate-600 leading-relaxed line-clamp-3">
                    {ind.description}
                  </p>

                  {/* Water Challenge Callout */}
                  <div className="mt-4 p-3 rounded-lg bg-slate-50 border border-slate-200 space-y-1">
                    <div className="text-[10px] font-mono uppercase text-sky-800 font-bold">
                      Primary Water Challenge:
                    </div>
                    <p className="text-xs text-slate-600 line-clamp-2">
                      {ind.waterChallenges[0]}
                    </p>
                  </div>

                  <div className="mt-3 text-[11px] font-mono text-slate-500">
                    <span className="text-slate-700 font-medium">Typical Investment Payback:</span> {ind.typicalROI}
                  </div>
                </div>

                <div className="pt-4 border-t border-slate-100 flex items-center justify-between gap-2">
                  <button
                    onClick={() => onSelectIndustry(ind.id)}
                    className="text-xs font-semibold text-sky-700 hover:text-sky-900 flex items-center gap-1 transition-colors cursor-pointer"
                  >
                    <span>View Benchmarks</span>
                    <ChevronRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                  </button>

                  <button
                    onClick={() => onRequestRFQ({ industryName: ind.name })}
                    className="px-3 py-1 text-xs font-mono font-bold uppercase rounded bg-sky-50 text-sky-800 hover:bg-sky-600 hover:text-white border border-sky-200 transition-colors cursor-pointer"
                  >
                    RFQ
                  </button>
                </div>

              </div>
            </motion.div>
          ))}
        </div>
      </div>

    </div>
  );
};

