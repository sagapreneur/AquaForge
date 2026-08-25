import React, { useState } from 'react';
import { motion } from 'motion/react';
import { MapPin, ArrowRight, ChevronRight } from 'lucide-react';
import { SectionHeading } from '../common/SectionHeading';
import { PROJECTS } from '../../data/projects';

interface ProjectsSectionProps {
  onNavigateToProjects: () => void;
  onRequestRFQ: () => void;
  onCursorChange?: (variant: 'default' | 'button' | 'view' | 'rfq' | 'image' | 'hidden', text?: string) => void;
}

export const ProjectsSection: React.FC<ProjectsSectionProps> = ({
  onNavigateToProjects,
  onRequestRFQ,
  onCursorChange
}) => {
  const [selectedIndustryFilter] = useState<string>('All');

  const filteredProjects = selectedIndustryFilter === 'All'
    ? PROJECTS.slice(0, 4)
    : PROJECTS.filter(p => p.industry.toLowerCase().includes(selectedIndustryFilter.toLowerCase())).slice(0, 4);

  return (
    <section id="projects-section" className="py-20 lg:py-28 bg-slate-50 border-b border-slate-200 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Heading */}
        <SectionHeading
          badge="Proven Field Performance"
          title="Selected Turnkey Installations & Case Studies"
          subtitle="Real-world engineering data from active installations operating across India's premier industrial estates and manufacturing corridors."
          align="center"
        />

        {/* 4 Cards Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {filteredProjects.map((project, idx) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.45, delay: idx * 0.1 }}
              className="rounded-xl bg-white border border-slate-200 hover:border-sky-300 transition-all overflow-hidden flex flex-col justify-between shadow-2xs hover:shadow-md group"
            >
              {/* Top Banner with Image & Metrics */}
              <div className="relative h-56 w-full overflow-hidden">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                />
                
                {/* Location Badge */}
                <div className="absolute top-4 left-4 inline-flex items-center gap-1.5 px-3 py-1 rounded bg-white/95 text-slate-800 font-mono text-xs font-semibold border border-slate-200 shadow-2xs">
                  <MapPin className="w-3.5 h-3.5 text-sky-700" />
                  <span>{project.location}</span>
                </div>

                {/* Capacity Pill */}
                <div className="absolute top-4 right-4 px-3 py-1 rounded bg-sky-600 text-white font-mono text-xs font-bold shadow-2xs">
                  {project.capacity}
                </div>

                {/* Bottom Overlay Info */}
                <div className="absolute bottom-4 left-4 right-4 bg-white/95 backdrop-blur-xs p-3 rounded border border-slate-200">
                  <span className="text-xs font-mono text-slate-500 uppercase tracking-wider block mb-0.5">
                    {project.industry} • Year {project.year}
                  </span>
                  <h3 className="text-base font-bold text-slate-900 font-heading leading-tight truncate">
                    {project.title}
                  </h3>
                </div>
              </div>

              {/* Body Info */}
              <div className="p-6 space-y-4">
                
                {/* Challenge & Solution */}
                <div className="space-y-2">
                  <p className="text-xs text-slate-700 leading-relaxed">
                    <strong className="text-sky-800 font-mono">Architecture:</strong> {project.technology}
                  </p>
                  <p className="text-xs text-slate-600 leading-relaxed line-clamp-2">
                    {project.challenge}
                  </p>
                </div>

                {/* Key Metrics Strip */}
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 pt-3 border-t border-slate-100">
                  {project.keyMetrics.map((m, mIdx) => (
                    <div key={mIdx} className="p-2 rounded bg-slate-50 border border-slate-200 text-center">
                      <div className="text-xs font-mono font-bold text-sky-800">
                        {m.value}
                      </div>
                      <div className="text-[10px] text-slate-500 truncate">
                        {m.label}
                      </div>
                    </div>
                  ))}
                </div>

                {/* Footer Action */}
                <div className="pt-3 border-t border-slate-100 flex items-center justify-between">
                  <span className="text-[11px] font-mono text-slate-500">
                    Compliant with SPCB / CPCB discharge consents
                  </span>
                  <button
                    onClick={onRequestRFQ}
                    onMouseEnter={() => onCursorChange?.('rfq', 'GET RFQ')}
                    onMouseLeave={() => onCursorChange?.('default')}
                    className="text-xs font-mono font-bold uppercase text-sky-700 hover:text-sky-900 flex items-center gap-1 transition-colors cursor-pointer"
                  >
                    <span>Request Similar Plant RFQ</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>

              </div>
            </motion.div>
          ))}
        </div>

        {/* Explore All Projects CTA */}
        <div className="mt-12 text-center">
          <button
            onClick={onNavigateToProjects}
            onMouseEnter={() => onCursorChange?.('button')}
            onMouseLeave={() => onCursorChange?.('default')}
            className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-white border border-slate-300 hover:border-sky-600 text-slate-800 hover:text-sky-800 text-sm font-semibold transition-all cursor-pointer shadow-2xs"
          >
            <span>View All 8+ Detailed Case Studies & Process Schematics</span>
            <ChevronRight className="w-4 h-4 text-sky-600" />
          </button>
        </div>

      </div>
    </section>
  );
};

