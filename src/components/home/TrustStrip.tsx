import React from 'react';
import { Factory } from 'lucide-react';

export const TrustStrip: React.FC = () => {
  // Fictional Indian industrial client enterprise logos/names
  const industrialClients = [
    { name: 'Arvex Industries Ltd.', location: 'Gujarat', segment: 'Specialty Chemicals' },
    { name: 'Nexora Synthetics Ltd.', location: 'Maharashtra', segment: 'Polymers & Dyes' },
    { name: 'Pragati Agro Foods Ltd.', location: 'Punjab', segment: 'Food & Dairy' },
    { name: 'Indus LifeSciences Ltd.', location: 'Telangana', segment: 'Active Pharma' },
    { name: 'Vertex Fabric Mills', location: 'Tamil Nadu', segment: 'Textiles' },
    { name: 'Mahira Auto Components', location: 'Maharashtra', segment: 'Automotive' },
    { name: 'Trishul Paper Mills', location: 'Gujarat', segment: 'Pulp & Packaging' },
    { name: 'Kalyan Thermal Utilities', location: 'Karnataka', segment: 'Power Generation' },
  ];

  return (
    <section className="bg-slate-100/70 border-b border-slate-200 py-8 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-4">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2">
          <div className="text-xs font-mono font-bold uppercase tracking-widest text-slate-700 flex items-center gap-2">
            <Factory className="w-4 h-4 text-sky-700" />
            <span>Trusted by India's Leading Manufacturing & Process Enterprises</span>
          </div>
          <div className="text-[11px] font-mono text-slate-500">
            500+ Engineered Plants Delivered Pan-India
          </div>
        </div>
      </div>

      {/* Marquee Animation */}
      <div className="relative w-full overflow-hidden flex whitespace-nowrap mask-marquee">
        <div className="flex gap-6 items-center animate-marquee">
          {[...industrialClients, ...industrialClients].map((client, idx) => (
            <div
              key={`${client.name}-${idx}`}
              className="inline-flex items-center gap-3 px-5 py-2.5 rounded-lg bg-white border border-slate-200 text-slate-800 hover:border-slate-300 hover:text-slate-900 transition-all shrink-0 select-none shadow-2xs"
            >
              <div className="w-2 h-2 rounded-full bg-sky-600" />
              <div className="flex flex-col">
                <span className="text-xs font-bold font-mono tracking-tight text-slate-900">
                  {client.name}
                </span>
                <span className="text-[10px] text-slate-500 font-mono">
                  {client.segment} • {client.location}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

