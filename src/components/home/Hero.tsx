import React from 'react';
import { motion } from 'motion/react';
import { ArrowRight, ShieldCheck, Activity, Award, ChevronRight } from 'lucide-react';
import { MagneticButton } from '../common/MagneticButton';

interface HeroProps {
  onExploreSolutions: () => void;
  onRequestRFQ: () => void;
  onCursorChange?: (variant: 'default' | 'button' | 'view' | 'rfq' | 'image' | 'hidden', text?: string) => void;
}

export const Hero: React.FC<HeroProps> = ({
  onExploreSolutions,
  onRequestRFQ,
  onCursorChange
}) => {
  return (
    <section className="relative min-h-[85vh] lg:min-h-[90vh] flex items-center justify-center pt-28 pb-16 lg:pt-32 lg:pb-24 overflow-hidden bg-slate-50 border-b border-slate-200">
      {/* Background with Subtle Industrial Detail */}
      <div className="absolute inset-0 z-0 overflow-hidden">
        <img
          src="https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&w=2000&q=85"
          alt="Industrial Water Treatment Plant Engineering"
          className="w-full h-full object-cover object-center opacity-10 filter grayscale contrast-125"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-slate-50/90 via-slate-50/80 to-slate-50" />
        <div className="absolute inset-0 bg-tech-grid opacity-30 pointer-events-none" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full">
        <div className="max-w-4xl">
          
          {/* Eyebrow badge */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: 'easeOut' }}
            className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white border border-slate-300 text-sky-800 text-xs font-mono font-semibold tracking-wider uppercase mb-6 shadow-xs"
          >
            <span className="w-2 h-2 rounded-full bg-sky-600"></span>
            <span className="text-sky-700">Engineering Water. Powering Industry.</span>
            <span className="text-slate-300">•</span>
            <span className="text-slate-600">Pan-India Execution</span>
          </motion.div>

          {/* Main Headline */}
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            className="text-4xl sm:text-6xl lg:text-7xl font-extrabold text-slate-900 tracking-tight leading-[1.08] font-heading"
          >
            Industrial Water Treatment, <br className="hidden sm:inline" />
            <span className="text-sky-700">
              Engineered for Performance.
            </span>
          </motion.h1>

          {/* Supporting Subtext */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="mt-6 text-lg sm:text-xl text-slate-600 leading-relaxed max-w-2xl font-normal"
          >
            Complete water and wastewater treatment solutions designed for demanding industrial environments across India — from high-rate ETP and biological STP to high-recovery RO and Zero Liquid Discharge (ZLD) plants.
          </motion.p>

          {/* Action CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
            className="mt-9 flex flex-col sm:flex-row items-stretch sm:items-center gap-4"
          >
            <MagneticButton
              id="hero-rfq-button"
              variant="primary"
              size="lg"
              onClick={onRequestRFQ}
              onMouseEnter={() => onCursorChange?.('rfq', 'GET RFQ')}
              onMouseLeave={() => onCursorChange?.('default')}
              className="shadow-sm"
            >
              <span>Request an RFQ</span>
              <ArrowRight className="w-5 h-5" />
            </MagneticButton>

            <MagneticButton
              id="hero-explore-solutions-button"
              variant="secondary"
              size="lg"
              onClick={onExploreSolutions}
              onMouseEnter={() => onCursorChange?.('button')}
              onMouseLeave={() => onCursorChange?.('default')}
            >
              <span>Explore Solutions</span>
              <ChevronRight className="w-4 h-4 text-slate-600" />
            </MagneticButton>
          </motion.div>

          {/* Technical Metric Strip */}
          <motion.div
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, delay: 0.4, ease: [0.16, 1, 0.3, 1] }}
            className="mt-14 pt-8 border-t border-slate-200 grid grid-cols-2 sm:grid-cols-3 gap-6 sm:gap-8"
          >
            <div className="flex items-start gap-3">
              <div className="w-10 h-10 rounded-lg bg-sky-50 border border-sky-200 text-sky-700 flex items-center justify-center shrink-0 mt-0.5 shadow-2xs">
                <Award className="w-5 h-5" />
              </div>
              <div>
                <div className="text-2xl sm:text-3xl font-extrabold text-slate-900 font-mono">
                  25+ <span className="text-sky-700 text-lg">Years</span>
                </div>
                <div className="text-xs text-slate-500 font-medium">
                  Engineering Experience
                </div>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <div className="w-10 h-10 rounded-lg bg-blue-50 border border-blue-200 text-blue-700 flex items-center justify-center shrink-0 mt-0.5 shadow-2xs">
                <Activity className="w-5 h-5" />
              </div>
              <div>
                <div className="text-2xl sm:text-3xl font-extrabold text-slate-900 font-mono">
                  500+ <span className="text-blue-700 text-lg">Units</span>
                </div>
                <div className="text-xs text-slate-500 font-medium">
                  Installations Delivered
                </div>
              </div>
            </div>

            <div className="col-span-2 sm:col-span-1 flex items-start gap-3">
              <div className="w-10 h-10 rounded-lg bg-emerald-50 border border-emerald-200 text-emerald-700 flex items-center justify-center shrink-0 mt-0.5 shadow-2xs">
                <ShieldCheck className="w-5 h-5" />
              </div>
              <div>
                <div className="text-2xl sm:text-3xl font-extrabold text-slate-900 font-mono">
                  Pan-India
                </div>
                <div className="text-xs text-slate-500 font-medium">
                  Turnkey & AMC Support
                </div>
              </div>
            </div>

          </motion.div>

        </div>
      </div>
    </section>
  );
};

