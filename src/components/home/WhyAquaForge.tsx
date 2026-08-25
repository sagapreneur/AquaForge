import React from 'react';
import { motion } from 'motion/react';
import { ShieldCheck, Cpu, Droplets, Wrench, Headphones, Layers } from 'lucide-react';
import { SectionHeading } from '../common/SectionHeading';

interface WhyAquaForgeProps {
  onRequestRFQ: () => void;
  onCursorChange?: (variant: 'default' | 'button' | 'view' | 'rfq' | 'image' | 'hidden', text?: string) => void;
}

export const WhyAquaForge: React.FC<WhyAquaForgeProps> = ({
  onRequestRFQ,
  onCursorChange
}) => {
  const pillars = [
    {
      icon: Layers,
      title: 'Chemical & Hydraulic Engineering Depth',
      description: 'We don\'t sell generic catalogs. Every system is mathematically sized for your specific seasonal water chemistry, osmotic gradients, and biological kinetics.',
      tag: 'Custom Sizing'
    },
    {
      icon: Wrench,
      title: 'ASME-Grade In-House Fabrication',
      description: 'Heavy-duty pressure vessels, FRP wound tanks, rubber-lined steel (MSRL), and orbital-welded 316L stainless steel manifolds built to IS 2825 / ASME Section VIII standards.',
      tag: 'Heavy Fabrication'
    },
    {
      icon: Cpu,
      title: 'Intelligent PLC & Cloud Telemetry',
      description: 'Integrated Siemens/Schneider PLC control panels with touchscreen HMIs, automatic fail-safes, energy-saving VFDs, and live CPCB/SPCB portal data integration.',
      tag: 'Automation'
    },
    {
      icon: Droplets,
      title: 'High-Recovery ZLD & Salt Crystallization',
      description: 'Proven track record in difficult hypersaline effluents with Disc Tube RO (120 bar), Falling Film MEE, and Agitated Thin Film Dryers achieving >96% water recycling.',
      tag: 'Zero Discharge'
    },
    {
      icon: Headphones,
      title: 'Pan-India Turnkey Execution & AMC',
      description: 'Factory-trained commissioning engineers, biological seed culturists, and rapid-response spare parts depots stationed across Western, Southern, and Northern industrial hubs.',
      tag: '24/7 Support'
    },
    {
      icon: ShieldCheck,
      title: '100% Consent-To-Operate Compliance',
      description: 'Guaranteed treated effluent parameters designed to satisfy state pollution control board (SPCB) consent conditions and NGT benchmark directives without recurring penalty risks.',
      tag: 'Guaranteed Output'
    }
  ];

  return (
    <section className="py-20 lg:py-28 bg-white border-b border-slate-200 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Heading */}
        <SectionHeading
          badge="The AquaForge Advantage"
          title="Why Leading Industrial Plants Partner With Us"
          subtitle="Combining heavy fabrication discipline, chemical process engineering, and proactive lifecycle service across India."
          align="center"
        />

        {/* 6 Grid Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {pillars.map((item, idx) => {
            const Icon = item.icon;
            return (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: idx * 0.08 }}
                className="p-7 rounded-xl bg-slate-50 border border-slate-200 hover:border-sky-300 hover:bg-white transition-all duration-200 group shadow-2xs flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-5">
                    <div className="w-11 h-11 rounded-lg bg-sky-100 text-sky-700 flex items-center justify-center group-hover:bg-sky-600 group-hover:text-white transition-colors">
                      <Icon className="w-5 h-5" />
                    </div>
                    <span className="text-[10px] font-mono font-bold uppercase tracking-wider px-2.5 py-1 rounded bg-white text-slate-600 border border-slate-200">
                      {item.tag}
                    </span>
                  </div>

                  <h3 className="text-base font-bold text-slate-900 group-hover:text-sky-800 transition-colors font-heading mb-2.5">
                    {item.title}
                  </h3>

                  <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                    {item.description}
                  </p>
                </div>

                <div className="mt-6 pt-4 border-t border-slate-200 flex items-center justify-between text-xs font-mono text-slate-500">
                  <span>Engineered in India</span>
                  <span className="text-sky-700 font-semibold">ISO 9001 Ref</span>
                </div>
              </motion.div>
            );
          })}
        </div>

      </div>
    </section>
  );
};

