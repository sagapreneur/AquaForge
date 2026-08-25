import React from 'react';
import { motion } from 'motion/react';
import { ShieldCheck, Award, Scale } from 'lucide-react';
import { COMPLIANCE_FRAMEWORK, TECHNICAL_STANDARDS } from '../../data/standards';

interface CertificateStripProps {
  onNavigate?: (path: string) => void;
}

export const CertificateStrip: React.FC<CertificateStripProps> = () => {
  return (
    <section className="py-14 bg-white border-b border-slate-200 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-8 gap-4">
          <div>
            <div className="inline-flex items-center gap-2 text-xs font-mono font-bold uppercase tracking-wider text-sky-800 mb-2">
              <ShieldCheck className="w-4 h-4" />
              <span>Standards & Compliance Framework</span>
            </div>
            <h3 className="text-2xl sm:text-3xl font-extrabold text-slate-900 font-heading">
              Engineered to National & International Standards
            </h3>
          </div>
          <p className="text-xs sm:text-sm text-slate-600 max-w-md font-sans">
            Our engineering, vessel fabrication, and water quality protocols are designed with reference to recognized global and Indian regulatory bodies.
          </p>
        </div>

        {/* 4 Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {COMPLIANCE_FRAMEWORK.map((item, idx) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: idx * 0.1 }}
              className="p-5 rounded-xl bg-slate-50 border border-slate-200 hover:border-sky-300 transition-all shadow-2xs group flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between mb-3">
                  <span className="text-[10px] font-mono font-bold uppercase tracking-widest px-2 py-0.5 rounded bg-sky-100 text-sky-800 border border-sky-200">
                    {item.badge}
                  </span>
                  <Award className="w-4 h-4 text-slate-400 group-hover:text-sky-700 transition-colors" />
                </div>
                <h4 className="text-base font-bold text-slate-900 group-hover:text-sky-800 transition-colors font-heading mb-1.5">
                  {item.title}
                </h4>
                <p className="text-xs text-slate-600 leading-relaxed">
                  {item.description}
                </p>
              </div>

              <div className="mt-4 pt-3 border-t border-slate-200 text-[11px] font-mono text-slate-500 flex items-center justify-between">
                <span>{item.organization}</span>
                <span className="text-sky-700 font-semibold">Referenced</span>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Technical Standards Bar */}
        <div className="mt-6 p-4 rounded-xl bg-slate-100 border border-slate-200 flex flex-wrap items-center justify-between gap-4 text-xs font-mono text-slate-600">
          <div className="flex items-center gap-2">
            <Scale className="w-4 h-4 text-sky-700 shrink-0" />
            <span className="text-slate-800 font-semibold">Technical Standards Referenced:</span>
          </div>
          <div className="flex flex-wrap items-center gap-3 text-slate-600">
            {TECHNICAL_STANDARDS.map((std, idx) => (
              <span key={idx} className="hover:text-slate-900 transition-colors">
                <strong className="text-slate-800">{std.code}:</strong> {std.name}
                {idx < TECHNICAL_STANDARDS.length - 1 && <span className="text-slate-300 ml-3">•</span>}
              </span>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
};

