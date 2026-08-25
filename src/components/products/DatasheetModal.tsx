import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Printer, Download, ShieldCheck, Check, Droplets, Layers, Cpu, ArrowRight } from 'lucide-react';
import { Product } from '../../types';

interface DatasheetModalProps {
  product: Product | null;
  isOpen: boolean;
  onClose: () => void;
  onRequestRFQ: (prefill?: { productModel?: string; productName?: string }) => void;
}

export const DatasheetModal: React.FC<DatasheetModalProps> = ({
  product,
  isOpen,
  onClose,
  onRequestRFQ
}) => {
  if (!isOpen || !product) return null;

  const handlePrint = () => {
    window.print();
  };

  const capacityVal = product.specifications.capacityLPH || product.specifications.capacity || product.capacity;
  const metallurgyVal = product.specifications.constructionMetallurgy || product.specifications.material || 'SS 304 / FRP';
  const automationVal = product.specifications.automationGrade || product.specifications.automation || 'Fully Automated PLC with HMI';
  const pressureVal = product.specifications.operatingPressure || '14 – 18 bar';
  const powerVal = product.specifications.powerRequirement || '11 kW, 415V, 3-Phase, 50Hz';
  const mountingVal = product.specifications.skidOrMounting || product.specifications.footprint || 'Skid Mounted';
  const recoveryVal = product.specifications.recoveryPercentage || product.specifications.recoveryRate || '75% (Adjustable)';
  const maxTdsVal = product.specifications.maxInletTDS || product.specifications.feedTDSLimit || 'Up to 3,500 ppm';
  const footprintVal = product.specifications.dimensions || product.specifications.footprint || 'Custom Dimensions';
  const taglineVal = product.tagline || product.shortDescription || product.application || 'Industrial Water Treatment Solution';
  const descriptionVal = product.description || product.fullDescription || product.shortDescription || '';
  const featuresList = product.features || product.keyFeatures || [];
  const applicationsList = product.applications || product.industries || (product.application ? [product.application] : ['Industrial Process Water']);

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 overflow-y-auto print:p-0">
        {/* Backdrop */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 bg-slate-950/85 backdrop-blur-md print:hidden"
        />

        {/* Modal Sheet */}
        <motion.div
          initial={{ opacity: 0, scale: 0.96, y: 15 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.96, y: 15 }}
          transition={{ type: 'spring', damping: 25, stiffness: 300 }}
          className="relative w-full max-w-4xl bg-slate-900 border border-slate-700/80 rounded-2xl shadow-2xl overflow-hidden z-10 my-6 text-slate-100 print:border-none print:shadow-none print:m-0 print:bg-white print:text-black"
        >
          {/* Top Actions Bar */}
          <div className="flex items-center justify-between px-6 py-4 border-b border-slate-800 bg-slate-950/80 print:hidden">
            <div className="flex items-center gap-2">
              <span className="px-2.5 py-0.5 rounded bg-sky-500/20 text-cyan-400 font-mono text-xs font-bold border border-sky-500/30">
                TECHNICAL DATASHEET
              </span>
              <span className="text-xs text-slate-400 font-mono">
                Document Ref: DS-{product.model}
              </span>
            </div>

            <div className="flex items-center gap-2">
              <button
                onClick={handlePrint}
                className="px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-xs font-semibold text-slate-200 flex items-center gap-1.5 border border-slate-700 cursor-pointer"
              >
                <Printer className="w-3.5 h-3.5 text-cyan-400" />
                <span>Print / PDF</span>
              </button>
              <button
                onClick={onClose}
                className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
          </div>

          {/* Printable Document Body */}
          <div className="p-6 sm:p-8 max-h-[75vh] overflow-y-auto space-y-6 print:max-h-none print:overflow-visible">
            
            {/* Header / Brand block */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-slate-800 print:border-gray-300">
              <div>
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 rounded bg-sky-500 text-white flex items-center justify-center font-bold">
                    AF
                  </div>
                  <span className="text-xl font-black font-heading text-white print:text-black">
                    AquaForge Engineering India
                  </span>
                </div>
                <div className="text-xs text-slate-400 font-mono mt-1 print:text-gray-600">
                  Industrial Water Treatment Equipment Specifications • ISO 9001:2015 Ref
                </div>
              </div>

              <div className="text-left sm:text-right font-mono">
                <div className="text-xs font-bold text-cyan-400 uppercase print:text-blue-700">
                  Model Code
                </div>
                <div className="text-xl font-black text-white print:text-black">
                  {product.model}
                </div>
                <div className="text-xs text-slate-400 print:text-gray-500">
                  Category: {product.category}
                </div>
              </div>
            </div>

            {/* Product Title and Overview */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-start">
              <div className="md:col-span-2 space-y-3">
                <h3 className="text-2xl font-bold text-white font-heading print:text-black">
                  {product.name}
                </h3>
                <p className="text-sm text-cyan-300 font-medium print:text-blue-800">
                  {taglineVal}
                </p>
                <p className="text-xs sm:text-sm text-slate-300 leading-relaxed print:text-gray-700">
                  {descriptionVal}
                </p>
              </div>

              <div className="rounded-xl overflow-hidden border border-slate-800 print:border-gray-300">
                <img
                  src={product.image}
                  alt={product.name}
                  className="w-full h-40 object-cover"
                />
                <div className="p-3 bg-slate-950 text-xs font-mono text-center text-slate-300 print:bg-gray-100 print:text-black">
                  Capacity: <strong>{product.capacity}</strong>
                </div>
              </div>
            </div>

            {/* Technical Specifications Matrix */}
            <div>
              <h4 className="text-xs font-mono font-bold uppercase text-slate-400 tracking-wider mb-3 flex items-center gap-2 print:text-black">
                <span className="w-2 h-2 rounded-full bg-cyan-400"></span>
                Engineering Specifications & Operating Parameters
              </h4>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs font-mono">
                <div className="p-3 rounded-lg bg-slate-950 border border-slate-800 flex justify-between print:bg-gray-50 print:border-gray-300">
                  <span className="text-slate-400 print:text-gray-600">Rated Capacity:</span>
                  <span className="font-bold text-white print:text-black">{capacityVal}</span>
                </div>
                <div className="p-3 rounded-lg bg-slate-950 border border-slate-800 flex justify-between print:bg-gray-50 print:border-gray-300">
                  <span className="text-slate-400 print:text-gray-600">Recovery / Yield:</span>
                  <span className="font-bold text-white print:text-black">{recoveryVal}</span>
                </div>
                <div className="p-3 rounded-lg bg-slate-950 border border-slate-800 flex justify-between print:bg-gray-50 print:border-gray-300">
                  <span className="text-slate-400 print:text-gray-600">Operating Pressure:</span>
                  <span className="font-bold text-white print:text-black">{pressureVal}</span>
                </div>
                <div className="p-3 rounded-lg bg-slate-950 border border-slate-800 flex justify-between print:bg-gray-50 print:border-gray-300">
                  <span className="text-slate-400 print:text-gray-600">Metallurgy & MOC:</span>
                  <span className="font-bold text-white print:text-black">{metallurgyVal}</span>
                </div>
                <div className="p-3 rounded-lg bg-slate-950 border border-slate-800 flex justify-between print:bg-gray-50 print:border-gray-300">
                  <span className="text-slate-400 print:text-gray-600">Automation Grade:</span>
                  <span className="font-bold text-white print:text-black">{automationVal}</span>
                </div>
                <div className="p-3 rounded-lg bg-slate-950 border border-slate-800 flex justify-between print:bg-gray-50 print:border-gray-300">
                  <span className="text-slate-400 print:text-gray-600">Electrical Rating:</span>
                  <span className="font-bold text-white print:text-black">{powerVal}</span>
                </div>
                <div className="p-3 rounded-lg bg-slate-950 border border-slate-800 flex justify-between print:bg-gray-50 print:border-gray-300">
                  <span className="text-slate-400 print:text-gray-600">Skid / Mounting:</span>
                  <span className="font-bold text-white print:text-black">{mountingVal}</span>
                </div>
                <div className="p-3 rounded-lg bg-slate-950 border border-slate-800 flex justify-between print:bg-gray-50 print:border-gray-300">
                  <span className="text-slate-400 print:text-gray-600">Feed TDS Limit:</span>
                  <span className="font-bold text-white print:text-black">{maxTdsVal}</span>
                </div>
                {footprintVal && (
                  <div className="p-3 rounded-lg bg-slate-950 border border-slate-800 flex justify-between print:bg-gray-50 print:border-gray-300 sm:col-span-2">
                    <span className="text-slate-400 print:text-gray-600">Dimensions (L × W × H):</span>
                    <span className="font-bold text-white print:text-black">{footprintVal}</span>
                  </div>
                )}
              </div>
            </div>

            {/* Key Features Bullet List */}
            {featuresList.length > 0 && (
              <div>
                <h4 className="text-xs font-mono font-bold uppercase text-slate-400 tracking-wider mb-2 print:text-black">
                  Salient Features & Interlocks
                </h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {featuresList.map((feat, fIdx) => (
                    <div key={fIdx} className="flex items-start gap-2 text-xs text-slate-300 print:text-gray-700">
                      <Check className="w-3.5 h-3.5 text-cyan-400 shrink-0 mt-0.5" />
                      <span>{feat}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Applications */}
            {applicationsList.length > 0 && (
              <div className="pt-2">
                <h4 className="text-xs font-mono font-bold uppercase text-slate-400 tracking-wider mb-2 print:text-black">
                  Target Industrial Applications
                </h4>
                <div className="flex flex-wrap gap-1.5">
                  {applicationsList.map((app, aIdx) => (
                    <span
                      key={aIdx}
                      className="px-2.5 py-1 rounded bg-slate-950 text-slate-300 border border-slate-800 text-[11px] font-mono print:bg-gray-100 print:text-black print:border-gray-300"
                    >
                      {app}
                    </span>
                  ))}
                </div>
              </div>
            )}

            {/* Standards Compliance Note */}
            <div className="p-4 rounded-xl bg-slate-950/80 border border-slate-800 text-xs text-slate-400 space-y-1 print:bg-gray-50 print:border-gray-300 print:text-gray-600">
              <div className="font-bold text-slate-300 print:text-black">
                Compliance Reference Framework:
              </div>
              <p>
                Fabricated with reference to ASME Section VIII Div 1 pressure vessel codes, IS 2825, IS 10500 potable purity norms, and IEC 61439 electrical guidelines.
              </p>
            </div>

          </div>

          {/* Footer Actions (Hidden on Print) */}
          <div className="p-5 border-t border-slate-800 bg-slate-950 flex flex-col sm:flex-row items-center justify-between gap-3 print:hidden">
            <span className="text-xs text-slate-400">
              Custom engineering modifications available upon request.
            </span>
            <div className="flex items-center gap-3 w-full sm:w-auto">
              <button
                onClick={onClose}
                className="w-full sm:w-auto px-4 py-2 rounded-lg bg-slate-800 hover:bg-slate-700 text-xs font-semibold text-slate-300 cursor-pointer"
              >
                Close
              </button>
              <button
                onClick={() => {
                  onClose();
                  onRequestRFQ({ productModel: product.model, productName: product.name });
                }}
                className="w-full sm:w-auto px-6 py-2 rounded-lg bg-sky-500 hover:bg-sky-400 text-slate-950 font-bold text-xs uppercase tracking-wider font-mono flex items-center justify-center gap-1.5 shadow-md cursor-pointer"
              >
                <span>Request RFQ for {product.model}</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>

        </motion.div>
      </div>
    </AnimatePresence>
  );
};
