import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ChevronDown } from 'lucide-react';
import { SectionHeading } from '../common/SectionHeading';
import { FAQS } from '../../data/faqs';

interface FAQSectionProps {
  onRequestRFQ: () => void;
  onCursorChange?: (variant: 'default' | 'button' | 'view' | 'rfq' | 'image' | 'hidden', text?: string) => void;
}

export const FAQSection: React.FC<FAQSectionProps> = ({
  onRequestRFQ,
  onCursorChange
}) => {
  const [activeCategory, setActiveCategory] = useState<string>('All');
  const [expandedId, setExpandedId] = useState<string | null>(FAQS[0]?.id || null);

  const categories = ['All', 'Technical', 'Commercial', 'Service & AMC', 'Compliance'];

  const filteredFaqs = activeCategory === 'All'
    ? FAQS
    : FAQS.filter(f => f.category === activeCategory);

  const toggleFaq = (id: string) => {
    setExpandedId(prev => (prev === id ? null : id));
  };

  return (
    <section id="faq-section" className="py-20 lg:py-28 bg-white border-b border-slate-200 relative">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Heading */}
        <SectionHeading
          badge="Frequently Asked Questions"
          title="Industrial Water Treatment FAQs"
          subtitle="Clear, technical answers to common queries regarding engineering sizing, installation lead times, pollution board compliance, and after-sales support."
          align="center"
        />

        {/* Category Filter Pills */}
        <div className="flex items-center justify-center gap-2 overflow-x-auto pb-4 mb-8 no-scrollbar">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-3.5 py-1.5 text-xs font-mono font-bold uppercase rounded-lg transition-all whitespace-nowrap cursor-pointer ${
                activeCategory === cat
                  ? 'bg-sky-600 text-white shadow-2xs'
                  : 'bg-slate-100 text-slate-700 hover:text-slate-900 hover:bg-slate-200'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* FAQ Accordion */}
        <div className="space-y-3">
          {filteredFaqs.map((faq) => {
            const isOpen = expandedId === faq.id;
            return (
              <div
                key={faq.id}
                className="rounded-xl bg-slate-50 border border-slate-200 overflow-hidden transition-colors hover:border-slate-300 shadow-2xs"
              >
                <button
                  onClick={() => toggleFaq(faq.id)}
                  onMouseEnter={() => onCursorChange?.('button')}
                  onMouseLeave={() => onCursorChange?.('default')}
                  className="w-full px-5 py-4 text-left flex items-center justify-between gap-4 cursor-pointer"
                >
                  <div className="flex items-center gap-3">
                    <span className="text-[10px] font-mono font-bold uppercase px-2 py-0.5 rounded bg-sky-100 text-sky-800 border border-sky-200 shrink-0">
                      {faq.category}
                    </span>
                    <h4 className="text-sm sm:text-base font-bold text-slate-900 font-heading">
                      {faq.question}
                    </h4>
                  </div>
                  <ChevronDown className={`w-4 h-4 text-slate-500 shrink-0 transition-transform duration-200 ${isOpen ? 'rotate-180 text-sky-700' : ''}`} />
                </button>

                <AnimatePresence>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.2, ease: 'easeInOut' }}
                    >
                      <div className="px-5 pb-5 pt-1 text-xs sm:text-sm text-slate-600 leading-relaxed border-t border-slate-200 font-normal">
                        {faq.answer}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>

        {/* Need more answers */}
        <div className="mt-10 text-center text-xs text-slate-600">
          <span>Have specific wastewater or boiler feed requirements? </span>
          <button
            onClick={onRequestRFQ}
            className="text-sky-700 hover:text-sky-900 font-bold underline cursor-pointer"
          >
            Consult an AquaForge application engineer →
          </button>
        </div>

      </div>
    </section>
  );
};

