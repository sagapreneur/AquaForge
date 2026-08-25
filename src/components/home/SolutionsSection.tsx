import React from 'react';
import { motion } from 'motion/react';
import { ChevronRight, CheckCircle } from 'lucide-react';
import { SectionHeading } from '../common/SectionHeading';
import { SOLUTIONS } from '../../data/solutions';

interface SolutionsSectionProps {
  onSelectSolution: (solutionId: string) => void;
  onRequestRFQ: (prefill?: { solutionName?: string }) => void;
  onCursorChange?: (variant: 'default' | 'button' | 'view' | 'rfq' | 'image' | 'hidden', text?: string) => void;
}

export const SolutionsSection: React.FC<SolutionsSectionProps> = ({
  onSelectSolution,
  onRequestRFQ,
  onCursorChange
}) => {
  return (
    <section id="solutions-section" className="py-20 lg:py-28 bg-slate-50 border-b border-slate-200 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Heading */}
        <SectionHeading
          badge="Engineered Systems"
          title="Industrial Water & Wastewater Solutions"
          subtitle="Precision-engineered treatment architectures designed for high-recovery, regulatory compliance, and maximum operational uptime across Indian manufacturing sectors."
          align="center"
        />

        {/* Solutions Grid (8 Cards) */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {SOLUTIONS.map((sol, idx) => (
            <motion.div
              key={sol.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.45, delay: idx * 0.08 }}
              className="group relative rounded-xl bg-white border border-slate-200 hover:border-sky-300 transition-all duration-200 flex flex-col justify-between overflow-hidden shadow-2xs hover:shadow-md"
            >
              {/* Card Image Banner */}
              <div
                className="relative h-44 w-full overflow-hidden cursor-pointer"
                onClick={() => onSelectSolution(sol.id)}
                onMouseEnter={() => onCursorChange?.('view', 'EXPLORE')}
                onMouseLeave={() => onCursorChange?.('default')}
              >
                <img
                  src={sol.image}
                  alt={sol.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                />
                
                {/* Solution Code Pill */}
                <div className="absolute top-3 left-3 px-2.5 py-1 rounded bg-white/95 border border-slate-300 text-sky-800 font-mono text-xs font-bold tracking-wider shadow-2xs">
                  {sol.code}
                </div>

                {/* Capacity Badge */}
                <div className="absolute bottom-3 right-3 text-[11px] font-mono font-medium text-slate-800 bg-white/95 px-2.5 py-0.5 rounded border border-slate-200 shadow-2xs">
                  {sol.typicalCapacityRange}
                </div>
              </div>

              {/* Content */}
              <div className="p-5 flex-1 flex flex-col justify-between">
                <div>
                  <h3
                    onClick={() => onSelectSolution(sol.id)}
                    className="text-base font-bold text-slate-900 group-hover:text-sky-800 transition-colors font-heading cursor-pointer leading-snug"
                  >
                    {sol.name}
                  </h3>
                  
                  <p className="mt-2 text-xs text-slate-600 line-clamp-3 leading-relaxed">
                    {sol.description}
                  </p>

                  {/* Key Highlights */}
                  <div className="mt-4 pt-3 border-t border-slate-100 space-y-1.5">
                    {sol.keyBenefits.slice(0, 2).map((benefit, bIdx) => (
                      <div key={bIdx} className="flex items-start gap-1.5 text-xs text-slate-700">
                        <CheckCircle className="w-3.5 h-3.5 text-sky-600 shrink-0 mt-0.5" />
                        <span className="truncate">{benefit}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Action Buttons */}
                <div className="mt-5 pt-3 border-t border-slate-100 flex items-center justify-between gap-2">
                  <button
                    onClick={() => onSelectSolution(sol.id)}
                    onMouseEnter={() => onCursorChange?.('button')}
                    onMouseLeave={() => onCursorChange?.('default')}
                    className="text-xs font-semibold text-sky-700 hover:text-sky-900 flex items-center gap-1 transition-colors cursor-pointer"
                  >
                    <span>View Architecture</span>
                    <ChevronRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                  </button>

                  <button
                    onClick={() => onRequestRFQ({ solutionName: sol.name })}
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

      </div>
    </section>
  );
};

