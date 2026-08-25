import React from 'react';
import { ArrowRight, Phone, CheckCircle2, Droplets } from 'lucide-react';
import { MagneticButton } from '../common/MagneticButton';

interface FinalCTAProps {
  onRequestRFQ: () => void;
  onCursorChange?: (variant: 'default' | 'button' | 'view' | 'rfq' | 'image' | 'hidden', text?: string) => void;
}

export const FinalCTA: React.FC<FinalCTAProps> = ({
  onRequestRFQ,
  onCursorChange
}) => {
  return (
    <section className="py-20 lg:py-28 bg-slate-100 border-b border-slate-200 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="relative rounded-2xl bg-white border border-slate-300 p-8 sm:p-12 lg:p-16 shadow-sm overflow-hidden text-center max-w-5xl mx-auto">
          
          {/* Top Accent Line */}
          <div className="absolute top-0 inset-x-0 h-1 bg-sky-600" />

          {/* Eyebrow badge */}
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-sky-50 border border-sky-200 text-sky-800 text-xs font-mono font-bold tracking-wider uppercase mb-6 shadow-2xs">
            <Droplets className="w-3.5 h-3.5 text-sky-600" />
            <span>Industrial Project Enquiries</span>
          </div>

          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-slate-900 font-heading tracking-tight leading-tight max-w-3xl mx-auto">
            Ready to Engineer Your Next Water or Wastewater Treatment Plant?
          </h2>

          <p className="mt-5 text-sm sm:text-base text-slate-600 max-w-2xl mx-auto leading-relaxed">
            Submit your raw water chemistry or effluent parameters. Our process engineering team will deliver a customized sizing calculation, preliminary P&ID, and detailed techno-commercial quotation within 24–48 hours.
          </p>

          {/* Action CTAs */}
          <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-4">
            <MagneticButton
              variant="primary"
              size="lg"
              onClick={onRequestRFQ}
              onMouseEnter={() => onCursorChange?.('rfq', 'GET RFQ')}
              onMouseLeave={() => onCursorChange?.('default')}
              className="shadow-md shadow-sky-900/10 w-full sm:w-auto"
            >
              <span>Submit RFQ Requirement</span>
              <ArrowRight className="w-5 h-5" />
            </MagneticButton>

            <button
              onClick={onRequestRFQ}
              onMouseEnter={() => onCursorChange?.('button')}
              onMouseLeave={() => onCursorChange?.('default')}
              className="px-6 py-3.5 rounded-lg bg-slate-50 hover:bg-slate-100 text-slate-800 border border-slate-300 text-sm font-semibold flex items-center justify-center gap-2 transition-colors w-full sm:w-auto cursor-pointer"
            >
              <Phone className="w-4 h-4 text-sky-700" />
              <span>Talk to Lead Application Engineer</span>
            </button>
          </div>

          {/* Trust points */}
          <div className="mt-10 pt-8 border-t border-slate-200 flex flex-wrap items-center justify-center gap-6 sm:gap-10 text-xs font-mono text-slate-600">
            <div className="flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-emerald-600" />
              <span>Guaranteed SPCB / CPCB Compliance</span>
            </div>
            <div className="flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-emerald-600" />
              <span>24–48 Hour Engineering SLA</span>
            </div>
            <div className="flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-emerald-600" />
              <span>Pan-India Turnkey Delivery</span>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

