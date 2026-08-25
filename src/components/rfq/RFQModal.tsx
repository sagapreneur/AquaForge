import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, CheckCircle, Copy, Check, Download, FileText, Droplets, AlertCircle, ArrowRight } from 'lucide-react';
import { RFQFormData, RFQSubmissionResult } from '../../types';
import { SOLUTIONS } from '../../data/solutions';
import { INDUSTRIES } from '../../data/industries';

interface RFQModalProps {
  isOpen: boolean;
  onClose: () => void;
  prefill?: {
    productModel?: string;
    productName?: string;
    solutionName?: string;
    industryName?: string;
  };
}

export const RFQModal: React.FC<RFQModalProps> = ({
  isOpen,
  onClose,
  prefill
}) => {
  const [formData, setFormData] = useState<RFQFormData>({
    fullName: '',
    companyName: '',
    email: '',
    phone: '',
    city: '',
    state: 'Maharashtra',
    industry: 'Pharmaceutical',
    requiredSolution: 'Industrial Reverse Osmosis Systems',
    productModel: '',
    requiredCapacity: '100',
    capacityUnit: 'KLD',
    rawWaterSource: 'Borewell / Ground',
    installationRequired: 'Turnkey Supply + Erection + Commissioning',
    projectTimeline: '1 to 3 Months',
    existingTDS: '',
    targetApplication: 'Boiler Feed & Process Water',
    message: ''
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submissionResult, setSubmissionResult] = useState<RFQSubmissionResult | null>(null);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (prefill) {
      setFormData(prev => ({
        ...prev,
        productModel: prefill.productModel || prev.productModel,
        requiredSolution: prefill.solutionName || prev.requiredSolution,
        industry: prefill.industryName || prev.industry
      }));
    }
  }, [prefill, isOpen]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    // Simulate realistic engineering calculation and dispatch delay
    setTimeout(() => {
      const randomNum = Math.floor(10000 + Math.random() * 90000);
      const refId = `RFQ-AF-${randomNum}`;
      
      const result: RFQSubmissionResult = {
        referenceId: refId,
        timestamp: new Date().toLocaleString('en-IN', {
          dateStyle: 'medium',
          timeStyle: 'short'
        }),
        formData: { ...formData },
        estimatedEngineeringDays: '1 to 2 Business Days'
      };

      // Save to localStorage for persistence
      try {
        const stored = JSON.parse(localStorage.getItem('aquaforge_rfqs') || '[]');
        localStorage.setItem('aquaforge_rfqs', JSON.stringify([result, ...stored]));
      } catch (err) {
        console.error(err);
      }

      setSubmissionResult(result);
      setIsSubmitting(false);
    }, 800);
  };

  const handleCopyRef = () => {
    if (submissionResult) {
      navigator.clipboard.writeText(submissionResult.referenceId);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  const handlePrintOrDownload = () => {
    window.print();
  };

  const resetForm = () => {
    setSubmissionResult(null);
    onClose();
  };

  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 overflow-y-auto">
        {/* Backdrop */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={resetForm}
          className="fixed inset-0 bg-slate-900/60 backdrop-blur-xs"
        />

        {/* Modal Window */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 20 }}
          transition={{ type: 'spring', damping: 25, stiffness: 300 }}
          className="relative w-full max-w-4xl bg-white border border-slate-200 rounded-2xl shadow-2xl overflow-hidden z-10 my-8 text-slate-900"
        >
          {/* Header */}
          <div className="flex items-center justify-between px-6 py-5 border-b border-slate-200 bg-slate-50">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-sky-50 text-sky-700 border border-sky-200 flex items-center justify-center">
                <FileText className="w-5 h-5" />
              </div>
              <div>
                <h3 className="text-lg sm:text-xl font-extrabold text-slate-900 font-heading">
                  Request for Quotation (RFQ)
                </h3>
                <p className="text-xs text-slate-500">
                  Engineering Sizing, Technical Proposal & Commercial Quote
                </p>
              </div>
            </div>
            <button
              onClick={resetForm}
              className="p-2 rounded-lg text-slate-400 hover:text-slate-700 hover:bg-slate-200 transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Body Content */}
          <div className="p-6 sm:p-8 max-h-[75vh] overflow-y-auto">
            {submissionResult ? (
              /* Success State */
              <div className="space-y-6 text-center py-4">
                <div className="w-16 h-16 rounded-full bg-emerald-50 border-2 border-emerald-200 text-emerald-600 mx-auto flex items-center justify-center">
                  <CheckCircle className="w-8 h-8" />
                </div>
                
                <div>
                  <h4 className="text-2xl font-black text-slate-900 font-heading">
                    RFQ Received Successfully
                  </h4>
                  <p className="text-sm text-slate-600 mt-1 max-w-md mx-auto">
                    Your requirement has been logged in our engineering pipeline. An AquaForge application engineer will review your water parameters.
                  </p>
                </div>

                {/* Reference Card */}
                <div className="max-w-md mx-auto p-4 rounded-xl bg-slate-50 border border-slate-200 text-left space-y-3 shadow-2xs">
                  <div className="flex items-center justify-between border-b border-slate-200 pb-3">
                    <div>
                      <div className="text-[11px] font-mono uppercase text-slate-500 font-bold">
                        RFQ Reference ID
                      </div>
                      <div className="text-xl font-mono font-black text-sky-800 tracking-wider">
                        {submissionResult.referenceId}
                      </div>
                    </div>
                    <button
                      onClick={handleCopyRef}
                      className="px-3 py-1.5 rounded bg-white hover:bg-slate-100 text-xs font-mono text-slate-700 border border-slate-200 flex items-center gap-1.5 transition-colors cursor-pointer shadow-2xs"
                    >
                      {copied ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Copy className="w-3.5 h-3.5" />}
                      {copied ? 'Copied' : 'Copy'}
                    </button>
                  </div>

                  <div className="grid grid-cols-2 gap-2 text-xs font-mono text-slate-600 pt-1">
                    <div>
                      <span className="text-slate-500">Timestamp:</span> {submissionResult.timestamp}
                    </div>
                    <div>
                      <span className="text-slate-500">Proposal SLA:</span> {submissionResult.estimatedEngineeringDays}
                    </div>
                    <div>
                      <span className="text-slate-500">Company:</span> {submissionResult.formData.companyName}
                    </div>
                    <div>
                      <span className="text-slate-500">Capacity:</span> {submissionResult.formData.requiredCapacity} {submissionResult.formData.capacityUnit}
                    </div>
                    {submissionResult.formData.productModel && (
                      <div className="col-span-2">
                        <span className="text-slate-500">Product Model:</span> {submissionResult.formData.productModel}
                      </div>
                    )}
                  </div>
                </div>

                <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
                  <button
                    onClick={handlePrintOrDownload}
                    className="px-5 py-2.5 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-800 text-sm font-semibold flex items-center gap-2 border border-slate-200 cursor-pointer"
                  >
                    <Download className="w-4 h-4 text-sky-700" />
                    Print / Save RFQ Receipt
                  </button>
                  <button
                    onClick={resetForm}
                    className="px-5 py-2.5 rounded-lg bg-sky-600 hover:bg-sky-500 text-white font-bold text-sm shadow-2xs cursor-pointer"
                  >
                    Done & Return to Site
                  </button>
                </div>
              </div>
            ) : (
              /* Form State */
              <form onSubmit={handleSubmit} className="space-y-6">
                
                {/* Pre-fill Alert if came from product */}
                {formData.productModel && (
                  <div className="p-3 rounded-lg bg-sky-50 border border-sky-200 flex items-center justify-between text-xs text-sky-800">
                    <div className="flex items-center gap-2">
                      <Droplets className="w-4 h-4 text-sky-600 shrink-0" />
                      <span>Pre-selected Equipment: <strong>{formData.productModel}</strong></span>
                    </div>
                    <button
                      type="button"
                      onClick={() => setFormData(p => ({ ...p, productModel: '' }))}
                      className="text-slate-500 hover:text-slate-800 underline cursor-pointer"
                    >
                      Clear
                    </button>
                  </div>
                )}

                {/* Section 1: Contact & Company */}
                <div>
                  <h4 className="text-xs font-mono font-bold uppercase text-sky-800 tracking-wider mb-3 flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-sky-600"></span>
                    1. Contact & Corporate Information
                  </h4>
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                    <div>
                      <label className="block text-xs font-medium text-slate-700 mb-1">
                        Full Name <span className="text-sky-600">*</span>
                      </label>
                      <input
                        type="text"
                        name="fullName"
                        required
                        placeholder="e.g. Rajesh Sharma"
                        value={formData.fullName}
                        onChange={handleChange}
                        className="w-full px-3.5 py-2 text-sm bg-slate-50 border border-slate-300 rounded-lg text-slate-900 focus:outline-none focus:border-sky-500 focus:bg-white transition-colors"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-medium text-slate-700 mb-1">
                        Company Name <span className="text-sky-600">*</span>
                      </label>
                      <input
                        type="text"
                        name="companyName"
                        required
                        placeholder="e.g. Nexora Chemicals Pvt Ltd"
                        value={formData.companyName}
                        onChange={handleChange}
                        className="w-full px-3.5 py-2 text-sm bg-slate-50 border border-slate-300 rounded-lg text-slate-900 focus:outline-none focus:border-sky-500 focus:bg-white transition-colors"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-medium text-slate-700 mb-1">
                        Corporate Email <span className="text-sky-600">*</span>
                      </label>
                      <input
                        type="email"
                        name="email"
                        required
                        placeholder="r.sharma@nexora.example"
                        value={formData.email}
                        onChange={handleChange}
                        className="w-full px-3.5 py-2 text-sm bg-slate-50 border border-slate-300 rounded-lg text-slate-900 focus:outline-none focus:border-sky-500 focus:bg-white transition-colors"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-medium text-slate-700 mb-1">
                        Phone / WhatsApp <span className="text-sky-600">*</span>
                      </label>
                      <input
                        type="tel"
                        name="phone"
                        required
                        placeholder="+91 98XXX XXXXX"
                        value={formData.phone}
                        onChange={handleChange}
                        className="w-full px-3.5 py-2 text-sm bg-slate-50 border border-slate-300 rounded-lg text-slate-900 focus:outline-none focus:border-sky-500 focus:bg-white transition-colors"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-medium text-slate-700 mb-1">
                        Plant Location / City <span className="text-sky-600">*</span>
                      </label>
                      <input
                        type="text"
                        name="city"
                        required
                        placeholder="e.g. Dahej / Surat"
                        value={formData.city}
                        onChange={handleChange}
                        className="w-full px-3.5 py-2 text-sm bg-slate-50 border border-slate-300 rounded-lg text-slate-900 focus:outline-none focus:border-sky-500 focus:bg-white transition-colors"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-medium text-slate-700 mb-1">
                        State / Region
                      </label>
                      <select
                        name="state"
                        value={formData.state}
                        onChange={handleChange}
                        className="w-full px-3.5 py-2 text-sm bg-slate-50 border border-slate-300 rounded-lg text-slate-800 focus:outline-none focus:border-sky-500 focus:bg-white transition-colors"
                      >
                        <option value="Gujarat">Gujarat</option>
                        <option value="Maharashtra">Maharashtra</option>
                        <option value="Telangana">Telangana</option>
                        <option value="Tamil Nadu">Tamil Nadu</option>
                        <option value="Karnataka">Karnataka</option>
                        <option value="Punjab">Punjab</option>
                        <option value="Himachal Pradesh">Himachal Pradesh</option>
                        <option value="Delhi NCR / Haryana">Delhi NCR / Haryana</option>
                        <option value="Madhya Pradesh">Madhya Pradesh</option>
                        <option value="Other Pan-India">Other Pan-India Location</option>
                      </select>
                    </div>
                  </div>
                </div>

                {/* Section 2: Technical Project Specs */}
                <div>
                  <h4 className="text-xs font-mono font-bold uppercase text-sky-800 tracking-wider mb-3 flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-sky-600"></span>
                    2. Technical & Process Requirements
                  </h4>
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                    <div>
                      <label className="block text-xs font-medium text-slate-700 mb-1">
                        Industry Vertical
                      </label>
                      <select
                        name="industry"
                        value={formData.industry}
                        onChange={handleChange}
                        className="w-full px-3.5 py-2 text-sm bg-slate-50 border border-slate-300 rounded-lg text-slate-800 focus:outline-none focus:border-sky-500 focus:bg-white transition-colors"
                      >
                        {INDUSTRIES.map(ind => (
                          <option key={ind.id} value={ind.name}>{ind.name}</option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label className="block text-xs font-medium text-slate-700 mb-1">
                        Required Solution / System
                      </label>
                      <select
                        name="requiredSolution"
                        value={formData.requiredSolution}
                        onChange={handleChange}
                        className="w-full px-3.5 py-2 text-sm bg-slate-50 border border-slate-300 rounded-lg text-slate-800 focus:outline-none focus:border-sky-500 focus:bg-white transition-colors"
                      >
                        {SOLUTIONS.map(sol => (
                          <option key={sol.id} value={sol.name}>{sol.code} — {sol.name}</option>
                        ))}
                      </select>
                    </div>

                    {/* Capacity with unit selection */}
                    <div>
                      <label className="block text-xs font-medium text-slate-700 mb-1">
                        Required Capacity <span className="text-sky-600">*</span>
                      </label>
                      <div className="flex gap-2">
                        <input
                          type="number"
                          name="requiredCapacity"
                          required
                          min="1"
                          placeholder="100"
                          value={formData.requiredCapacity}
                          onChange={handleChange}
                          className="flex-1 px-3.5 py-2 text-sm bg-slate-50 border border-slate-300 rounded-lg text-slate-900 focus:outline-none focus:border-sky-500 focus:bg-white transition-colors"
                        />
                        <select
                          name="capacityUnit"
                          value={formData.capacityUnit}
                          onChange={handleChange}
                          className="w-24 px-2 py-2 text-sm bg-slate-50 border border-slate-300 rounded-lg text-slate-800 focus:outline-none focus:border-sky-500 focus:bg-white transition-colors font-mono"
                        >
                          <option value="KLD">KLD</option>
                          <option value="m³/hr">m³/hr</option>
                          <option value="LPH">LPH</option>
                        </select>
                      </div>
                    </div>

                    <div>
                      <label className="block text-xs font-medium text-slate-700 mb-1">
                        Raw Water / Feed Source
                      </label>
                      <select
                        name="rawWaterSource"
                        value={formData.rawWaterSource}
                        onChange={handleChange}
                        className="w-full px-3.5 py-2 text-sm bg-slate-50 border border-slate-300 rounded-lg text-slate-800 focus:outline-none focus:border-sky-500 focus:bg-white transition-colors"
                      >
                        <option value="Borewell / Ground">Borewell / Underground Water</option>
                        <option value="Surface / River">Surface River / Canal Water</option>
                        <option value="Raw Industrial Effluent">Raw Industrial Effluent</option>
                        <option value="Treated Sewage">Treated Sewage / STP Permeate</option>
                        <option value="Municipal / Industrial Estate">Industrial Estate / GIDC / MIDC Supply</option>
                      </select>
                    </div>

                    <div>
                      <label className="block text-xs font-medium text-slate-700 mb-1">
                        Execution Scope
                      </label>
                      <select
                        name="installationRequired"
                        value={formData.installationRequired}
                        onChange={handleChange}
                        className="w-full px-3.5 py-2 text-sm bg-slate-50 border border-slate-300 rounded-lg text-slate-800 focus:outline-none focus:border-sky-500 focus:bg-white transition-colors"
                      >
                        <option value="Turnkey Supply + Erection + Commissioning">Turnkey (Supply + Erection + Commissioning)</option>
                        <option value="Equipment Supply Only">Equipment Supply Only (Skid Mounted)</option>
                        <option value="Engineering & Supervision Only">Engineering & Civil Supervision Only</option>
                      </select>
                    </div>

                    <div>
                      <label className="block text-xs font-medium text-slate-700 mb-1">
                        Project Timeline
                      </label>
                      <select
                        name="projectTimeline"
                        value={formData.projectTimeline}
                        onChange={handleChange}
                        className="w-full px-3.5 py-2 text-sm bg-slate-50 border border-slate-300 rounded-lg text-slate-800 focus:outline-none focus:border-sky-500 focus:bg-white transition-colors"
                      >
                        <option value="Immediate (< 1 Month)">Immediate Delivery (&lt; 1 Month)</option>
                        <option value="1 to 3 Months">1 to 3 Months</option>
                        <option value="3 to 6 Months">3 to 6 Months</option>
                        <option value="Budgetary / Feasibility Stage">Budgetary / Feasibility Planning Stage</option>
                      </select>
                    </div>
                  </div>
                </div>

                {/* Section 3: Water Parameters & Special Message */}
                <div>
                  <h4 className="text-xs font-mono font-bold uppercase text-sky-800 tracking-wider mb-2 flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-emerald-600"></span>
                    3. Water Quality & Specific Process Notes
                  </h4>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-3">
                    <div>
                      <label className="block text-xs font-medium text-slate-700 mb-1">
                        Approximate Feed TDS / COD / Hardness (if known)
                      </label>
                      <input
                        type="text"
                        name="existingTDS"
                        placeholder="e.g. TDS 3,200 ppm, Hardness 650 ppm, COD 4,500"
                        value={formData.existingTDS}
                        onChange={handleChange}
                        className="w-full px-3.5 py-2 text-sm bg-slate-50 border border-slate-300 rounded-lg text-slate-900 focus:outline-none focus:border-sky-500 focus:bg-white transition-colors"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-medium text-slate-700 mb-1">
                        Target Application / Treated Quality Required
                      </label>
                      <input
                        type="text"
                        name="targetApplication"
                        placeholder="e.g. Boiler Feed (< 50 ppm TDS) / ZLD Recycle"
                        value={formData.targetApplication}
                        onChange={handleChange}
                        className="w-full px-3.5 py-2 text-sm bg-slate-50 border border-slate-300 rounded-lg text-slate-900 focus:outline-none focus:border-sky-500 focus:bg-white transition-colors"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-medium text-slate-700 mb-1">
                      Project Notes / Special Site Constraints
                    </label>
                    <textarea
                      name="message"
                      rows={3}
                      placeholder="Mention any space constraints, preferred PLC makes (Siemens/Schneider), high temperature effluent, or specific discharge norms..."
                      value={formData.message}
                      onChange={handleChange}
                      className="w-full px-3.5 py-2 text-sm bg-slate-50 border border-slate-300 rounded-lg text-slate-900 focus:outline-none focus:border-sky-500 focus:bg-white transition-colors resize-none"
                    />
                  </div>
                </div>

                {/* Footer Buttons */}
                <div className="pt-4 border-t border-slate-200 flex flex-col sm:flex-row items-center justify-between gap-4">
                  <div className="text-xs text-slate-500 flex items-center gap-2">
                    <AlertCircle className="w-4 h-4 text-sky-600 shrink-0" />
                    <span>Techno-commercial proposals generated within 24–48 hours.</span>
                  </div>
                  
                  <div className="flex items-center gap-3 w-full sm:w-auto">
                    <button
                      type="button"
                      onClick={resetForm}
                      className="w-full sm:w-auto px-5 py-2.5 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-700 text-sm font-medium transition-colors cursor-pointer border border-slate-200"
                    >
                      Cancel
                    </button>
                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="w-full sm:w-auto px-7 py-2.5 rounded-lg bg-sky-600 hover:bg-sky-500 text-white font-bold text-sm shadow-2xs flex items-center justify-center gap-2 cursor-pointer transition-all disabled:opacity-50"
                    >
                      {isSubmitting ? (
                        <>
                          <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin"></span>
                          Processing RFQ...
                        </>
                      ) : (
                        <>
                          <span>Submit RFQ Requirement</span>
                          <ArrowRight className="w-4 h-4" />
                        </>
                      )}
                    </button>
                  </div>
                </div>

              </form>
            )}
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};

