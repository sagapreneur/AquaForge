import React from 'react';
import { motion } from 'motion/react';
import { Shield, Wrench, RefreshCw, Activity, PhoneCall, Cpu, CheckCircle2, Clock } from 'lucide-react';
import { SectionHeading } from '../common/SectionHeading';

interface ServiceSupportProps {
  onRequestRFQ: (prefill?: { solutionName?: string }) => void;
  onCursorChange?: (variant: 'default' | 'button' | 'view' | 'rfq' | 'image' | 'hidden', text?: string) => void;
}

export const ServiceSupport: React.FC<ServiceSupportProps> = ({
  onRequestRFQ,
  onCursorChange
}) => {
  const servicePoints = [
    {
      title: 'Comprehensive & Non-Comprehensive AMC',
      desc: 'Scheduled monthly engineering audits, mechanical servicing, and emergency breakdown coverage.',
      icon: Shield
    },
    {
      title: 'Biological Seeding & Culture Stabilization',
      desc: 'Specialized bacterial inoculation for MBBR, SBR, and Anaerobic digesters to achieve rapid COD digestion.',
      icon: Activity
    },
    {
      title: 'Membrane CIP & Autopsy Services',
      desc: 'Chemical Clean-In-Place (CIP) restoration, foulant analysis, and high-pressure test auditing.',
      icon: RefreshCw
    },
    {
      title: 'Plant Retrofits & Capacity Debottlenecking',
      desc: 'Upgrading conventional ASP plants to high-rate MBR/MBBR to double throughput in existing civil footprint.',
      icon: Wrench
    },
    {
      title: 'Genuine Spares & Specialty Chemicals',
      desc: 'Rapid pan-India dispatch of Dow/Lanxess resins, RO membranes, antiscalants, and booster pumps.',
      icon: CheckCircle2
    },
    {
      title: 'Remote SCADA Telemetry Auditing',
      desc: 'Cloud monitoring of flow, pressure drops, conductivity, and CPCB online analyzer uptime.',
      icon: Cpu
    },
    {
      title: '24–48 Hour Emergency Response',
      desc: 'Dedicated field service teams stationed near major industrial hubs for zero-downtime assistance.',
      icon: Clock
    },
    {
      title: 'Operator Training & SOP Standardization',
      desc: 'Hands-on training for plant operators on backwash sequences, chemical dosing, and log recording.',
      icon: PhoneCall
    }
  ];

  return (
    <section className="py-20 lg:py-28 bg-slate-50 border-b border-slate-200 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Heading */}
        <SectionHeading
          badge="Lifecycle Engineering"
          title="After-Sales Service, Spares & Plant AMC Support"
          subtitle="A water treatment plant is a living asset. AquaForge provides 24/7 technical support, preventative maintenance contracts, and genuine spare parts across India."
          align="center"
        />

        {/* 8 Grid items */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {servicePoints.map((item, idx) => {
            const Icon = item.icon;
            return (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.35, delay: idx * 0.05 }}
                className="p-5 rounded-xl bg-white border border-slate-200 hover:border-sky-300 transition-colors flex flex-col justify-between shadow-2xs"
              >
                <div>
                  <div className="w-9 h-9 rounded-lg bg-sky-100 text-sky-700 flex items-center justify-center mb-3.5">
                    <Icon className="w-4 h-4" />
                  </div>
                  <h4 className="text-sm font-bold text-slate-900 font-heading mb-1.5 leading-snug">
                    {item.title}
                  </h4>
                  <p className="text-xs text-slate-600 leading-relaxed">
                    {item.desc}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Service Help Banner */}
        <div className="mt-10 p-6 rounded-xl bg-white border border-slate-200 shadow-2xs flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-xl bg-sky-100 text-sky-700 flex items-center justify-center shrink-0">
              <PhoneCall className="w-6 h-6" />
            </div>
            <div>
              <h4 className="text-base font-bold text-slate-900 font-heading">
                Need an Annual Maintenance Contract (AMC) or Plant Audit?
              </h4>
              <p className="text-xs text-slate-600">
                Our service engineers can audit your existing ETP, STP, or RO plant and submit a performance optimization report.
              </p>
            </div>
          </div>

          <button
            onClick={() => onRequestRFQ({ solutionName: 'Annual Maintenance Contract (AMC) & Plant Audit' })}
            onMouseEnter={() => onCursorChange?.('rfq', 'GET AMC')}
            onMouseLeave={() => onCursorChange?.('default')}
            className="px-6 py-2.5 rounded-lg bg-sky-600 hover:bg-sky-500 text-white font-mono font-bold text-xs uppercase tracking-wider shrink-0 transition-colors shadow-2xs cursor-pointer"
          >
            Enquire for AMC Proposal →
          </button>
        </div>

      </div>
    </section>
  );
};

