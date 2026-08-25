import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Download, Calculator, BookOpen, CheckCircle2, ArrowRight, Sparkles, Clock } from 'lucide-react';
import { RESOURCES } from '../data/resources';
import { TechnicalResource } from '../types';

interface ResourcesPageProps {
  onOpenCalculator: () => void;
  onRequestRFQ: (prefill?: { solutionName?: string }) => void;
  onCursorChange?: (variant: 'default' | 'button' | 'view' | 'rfq' | 'image' | 'hidden', text?: string) => void;
}

export const ResourcesPage: React.FC<ResourcesPageProps> = ({
  onOpenCalculator
}) => {
  const [downloadedIds, setDownloadedIds] = useState<string[]>([]);
  const [selectedCategory, setSelectedCategory] = useState<string>('All');

  const categories = ['All', 'Design Handbook', 'Engineering Guide', 'Selection Tool', 'Compliance Checklist'];

  const filteredResources = selectedCategory === 'All'
    ? RESOURCES
    : RESOURCES.filter(r => r.category === selectedCategory);

  const handleDownload = (item: TechnicalResource) => {
    setDownloadedIds(prev => [...prev, item.id]);
    
    let contentStr = `AQUAFORGE INDUSTRIAL WATER TREATMENT SOLUTIONS\n`;
    contentStr += `TECHNICAL RESOURCE DOCUMENT: ${item.title.toUpperCase()}\n`;
    contentStr += `========================================================\n`;
    contentStr += `Category: ${item.category} | Estimated Read Time: ${item.readTime}\n`;
    contentStr += `Document Reference: AF-ENG-DOC-${item.id.toUpperCase()}\n\n`;
    contentStr += `EXECUTIVE SUMMARY:\n${item.summary}\n\n`;

    if (item.content) {
      contentStr += `DETAILED ENGINEERING OVERVIEW:\n${item.content.overview}\n\n`;
      item.content.sections.forEach((sec, sIdx) => {
        contentStr += `SECTION ${sIdx + 1}: ${sec.heading}\n`;
        contentStr += `--------------------------------------------------------\n`;
        sec.body.forEach(b => {
          contentStr += `${b}\n\n`;
        });
        if (sec.keyTakeaways) {
          contentStr += `Key Engineering Takeaways:\n`;
          sec.keyTakeaways.forEach(k => {
            contentStr += `  • ${k}\n`;
          });
          contentStr += `\n`;
        }
        if (sec.formulaOrData) {
          contentStr += `Design Constants / Benchmarks:\n`;
          sec.formulaOrData.forEach(f => {
            contentStr += `  - ${f.label}: ${f.value}\n`;
          });
          contentStr += `\n`;
        }
      });
    }

    contentStr += `\n========================================================\n`;
    contentStr += `Published by AquaForge Engineering India Pvt. Ltd.\n`;
    contentStr += `Works: GIDC Vatva Industrial Estate, Ahmedabad, Gujarat\n`;
    contentStr += `Enquiries: rfq@aquaforge-water.in | Web: https://aquaforge-water.in\n`;

    const element = document.createElement('a');
    const file = new Blob([contentStr], { type: 'text/plain;charset=utf-8' });
    element.href = URL.createObjectURL(file);
    element.download = `AquaForge-${item.id}.txt`;
    document.body.appendChild(element);
    element.click();
    document.body.removeChild(element);
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 pt-28 pb-20">
      
      {/* Header Banner */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-12">
        <div className="p-8 sm:p-12 rounded-2xl bg-white border border-slate-200 relative overflow-hidden shadow-2xs">
          <div className="relative z-10 max-w-3xl">
            <div className="inline-flex items-center gap-2 text-xs font-mono font-bold uppercase tracking-wider text-sky-800 mb-3 px-3 py-1 rounded-full bg-sky-50 border border-sky-200">
              <BookOpen className="w-3.5 h-3.5 text-sky-600" />
              <span>Engineering Knowledge Base</span>
            </div>
            <h1 className="text-3xl sm:text-5xl font-black text-slate-900 font-heading tracking-tight">
              Technical Resources & Design Handbooks
            </h1>
            <p className="mt-4 text-sm sm:text-base text-slate-600 leading-relaxed">
              Download authoritative engineering handbooks, CPCB compliance matrices, membrane autopsy guides, and process sizing templates authored by AquaForge application engineers.
            </p>
          </div>
        </div>
      </div>

      {/* Featured Interactive Calculator Banner */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-16">
        <div className="p-8 rounded-2xl bg-white border border-slate-200 shadow-2xs flex flex-col lg:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-5">
            <div className="w-16 h-16 rounded-2xl bg-sky-50 border border-sky-200 text-sky-700 flex items-center justify-center shrink-0">
              <Calculator className="w-8 h-8" />
            </div>
            <div>
              <div className="inline-flex items-center gap-2 px-2.5 py-0.5 rounded bg-sky-50 text-sky-800 font-mono text-xs font-bold mb-1 border border-sky-200">
                <Sparkles className="w-3 h-3 text-sky-600" />
                <span>INTERACTIVE ENGINEERING TOOL</span>
              </div>
              <h3 className="text-xl sm:text-2xl font-bold text-slate-900 font-heading">
                Industrial Water & Wastewater Sizing Calculators
              </h3>
              <p className="text-xs sm:text-sm text-slate-600 mt-1 max-w-2xl">
                Run immediate preliminary sizing calculations for RO recovery / membrane count, ETP equalization & aeration blower CFM, and water softener resin volumes.
              </p>
            </div>
          </div>

          <button
            onClick={onOpenCalculator}
            className="w-full lg:w-auto px-6 py-3 rounded-xl bg-sky-600 hover:bg-sky-500 text-white font-mono font-bold text-xs uppercase tracking-wider flex items-center justify-center gap-2 shrink-0 transition-colors shadow-2xs cursor-pointer"
          >
            <span>Launch Sizing Calculator</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Filter Tabs */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-8">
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

      {/* Technical Documents Grid */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredResources.map((item, idx) => {
            const isDownloaded = downloadedIds.includes(item.id);

            return (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: idx * 0.05 }}
                className="p-6 rounded-2xl bg-white border border-slate-200 hover:border-sky-300 transition-all flex flex-col justify-between shadow-2xs"
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <span className="text-[10px] font-mono font-bold uppercase px-2.5 py-1 rounded bg-sky-50 text-sky-800 border border-sky-200">
                      {item.category}
                    </span>
                    <span className="text-[11px] font-mono text-slate-500 flex items-center gap-1">
                      <Clock className="w-3 h-3 text-slate-400" />
                      <span>{item.readTime}</span>
                    </span>
                  </div>

                  <h3 className="text-lg font-bold text-slate-900 font-heading leading-snug mb-2">
                    {item.title}
                  </h3>

                  <p className="text-xs text-slate-600 leading-relaxed mb-4">
                    {item.summary}
                  </p>

                  {item.content && item.content.sections.length > 0 && (
                    <div className="space-y-1.5 pt-3 border-t border-slate-100">
                      <div className="text-[10px] font-mono uppercase text-slate-500 font-bold">
                        Document Topics:
                      </div>
                      {item.content.sections.slice(0, 3).map((sec, sIdx) => (
                        <div key={sIdx} className="flex items-start gap-1.5 text-xs text-slate-700">
                          <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0 mt-0.5" />
                          <span className="line-clamp-1">{sec.heading}</span>
                        </div>
                      ))}
                    </div>
                  )}
                </div>

                <div className="pt-6 border-t border-slate-100 mt-6 flex items-center justify-between">
                  <span className="text-[11px] font-mono text-slate-500">
                    {item.fileSize}
                  </span>
                  
                  <button
                    onClick={() => handleDownload(item)}
                    className={`px-4 py-2 rounded-lg text-xs font-mono font-bold uppercase flex items-center gap-1.5 transition-all cursor-pointer ${
                      isDownloaded
                        ? 'bg-emerald-50 text-emerald-700 border border-emerald-300'
                        : 'bg-slate-100 hover:bg-slate-200 text-slate-800 border border-slate-200'
                    }`}
                  >
                    <Download className="w-3.5 h-3.5 text-sky-700" />
                    <span>{isDownloaded ? 'Downloaded' : 'Download Document'}</span>
                  </button>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>

    </div>
  );
};

