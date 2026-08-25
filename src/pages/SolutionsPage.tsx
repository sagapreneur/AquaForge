import React from 'react';
import { motion } from 'motion/react';
import { ChevronRight, Droplets, CheckCircle } from 'lucide-react';
import { SOLUTIONS } from '../data/solutions';

interface SolutionsPageProps {
  onSelectSolution: (solutionId: string) => void;
  onRequestRFQ: (prefill?: { solutionName?: string }) => void;
  onCursorChange?: (variant: 'default' | 'button' | 'view' | 'rfq' | 'image' | 'hidden', text?: string) => void;
}

export const SolutionsPage: React.FC<SolutionsPageProps> = ({
  onSelectSolution,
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
              <Droplets className="w-3.5 h-3.5 text-sky-600" />
              <span>Turnkey Water Treatment Architectures</span>
            </div>
            <h1 className="text-3xl sm:text-5xl font-black text-slate-900 font-heading tracking-tight">
              Industrial Water & Wastewater Solutions
            </h1>
            <p className="mt-4 text-sm sm:text-base text-slate-600 leading-relaxed">
              Engineered systems customized for Indian manufacturing industries, compliant with Central and State Pollution Control Board (CPCB / SPCB) mandates and international water standards.
            </p>
          </div>
        </div>
      </div>

      {/* Solutions Cards Grid */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {SOLUTIONS.map((sol, idx) => (
            <motion.div
              key={sol.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.45, delay: idx * 0.08 }}
              className="rounded-2xl bg-white border border-slate-200 hover:border-sky-300 transition-all duration-300 overflow-hidden flex flex-col justify-between shadow-2xs group"
            >
              {/* Image Banner */}
              <div
                className="relative h-56 w-full overflow-hidden cursor-pointer"
                onClick={() => onSelectSolution(sol.id)}
                onMouseEnter={() => onCursorChange?.('view', 'EXPLORE')}
                onMouseLeave={() => onCursorChange?.('default')}
              >
                <img
                  src={sol.image}
                  alt={sol.name}
                  className="w-full h-full object-cover group-hover:scale-104 transition-transform duration-500"
                />
                
                {/* Code badge */}
                <div className="absolute top-4 left-4 px-3 py-1 rounded-md bg-white/95 border border-sky-200 text-sky-800 font-mono text-xs font-bold tracking-wider shadow-2xs">
                  {sol.code}
                </div>

                {/* Capacity badge */}
                <div className="absolute bottom-4 right-4 text-xs font-mono font-medium text-slate-800 bg-white/95 px-3 py-1 rounded-md border border-slate-200 backdrop-blur-xs shadow-2xs">
                  {sol.typicalCapacityRange}
                </div>
              </div>

              {/* Content */}
              <div className="p-6 sm:p-8 flex-1 flex flex-col justify-between space-y-6">
                <div>
                  <h3
                    onClick={() => onSelectSolution(sol.id)}
                    className="text-xl sm:text-2xl font-bold text-slate-900 group-hover:text-sky-700 transition-colors font-heading cursor-pointer"
                  >
                    {sol.name}
                  </h3>
                  
                  <p className="mt-2 text-xs sm:text-sm text-sky-800 font-mono">
                    {sol.tagline}
                  </p>

                  <p className="mt-3 text-xs sm:text-sm text-slate-600 leading-relaxed">
                    {sol.description}
                  </p>

                  {/* Key Benefits */}
                  <div className="mt-5 space-y-2 pt-4 border-t border-slate-100">
                    <div className="text-xs font-mono font-bold uppercase text-slate-500">
                      Key Engineering Advantages:
                    </div>
                    {sol.keyBenefits.map((b, bIdx) => (
                      <div key={bIdx} className="flex items-start gap-2 text-xs text-slate-700">
                        <CheckCircle className="w-3.5 h-3.5 text-emerald-600 shrink-0 mt-0.5" />
                        <span>{b}</span>
                      </div>
                    ))}
                  </div>

                  {/* Target Industries Tags */}
                  <div className="mt-4 pt-3 border-t border-slate-100">
                    <div className="text-[11px] font-mono text-slate-500 uppercase mb-1.5">
                      Typical Sectors:
                    </div>
                    <div className="flex flex-wrap gap-1.5">
                      {sol.targetIndustries.slice(0, 4).map((ind, iIdx) => (
                        <span key={iIdx} className="px-2 py-0.5 rounded bg-slate-50 text-slate-600 text-[10px] font-mono border border-slate-200">
                          {ind}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Actions */}
                <div className="pt-4 border-t border-slate-100 flex items-center justify-between gap-3">
                  <button
                    onClick={() => onSelectSolution(sol.id)}
                    className="text-xs font-mono font-bold uppercase text-sky-700 hover:text-sky-900 flex items-center gap-1.5 transition-colors cursor-pointer"
                  >
                    <span>View Architecture & Case Study</span>
                    <ChevronRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                  </button>

                  <button
                    onClick={() => onRequestRFQ({ solutionName: sol.name })}
                    className="px-4 py-2 text-xs font-mono font-bold uppercase rounded-lg bg-sky-600 hover:bg-sky-500 text-white transition-colors shadow-2xs cursor-pointer"
                  >
                    Get RFQ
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

