import React, { useState } from 'react';
import { motion } from 'motion/react';
import { MapPin, Activity, CheckCircle2, ArrowRight } from 'lucide-react';
import { PROJECTS } from '../data/projects';

interface ProjectsPageProps {
  onRequestRFQ: (prefill?: { solutionName?: string }) => void;
  onCursorChange?: (variant: 'default' | 'button' | 'view' | 'rfq' | 'image' | 'hidden', text?: string) => void;
}

export const ProjectsPage: React.FC<ProjectsPageProps> = ({
  onRequestRFQ,
  onCursorChange
}) => {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');

  const categories = ['All', 'Textile', 'Sewage / Township', 'Pharma', 'Chemical', 'Food', 'Hospital', 'Power', 'Automotive'];

  const filteredProjects = selectedCategory === 'All'
    ? PROJECTS
    : PROJECTS.filter(p => p.industry.toLowerCase().includes(selectedCategory.toLowerCase()));

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 pt-28 pb-20">
      
      {/* Header Banner */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-10">
        <div className="p-8 sm:p-12 rounded-2xl bg-white border border-slate-200 relative overflow-hidden shadow-2xs">
          <div className="relative z-10 max-w-3xl">
            <div className="inline-flex items-center gap-2 text-xs font-mono font-bold uppercase tracking-wider text-sky-800 mb-3 px-3 py-1 rounded-full bg-sky-50 border border-sky-200">
              <Activity className="w-3.5 h-3.5 text-sky-600" />
              <span>Proven Field Performance</span>
            </div>
            <h1 className="text-3xl sm:text-5xl font-black text-slate-900 font-heading tracking-tight">
              Selected Installations & Case Studies
            </h1>
            <p className="mt-4 text-sm sm:text-base text-slate-600 leading-relaxed">
              Explore 8+ turnkey industrial water treatment, high-rate biological ETP, and Zero Liquid Discharge (ZLD) installations operating across India's premier manufacturing corridors.
            </p>
          </div>
        </div>
      </div>

      {/* Filter Tabs */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-10">
        <div className="flex items-center gap-2 overflow-x-auto pb-2 no-scrollbar">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-4 py-2 text-xs font-mono font-bold uppercase rounded-xl transition-all whitespace-nowrap cursor-pointer ${
                selectedCategory === cat
                  ? 'bg-sky-600 text-white shadow-2xs'
                  : 'bg-white text-slate-600 hover:text-slate-900 border border-slate-200 shadow-2xs'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Projects List */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        {filteredProjects.map((project, idx) => (
          <motion.div
            key={project.id}
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: idx * 0.05 }}
            className="rounded-2xl bg-white border border-slate-200 hover:border-sky-300 transition-all overflow-hidden shadow-2xs group"
          >
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
              
              {/* Image & Banner */}
              <div className="lg:col-span-5 relative min-h-[300px] overflow-hidden">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover group-hover:scale-104 transition-transform duration-500"
                />
                
                {/* Location Badge */}
                <div className="absolute top-4 left-4 inline-flex items-center gap-1.5 px-3 py-1 rounded-md bg-white/95 text-sky-800 font-mono text-xs font-semibold border border-slate-200 backdrop-blur-md shadow-2xs">
                  <MapPin className="w-3.5 h-3.5 text-sky-600" />
                  <span>{project.location}</span>
                </div>

                {/* Capacity Pill */}
                <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between p-3 rounded-xl bg-white/95 border border-slate-200 shadow-2xs">
                  <div>
                    <span className="text-[10px] font-mono text-slate-500 uppercase block">Flow Capacity</span>
                    <span className="text-base font-bold text-sky-800 font-mono">{project.capacity}</span>
                  </div>
                  <div className="text-right">
                    <span className="text-[10px] font-mono text-slate-500 uppercase block">Commissioned</span>
                    <span className="text-xs font-semibold text-slate-800 font-mono">{project.year}</span>
                  </div>
                </div>
              </div>

              {/* Detailed Content */}
              <div className="lg:col-span-7 p-6 sm:p-8 flex flex-col justify-between space-y-6">
                <div>
                  <div className="text-xs font-mono font-bold uppercase text-slate-500 mb-1">
                    {project.industry}
                  </div>
                  <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 font-heading leading-tight">
                    {project.title}
                  </h2>

                  <p className="mt-2 text-xs font-mono text-sky-800">
                    <strong>Process Technology:</strong> {project.technology}
                  </p>

                  {/* Challenge & Solution */}
                  <div className="mt-4 space-y-3 text-xs sm:text-sm text-slate-600">
                    <p className="leading-relaxed">
                      <strong className="text-slate-900">The Engineering Challenge:</strong> {project.challenge}
                    </p>
                    <p className="leading-relaxed">
                      <strong className="text-slate-900">Engineered Solution:</strong> {project.solutionDelivered}
                    </p>
                  </div>

                  {/* Key Highlights */}
                  <div className="mt-4 space-y-1.5">
                    {project.systemHighlights.map((hl, hIdx) => (
                      <div key={hIdx} className="flex items-start gap-2 text-xs text-slate-700">
                        <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                        <span>{hl}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Key Metrics Strip */}
                <div className="pt-4 border-t border-slate-100">
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-4">
                    {project.keyMetrics.map((m, mIdx) => (
                      <div key={mIdx} className="p-2.5 rounded-xl bg-slate-50 border border-slate-200 text-center font-mono">
                        <div className="text-sm font-bold text-sky-800">
                          {m.value}
                        </div>
                        <div className="text-[10px] text-slate-500 truncate">
                          {m.label}
                        </div>
                      </div>
                    ))}
                  </div>

                  <div className="flex flex-col sm:flex-row items-center justify-between gap-3 pt-2">
                    <span className="text-xs font-mono text-slate-500">
                      SPCB / CPCB Consent Compliant
                    </span>
                    <button
                      onClick={() => onRequestRFQ({ solutionName: project.title })}
                      className="w-full sm:w-auto px-5 py-2 rounded-lg bg-sky-600 hover:bg-sky-500 text-white font-bold text-xs font-mono uppercase tracking-wider flex items-center justify-center gap-1.5 transition-colors shadow-2xs cursor-pointer"
                    >
                      <span>Request Sizing for Similar Plant</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>

              </div>

            </div>
          </motion.div>
        ))}
      </div>

    </div>
  );
};

