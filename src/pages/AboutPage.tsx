import React from 'react';
import { motion } from 'motion/react';
import { Shield, Award, MapPin, ArrowRight } from 'lucide-react';
import { SectionHeading } from '../components/common/SectionHeading';

interface AboutPageProps {
  onNavigate: (path: string) => void;
  onRequestRFQ: () => void;
  onCursorChange?: (variant: 'default' | 'button' | 'view' | 'rfq' | 'image' | 'hidden', text?: string) => void;
}

export const AboutPage: React.FC<AboutPageProps> = ({
  onRequestRFQ
}) => {
  const hubs = [
    { city: 'Ahmedabad (HQ & Heavy Works)', state: 'Gujarat', area: 'GIDC Vatva, 45,000 sq ft' },
    { city: 'Pune (Western Hub & Automation)', state: 'Maharashtra', area: 'Bhosari MIDC, 35,000 sq ft' },
    { city: 'Hyderabad (Pharma Division)', state: 'Telangana', area: 'Balanagar Industrial Estate' },
    { city: 'Chennai (Desal & Coastal Works)', state: 'Tamil Nadu', area: 'Ambattur Industrial Estate' },
    { city: 'Bengaluru (R&D & Membrane Lab)', state: 'Karnataka', area: 'Peenya Industrial Area' },
    { city: 'Delhi NCR (Northern Support)', state: 'Haryana', area: 'IMT Manesar' },
    { city: 'Surat (Textile ZLD Depot)', state: 'Gujarat', area: 'Pandesara GIDC' }
  ];

  const certifications = [
    { code: 'ISO 9001:2015', label: 'Quality Management Systems for Pressure Vessels & Water Equipment' },
    { code: 'ISO 14001:2015', label: 'Environmental Management Systems for Wastewater Treatment' },
    { code: 'ASME Section VIII Div 1', label: 'Pressure Vessel Design & Radiographic Welding Standards' },
    { code: 'IS 2825 / IS 10500', label: 'Indian Code for Unfired Pressure Vessels & Potable Water Standards' },
    { code: 'CE Marking', label: 'Conformity for Export-Grade Industrial RO & Filtration Skids' },
    { code: 'IEC 61439', label: 'Low-Voltage Switchgear and PLC Control Assembly Verification' }
  ];

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 pt-28 pb-20">
      
      {/* Header Banner */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-12">
        <div className="p-8 sm:p-12 rounded-2xl bg-white border border-slate-200 relative overflow-hidden shadow-2xs">
          <div className="relative z-10 max-w-3xl">
            <div className="inline-flex items-center gap-2 text-xs font-mono font-bold uppercase tracking-wider text-sky-800 mb-3 px-3 py-1 rounded-full bg-sky-50 border border-sky-200">
              <Shield className="w-3.5 h-3.5 text-sky-600" />
              <span>Engineering Heritage Since 1999</span>
            </div>
            <h1 className="text-3xl sm:text-5xl font-black text-slate-900 font-heading tracking-tight">
              About AquaForge Engineering
            </h1>
            <p className="mt-4 text-sm sm:text-base text-slate-600 leading-relaxed">
              India's premier designer and turnkey manufacturer of heavy industrial water treatment plants, high-rate biological wastewater systems, and Zero Liquid Discharge (ZLD) crystallizers.
            </p>
          </div>
        </div>
      </div>

      {/* Main Story & Statistics */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          
          <div className="lg:col-span-7 space-y-6">
            <div className="text-xs font-mono font-bold uppercase text-sky-800">
              Our Core Philosophy
            </div>
            <h2 className="text-2xl sm:text-4xl font-extrabold text-slate-900 font-heading leading-tight">
              Heavy Fabrication Discipline Meets Precision Process Chemistry
            </h2>
            <p className="text-sm text-slate-600 leading-relaxed">
              Founded by process chemical engineers and fabrication specialists, AquaForge was built on a single premise: industrial water treatment is not an off-the-shelf catalog commodity. Every plant must be mathematically customized for the client's raw water seasonal variance, hydraulic load dynamics, and strict pollution control board compliance mandates.
            </p>
            <p className="text-sm text-slate-600 leading-relaxed">
              With dual state-of-the-art manufacturing facilities in Gujarat and Maharashtra totaling 80,000+ square feet of shop floor, we carry out 100% of vessel rolling, submerged arc welding, rubber lining, orbital stainless steel piping, and PLC control panel wiring in-house.
            </p>

            <div className="grid grid-cols-3 gap-4 pt-4 border-t border-slate-200 font-mono">
              <div className="p-4 rounded-xl bg-white border border-slate-200 text-center shadow-2xs">
                <div className="text-2xl sm:text-3xl font-black text-sky-800">500+</div>
                <div className="text-[11px] text-slate-500 mt-1">Turnkey Plants</div>
              </div>
              <div className="p-4 rounded-xl bg-white border border-slate-200 text-center shadow-2xs">
                <div className="text-2xl sm:text-3xl font-black text-sky-800">80,000+</div>
                <div className="text-[11px] text-slate-500 mt-1">Sq Ft Shop Floor</div>
              </div>
              <div className="p-4 rounded-xl bg-white border border-slate-200 text-center shadow-2xs">
                <div className="text-2xl sm:text-3xl font-black text-sky-800">96.8%</div>
                <div className="text-[11px] text-slate-500 mt-1">Client Retention</div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-5 relative">
            <div className="rounded-2xl overflow-hidden border border-slate-200 shadow-2xs">
              <img
                src="https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&w=1200&q=80"
                alt="AquaForge Engineering Facility"
                className="w-full h-96 object-cover"
              />
            </div>
            <div className="absolute -bottom-6 -left-6 p-4 rounded-xl bg-white border border-slate-200 text-xs font-mono shadow-md hidden sm:block">
              <div className="text-sky-800 font-bold">GIDC Vatva Works #1</div>
              <div className="text-slate-500">ISO 9001 & ASME Pressure Vessel Fabrication</div>
            </div>
          </div>

        </div>
      </div>

      {/* Fabrication & Quality Standards Grid */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-16">
        <SectionHeading
          badge="Manufacturing Standards"
          title="Engineering Codes & Quality Benchmarks"
          subtitle="All pressure vessels, membrane housings, piping manifolds, and electrical panels adhere to national and international engineering standards."
          align="left"
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {certifications.map((cert, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.35, delay: idx * 0.05 }}
              className="p-6 rounded-2xl bg-white border border-slate-200 hover:border-sky-300 transition-colors space-y-2 shadow-2xs"
            >
              <div className="w-10 h-10 rounded-lg bg-sky-50 text-sky-700 border border-sky-200 flex items-center justify-center font-mono font-bold text-xs mb-3">
                <Award className="w-5 h-5" />
              </div>
              <h3 className="text-base font-bold text-sky-800 font-mono">
                {cert.code}
              </h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                {cert.label}
              </p>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Pan-India Footprint */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-16">
        <SectionHeading
          badge="Service Infrastructure"
          title="Pan-India Works & Regional Service Hubs"
          subtitle="Stationed near major industrial zones to ensure prompt on-site commissioning, biological plant seeding, and 24–48 hr emergency breakdown response."
          align="left"
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
          {hubs.map((hub, idx) => (
            <div
              key={idx}
              className="p-5 rounded-xl bg-white border border-slate-200 space-y-2 shadow-2xs"
            >
              <div className="flex items-center gap-2 text-sky-800 font-mono text-xs font-bold">
                <MapPin className="w-4 h-4 text-sky-600" />
                <span>{hub.city}</span>
              </div>
              <div className="text-xs font-semibold text-slate-900">
                {hub.state}
              </div>
              <div className="text-xs text-slate-500">
                {hub.area}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Compliance Note Card */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-12">
        <div className="p-6 rounded-2xl bg-white border border-slate-200 text-xs text-slate-600 space-y-2 shadow-2xs">
          <div className="font-bold text-slate-800 font-mono flex items-center gap-2">
            <Shield className="w-4 h-4 text-sky-600" />
            <span>Fictional Portfolio Brand Notice:</span>
          </div>
          <p>
            AquaForge is a conceptual, fictional B2B industrial engineering portfolio project demonstrating full-stack technical design, process sizing workflows, and product catalog presentation for industrial water treatment in India. Standards (ISO, ASME, IS, IEC) and locations are presented for realistic engineering architectural context.
          </p>
        </div>
      </div>

      {/* Bottom CTA */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <button
          onClick={onRequestRFQ}
          className="px-8 py-3.5 rounded-xl bg-sky-600 hover:bg-sky-500 text-white font-mono font-bold text-xs uppercase tracking-wider inline-flex items-center gap-2 shadow-2xs transition-colors cursor-pointer"
        >
          <span>Initiate Technical Project Dialogue</span>
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>

    </div>
  );
};

