import React, { useState } from 'react';
import { motion } from 'motion/react';
import { FlaskConical, Cpu, Layers, Wrench, ShieldCheck, Award, CheckCircle2 } from 'lucide-react';
import { SectionHeading } from '../common/SectionHeading';

interface EngineeringProcessProps {
  onRequestRFQ: () => void;
  onCursorChange?: (variant: 'default' | 'button' | 'view' | 'rfq' | 'image' | 'hidden', text?: string) => void;
}

export const EngineeringProcess: React.FC<EngineeringProcessProps> = ({
  onRequestRFQ,
  onCursorChange
}) => {
  const [activeStep, setActiveStep] = useState<number>(0);

  const steps = [
    {
      number: '01',
      title: 'Water Analysis & Chemistry Mapping',
      icon: FlaskConical,
      timeline: 'Days 1 – 3',
      description: 'Comprehensive evaluation of raw water laboratory reports, seasonal turbidity swings, organic COD/BOD loads, TDS profiles, and target purity standards required by the production process.',
      deliverables: ['Raw Water Quality Assessment', 'Flux & Osmotic Pressure Modelling', 'Pretreatment Feasibility Report']
    },
    {
      number: '02',
      title: 'Process Sizing & Hydraulic Engineering',
      icon: Layers,
      timeline: 'Days 4 – 10',
      description: 'Calculation of hydraulic retention times (HRT), membrane staging configurations, biological kinetic models (MBBR/MBR), chemical dosing rates, and detailed Piping & Instrumentation Diagrams (P&ID).',
      deliverables: ['Approved P&ID Schematics', 'Mass Balance & Recovery Calculations', '3D General Arrangement (GA) Drawings']
    },
    {
      number: '03',
      title: 'Vessel Fabrication & Skid Assembly',
      icon: Wrench,
      timeline: 'Weeks 2 – 5',
      description: 'Heavy-duty manufacturing of pressure vessels (FRP / MSRL / SS 316L) to ASME Section VIII codes, precision laser-cut structural skid frames, and high-pressure manifold piping.',
      deliverables: ['Hydrostatic Pressure Test Certificates', 'Rubber Lining Spark Testing (IS 4682)', 'Dimensional Inspection Logs']
    },
    {
      number: '04',
      title: 'Automation & Electrical Integration',
      icon: Cpu,
      timeline: 'Weeks 4 – 6',
      description: 'Custom programming of Siemens/Schneider PLC systems, responsive HMI touchscreens, VFD pump motor controls, and cloud telemetry gateways for live CPCB/SPCB portal compliance.',
      deliverables: ['PLC Ladder Logic & SCADA Screens', 'MCC Panel Factory Acceptance Test (FAT)', 'Fail-Safe Interlock Verification']
    },
    {
      number: '05',
      title: 'On-Site Erection & Civil Supervision',
      icon: ShieldCheck,
      timeline: 'Weeks 6 – 8',
      description: 'Skilled on-site deployment team manages skid positioning, interconnecting piping, chemical dosing lines, aeration diffuser grid placement, and electrical terminations.',
      deliverables: ['Piping Alignment & Pressure Testing', 'Tank Water-Tightness Certification', 'Electrical Megger & Earthing Reports']
    },
    {
      number: '06',
      title: 'Commissioning, Seeding & Handover',
      icon: Award,
      timeline: 'Weeks 8 – 10',
      description: 'Stepwise dry testing, hydraulic wet runs, biological bacterial culture seeding for ETP/STP, membrane startup, operator SOP training, and formal regulatory compliance sign-off.',
      deliverables: ['Treated Water Lab Compliance Report', 'Complete Operation & Maintenance (O&M) Manual', 'Staff Training & Handover Dossier']
    }
  ];

  return (
    <section className="py-20 lg:py-28 bg-white border-b border-slate-200 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Heading */}
        <SectionHeading
          badge="Execution Methodology"
          title="From Raw Water Lab Audit to Turnkey Handover"
          subtitle="Our rigorous 6-stage engineering lifecycle guarantees precise recovery yields, unyielding vessel durability, and seamless regulatory compliance."
          align="center"
        />

        {/* Step Selector Tabs (Desktop) */}
        <div className="hidden lg:grid grid-cols-6 gap-2 mb-8 bg-slate-100 p-2 rounded-xl border border-slate-200">
          {steps.map((s, idx) => {
            const Icon = s.icon;
            const isActive = activeStep === idx;
            return (
              <button
                key={s.number}
                onClick={() => setActiveStep(idx)}
                onMouseEnter={() => onCursorChange?.('button')}
                onMouseLeave={() => onCursorChange?.('default')}
                className={`p-3.5 rounded-lg text-left transition-all duration-200 cursor-pointer flex flex-col justify-between ${
                  isActive
                    ? 'bg-white text-slate-900 shadow-2xs border border-sky-500/50'
                    : 'text-slate-600 hover:text-slate-900 hover:bg-slate-200/60'
                }`}
              >
                <div className="flex items-center justify-between mb-2">
                  <span className={`font-mono text-xs font-bold ${isActive ? 'text-sky-700' : 'text-slate-500'}`}>
                    STEP {s.number}
                  </span>
                  <Icon className={`w-4 h-4 ${isActive ? 'text-sky-700' : 'text-slate-400'}`} />
                </div>
                <div className="text-xs font-semibold truncate">
                  {s.title.split(' ')[0]} {s.title.split(' ')[1]}
                </div>
              </button>
            );
          })}
        </div>

        {/* Active Step Detailed Card */}
        <div className="rounded-xl bg-slate-50 border border-slate-200 p-6 sm:p-10 shadow-2xs relative overflow-hidden">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            
            {/* Left Info */}
            <div className="lg:col-span-7 space-y-5">
              <div className="flex items-center gap-3">
                <span className="text-2xl sm:text-3xl font-mono font-black text-sky-700">
                  {steps[activeStep].number}
                </span>
                <span className="text-xs font-mono font-bold uppercase tracking-wider px-3 py-1 rounded bg-sky-100 text-sky-800 border border-sky-200">
                  {steps[activeStep].timeline}
                </span>
              </div>

              <h3 className="text-2xl sm:text-3xl font-extrabold text-slate-900 font-heading">
                {steps[activeStep].title}
              </h3>

              <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                {steps[activeStep].description}
              </p>

              <div className="pt-2">
                <div className="text-xs font-mono font-bold uppercase text-slate-700 mb-2">
                  Key Engineering Deliverables:
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {steps[activeStep].deliverables.map((del, dIdx) => (
                    <div key={dIdx} className="flex items-center gap-2 text-xs font-medium text-slate-800">
                      <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                      <span>{del}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="pt-4 flex items-center gap-3">
                <button
                  onClick={onRequestRFQ}
                  onMouseEnter={() => onCursorChange?.('rfq', 'GET RFQ')}
                  onMouseLeave={() => onCursorChange?.('default')}
                  className="px-6 py-2.5 rounded-lg bg-sky-600 hover:bg-sky-500 text-white font-bold text-xs uppercase tracking-wider font-mono shadow-2xs cursor-pointer transition-colors"
                >
                  Start Phase 1 Lab Evaluation →
                </button>
              </div>
            </div>

            {/* Right Graphic Representation */}
            <div className="lg:col-span-5 flex flex-col justify-center">
              <div className="p-6 rounded-xl bg-white border border-slate-200 space-y-4 font-mono text-xs text-slate-700 shadow-2xs">
                <div className="flex items-center justify-between pb-3 border-b border-slate-100 text-slate-500">
                  <span>STAGE GATE VALIDATION</span>
                  <span className="text-emerald-700 flex items-center gap-1 font-bold">
                    <span className="w-2 h-2 rounded-full bg-emerald-600"></span>
                    ACTIVE PROTOCOL
                  </span>
                </div>
                
                <div className="space-y-2">
                  <div className="flex justify-between">
                    <span className="text-slate-500">Quality Standard:</span>
                    <span className="text-slate-900 font-medium">ISO 9001 / IS 2825</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-500">Documentation:</span>
                    <span className="text-slate-900 font-medium">Full Traceability Pack</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-500">Supervision:</span>
                    <span className="text-sky-800 font-medium">Lead Project Engineer</span>
                  </div>
                </div>

                <div className="p-3 rounded bg-slate-50 border border-slate-200 text-[11px] text-slate-600">
                  "Every AquaForge installation proceeds through mandatory hydrostatic and FAT quality gates prior to site delivery."
                </div>
              </div>
            </div>

          </div>
        </div>

        {/* Mobile Steps Carousel / Accordion */}
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 mt-4 lg:hidden">
          {steps.map((s, idx) => (
            <button
              key={s.number}
              onClick={() => setActiveStep(idx)}
              className={`p-2.5 rounded-lg text-xs font-mono text-center font-bold ${
                activeStep === idx
                  ? 'bg-sky-600 text-white'
                  : 'bg-slate-100 text-slate-700 border border-slate-200'
              }`}
            >
              Phase {s.number}
            </button>
          ))}
        </div>

      </div>
    </section>
  );
};

