import React from 'react';
import { Droplets, Phone, Mail, MapPin, ArrowUpRight, Shield, Award, CheckCircle2 } from 'lucide-react';
import { SOLUTIONS } from '../../data/solutions';

interface FooterProps {
  onNavigate: (path: string) => void;
  onRequestRFQ: () => void;
  onCursorChange?: (variant: 'default' | 'button' | 'view' | 'rfq' | 'image' | 'hidden', text?: string) => void;
}

export const Footer: React.FC<FooterProps> = ({
  onNavigate,
  onRequestRFQ,
  onCursorChange
}) => {
  return (
    <footer id="main-footer" className="bg-slate-900 text-slate-300 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-12 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 lg:gap-8 pb-12 border-b border-slate-800">
          
          {/* Col 1: Brand & Overview */}
          <div className="lg:col-span-2 space-y-4">
            <div
              onClick={() => onNavigate('/')}
              className="flex items-center gap-3 cursor-pointer group inline-flex"
            >
              <div className="w-10 h-10 rounded-lg bg-sky-600 flex items-center justify-center shadow-xs">
                <Droplets className="w-5 h-5 text-white" />
              </div>
              <span className="text-2xl font-black tracking-tight text-white font-heading">
                Aqua<span className="text-sky-400">Forge</span>
              </span>
            </div>
            
            <p className="text-sm text-slate-400 leading-relaxed max-w-sm">
              Engineering high-performance industrial water treatment plants, effluent treatment plants (ETP), sewage treatment plants (STP), and Zero Liquid Discharge (ZLD) systems for manufacturing industries across India.
            </p>

            <div className="pt-2 space-y-2 text-xs font-mono text-slate-300">
              <div className="flex items-center gap-2">
                <MapPin className="w-4 h-4 text-sky-400 shrink-0" />
                <span>Pan-India Fabrication & Engineering Hubs</span>
              </div>
              <div className="flex items-center gap-2">
                <Phone className="w-4 h-4 text-sky-400 shrink-0" />
                <span>+91 (022) 4892 XXXX / +91 98200 XXXXX</span>
              </div>
              <div className="flex items-center gap-2">
                <Mail className="w-4 h-4 text-sky-400 shrink-0" />
                <span>engineering@aquaforge.example</span>
              </div>
            </div>

            <div className="pt-2 flex items-center gap-2">
              <button
                onClick={() => onRequestRFQ()}
                onMouseEnter={() => onCursorChange?.('rfq', 'GET RFQ')}
                onMouseLeave={() => onCursorChange?.('default')}
                className="px-4 py-2 text-xs font-bold font-mono uppercase tracking-wider rounded bg-sky-600 text-white hover:bg-sky-500 transition-colors cursor-pointer"
              >
                Instant RFQ Dispatch →
              </button>
            </div>
          </div>

          {/* Col 2: Solutions */}
          <div className="space-y-3">
            <h4 className="text-sm font-bold text-white uppercase tracking-wider font-mono">
              Solutions
            </h4>
            <ul className="space-y-2 text-sm">
              {SOLUTIONS.map((sol) => (
                <li key={sol.id}>
                  <button
                    onClick={() => onNavigate(`/solutions/${sol.id}`)}
                    className="hover:text-sky-400 transition-colors text-left flex items-center gap-1.5 group text-slate-300"
                  >
                    <span className="font-mono text-xs text-sky-400 font-bold">{sol.code}</span>
                    <span className="group-hover:translate-x-0.5 transition-transform truncate">{sol.name.split(' ')[0]} {sol.name.split(' ')[1]}</span>
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 3: Products & Equipment */}
          <div className="space-y-3">
            <h4 className="text-sm font-bold text-white uppercase tracking-wider font-mono">
              Equipment
            </h4>
            <ul className="space-y-2 text-sm text-slate-300">
              <li>
                <button onClick={() => onNavigate('/products')} className="hover:text-sky-400 transition-colors text-left">
                  Reverse Osmosis (RO) Skids
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('/products')} className="hover:text-sky-400 transition-colors text-left">
                  Packaged MBBR & SBR Plants
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('/products')} className="hover:text-sky-400 transition-colors text-left">
                  Membrane Bioreactors (MBR)
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('/products')} className="hover:text-sky-400 transition-colors text-left">
                  Ultrafiltration (UF) Systems
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('/products')} className="hover:text-sky-400 transition-colors text-left">
                  Multi-Grade & Carbon Filters
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('/products')} className="hover:text-sky-400 transition-colors text-left">
                  Two-Bed DM & EDI Skids
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('/products')} className="hover:text-sky-400 transition-colors text-left">
                  ZLD Evaporators & ATFD
                </button>
              </li>
            </ul>
          </div>

          {/* Col 4: Quick Links & Hubs */}
          <div className="space-y-3">
            <h4 className="text-sm font-bold text-white uppercase tracking-wider font-mono">
              Company & Hubs
            </h4>
            <ul className="space-y-2 text-sm text-slate-300">
              <li>
                <button onClick={() => onNavigate('/about')} className="hover:text-sky-400 transition-colors">
                  About AquaForge
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('/industries')} className="hover:text-sky-400 transition-colors">
                  Industries We Serve
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('/projects')} className="hover:text-sky-400 transition-colors">
                  Selected Installations
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('/resources')} className="hover:text-sky-400 transition-colors">
                  Technical Resources
                </button>
              </li>
              <li>
                <button onClick={() => onRequestRFQ()} className="hover:text-sky-400 transition-colors">
                  Request RFQ
                </button>
              </li>
            </ul>

            <div className="pt-2">
              <div className="text-[11px] font-mono font-bold text-slate-400 uppercase">Service Hubs:</div>
              <div className="text-xs text-slate-400 mt-1">
                Mumbai • Ahmedabad • Bengaluru • Hyderabad • Delhi NCR • Chennai
              </div>
            </div>
          </div>

        </div>

        {/* Compliance & Certification Statement */}
        <div className="pt-6 pb-6 border-b border-slate-800 grid grid-cols-1 md:grid-cols-3 gap-4 text-xs">
          <div className="flex items-start gap-2 text-slate-400">
            <Shield className="w-4 h-4 text-sky-400 shrink-0 mt-0.5" />
            <div>
              <span className="font-semibold text-slate-200">Standards Framework:</span> All equipment engineered with reference to ISO 9001:2015, ISO 14001:2015, and ISO 45001:2018.
            </div>
          </div>
          <div className="flex items-start gap-2 text-slate-400">
            <Award className="w-4 h-4 text-sky-400 shrink-0 mt-0.5" />
            <div>
              <span className="font-semibold text-slate-200">Engineering Standards:</span> Fabricated per BIS IS 10500:2012 purity norms & IS 2825 / ASME Sec VIII unfired pressure vessel codes.
            </div>
          </div>
          <div className="flex items-start gap-2 text-slate-400">
            <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
            <div>
              <span className="font-semibold text-slate-200">Pollution Board Norms:</span> Sized to guarantee compliance with CPCB industrial effluent standards and SPCB ZLD mandates.
            </div>
          </div>
        </div>

        {/* Copyright & Disclaimer */}
        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between text-xs text-slate-500 gap-3">
          <div>
            © {new Date().getFullYear()} AquaForge Engineering India. All rights reserved.
          </div>
          <div className="text-slate-400 font-mono text-[11px]">
            Designed for Industrial Scale • Engineered in India
          </div>
        </div>
      </div>
    </footer>
  );
};

