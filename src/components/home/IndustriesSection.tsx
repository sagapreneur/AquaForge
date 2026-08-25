import React from 'react';
import { motion } from 'motion/react';
import { ArrowRight, ChevronRight } from 'lucide-react';
import { SectionHeading } from '../common/SectionHeading';
import { INDUSTRIES } from '../../data/industries';

interface IndustriesSectionProps {
  onSelectIndustry: (industryId: string) => void;
  onRequestRFQ: (prefill?: { industryName?: string }) => void;
  onCursorChange?: (variant: 'default' | 'button' | 'view' | 'rfq' | 'image' | 'hidden', text?: string) => void;
}

export const IndustriesSection: React.FC<IndustriesSectionProps> = ({
  onSelectIndustry,
  onRequestRFQ,
  onCursorChange
}) => {
  return (
    <section id="industries-section" className="py-20 lg:py-28 bg-slate-50 border-b border-slate-200 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Heading */}
        <SectionHeading
          badge="Sector Specialization"
          title="Engineered for India's Core Industrial Sectors"
          subtitle="Different manufacturing chemistries require specialized metallurgy, biological kinetics, and membrane configurations. Discover how AquaForge solves complex water challenges in your sector."
          align="center"
        />

        {/* 6 Top Industries Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {INDUSTRIES.slice(0, 6).map((ind, idx) => (
            <motion.div
              key={ind.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: idx * 0.08 }}
              className="group rounded-xl bg-white border border-slate-200 hover:border-sky-300 transition-all duration-200 flex flex-col justify-between overflow-hidden shadow-2xs hover:shadow-md"
            >
              {/* Image banner */}
              <div
                className="relative h-44 w-full overflow-hidden cursor-pointer"
                onClick={() => onSelectIndustry(ind.id)}
                onMouseEnter={() => onCursorChange?.('view', 'EXPLORE')}
                onMouseLeave={() => onCursorChange?.('default')}
              >
                <img
                  src={ind.image}
                  alt={ind.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                />
                
                <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between bg-white/90 backdrop-blur-xs px-3 py-1 rounded border border-slate-200">
                  <span className="text-sm font-bold text-slate-900 font-heading truncate">
                    {ind.name}
                  </span>
                </div>
              </div>

              {/* Content */}
              <div className="p-5 flex-1 flex flex-col justify-between">
                <div>
                  <p className="text-xs text-slate-600 leading-relaxed line-clamp-2">
                    {ind.subtitle}
                  </p>

                  <div className="mt-4 pt-3 border-t border-slate-100 space-y-1.5">
                    <div className="text-[11px] font-mono text-sky-800 font-semibold uppercase">
                      Primary Water Challenge:
                    </div>
                    <div className="text-xs text-slate-600 line-clamp-2">
                      {ind.waterChallenges[0]}
                    </div>
                  </div>

                  <div className="mt-3 text-[11px] font-mono text-slate-500">
                    <span className="text-slate-700 font-medium">Typical ROI:</span> {ind.typicalROI.split(' ')[0]} {ind.typicalROI.split(' ')[1]} {ind.typicalROI.split(' ')[2] || ''}
                  </div>
                </div>

                <div className="mt-5 pt-3 border-t border-slate-100 flex items-center justify-between gap-2">
                  <button
                    onClick={() => onSelectIndustry(ind.id)}
                    onMouseEnter={() => onCursorChange?.('button')}
                    onMouseLeave={() => onCursorChange?.('default')}
                    className="text-xs font-semibold text-sky-700 hover:text-sky-900 flex items-center gap-1 transition-colors cursor-pointer"
                  >
                    <span>View Solutions & Case Data</span>
                    <ChevronRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                  </button>

                  <button
                    onClick={() => onRequestRFQ({ industryName: ind.name })}
                    onMouseEnter={() => onCursorChange?.('rfq', 'GET RFQ')}
                    onMouseLeave={() => onCursorChange?.('default')}
                    className="px-2.5 py-1 text-[11px] font-mono font-bold uppercase rounded bg-sky-50 text-sky-700 hover:bg-sky-600 hover:text-white border border-sky-200 transition-colors cursor-pointer"
                  >
                    RFQ
                  </button>
                </div>

              </div>
            </motion.div>
          ))}
        </div>

        {/* View All Industries Link */}
        <div className="mt-10 text-center">
          <button
            onClick={() => onSelectIndustry('all')}
            className="text-xs font-mono font-bold uppercase tracking-wider text-slate-600 hover:text-sky-700 transition-colors inline-flex items-center gap-2 cursor-pointer"
          >
            <span>View All 10 Industry Verticals (Pulp & Paper, Healthcare, Hospitality, Infrastructure)</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>

      </div>
    </section>
  );
};

