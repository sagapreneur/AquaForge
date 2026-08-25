import React, { useState } from 'react';
import { motion } from 'motion/react';
import { FileText, Send, CheckCircle2, ShieldCheck, Phone, Mail, Building, Droplets, Activity, Download } from 'lucide-react';
import { RFQFormData } from '../types';
import { SOLUTIONS } from '../data/solutions';

interface RFQPageProps {
  onCursorChange?: (variant: 'default' | 'button' | 'view' | 'rfq' | 'image' | 'hidden', text?: string) => void;
}

export const RFQPage: React.FC<RFQPageProps> = ({
}) => {
  const [formData, setFormData] = useState<RFQFormData>({
    fullName: '',
    email: '',
    phone: '',
    companyName: '',
    industrySector: 'Textile & Dyeing',
    location: '',
    waterSourceType: 'Industrial Effluent',
    requiredCapacity: '100 KLD',
    selectedSolutions: ['Effluent Treatment Plant (ETP)'],
    selectedProducts: [],
    inletWaterParams: {
      tds: '',
      cod: '',
      bod: '',
      tss: '',
      ph: '',
      hardness: ''
    },
    rawWaterReportText: '',
    projectScope: 'Turnkey Supply + Erection + Commissioning',
    timeline: '3 to 6 Months',
    comments: ''
  });

  const [isSubmitted, setIsSubmitted] = useState(false);
  const [submissionRef, setSubmissionRef] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const indianStates = [
    'Gujarat (Ahmedabad / Surat / Dahej / Vadodara)',
    'Maharashtra (Mumbai / Pune / Nagpur / Aurangabad)',
    'Telangana (Hyderabad / Pashamylaram)',
    'Tamil Nadu (Chennai / Tirupur / Coimbatore)',
    'Karnataka (Bengaluru / Peenya / Mysuru)',
    'Haryana & Delhi NCR (Gurugram / Faridabad / Panipat)',
    'Punjab (Ludhiana / Amritsar)',
    'Rajasthan (Bhiwadi / Jaipur / Jodhpur)',
    'Andhra Pradesh (Visakhapatnam / Sri City)',
    'Uttar Pradesh (Noida / Kanpur / Lucknow)',
    'Madhya Pradesh (Pithampur / Indore)',
    'West Bengal (Kolkata / Haldia)',
    'Other State / Union Territory'
  ];

  const industryOptions = [
    'Textile & Dyeing Mills',
    'Pharmaceutical & Active Ingredients (API)',
    'Chemicals & Petrochemicals',
    'Food & Beverage Processing',
    'Automotive & Engineering OEM',
    'Hospital & Commercial Real Estate',
    'Power Generation & Thermal Plants',
    'Tannery & Leather Processing',
    'Paper & Pulp Manufacturing',
    'Other Industrial Segment'
  ];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    setTimeout(() => {
      const generatedRef = `AF-RFQ-${new Date().getFullYear()}-${Math.floor(100000 + Math.random() * 900000)}`;
      setSubmissionRef(generatedRef);
      setIsSubmitting(false);
      setIsSubmitted(true);

      // Save to localStorage
      try {
        const existing = JSON.parse(localStorage.getItem('aquaforge_rfqs') || '[]');
        existing.unshift({
          ref: generatedRef,
          date: new Date().toISOString(),
          data: formData
        });
        localStorage.setItem('aquaforge_rfqs', JSON.stringify(existing));
      } catch (err) {
        // ignore
      }
    }, 900);
  };

  const handleDownloadConfirmation = () => {
    const content = `AQUAFORGE INDUSTRIAL WATER TREATMENT SOLUTIONS
==================================================
OFFICIAL REQUEST FOR QUOTATION (RFQ) ACKNOWLEDGEMENT
Reference Code: ${submissionRef}
Timestamp: ${new Date().toLocaleString('en-IN', { timeZone: 'Asia/Kolkata' })} IST

CLIENT & PLANT DETAILS:
- Company Name: ${formData.companyName}
- Contact Person: ${formData.fullName}
- Corporate Email: ${formData.email}
- Phone Number: +91 ${formData.phone}
- Industry Sector: ${formData.industrySector}
- Plant Location: ${formData.location}

PROJECT SCOPE & REQUIREMENTS:
- Primary Solution: ${formData.selectedSolutions.join(', ')}
- Required Flow Capacity: ${formData.requiredCapacity}
- Raw Water Source: ${formData.waterSourceType}
- Execution Scope: ${formData.projectScope}
- Target Timeline: ${formData.timeline}

WATER ANALYSIS DATA SUBMITTED:
- TDS: ${formData.inletWaterParams.tds || 'Not Specified'} ppm
- COD: ${formData.inletWaterParams.cod || 'Not Specified'} mg/L
- BOD: ${formData.inletWaterParams.bod || 'Not Specified'} mg/L
- TSS: ${formData.inletWaterParams.tss || 'Not Specified'} mg/L
- pH: ${formData.inletWaterParams.ph || 'Not Specified'}
- Total Hardness: ${formData.inletWaterParams.hardness || 'Not Specified'} ppm

Raw Lab Report Excerpt:
${formData.rawWaterReportText || 'None provided'}

Notes & Special Requirements:
${formData.comments || 'Standard CPCB/SPCB compliant engineering design.'}

ENGINEERING SLA GUARANTEE:
Our application engineering team will review your water chemistry parameters and generate a customized process mass balance calculation, preliminary P&ID schematic, and budgetary techno-commercial proposal within 24 to 48 hours.

AquaForge Engineering India Pvt. Ltd.
HQ: GIDC Vatva Industrial Estate, Ahmedabad, Gujarat
Web: https://aquaforge-water.in | Desk: +91 (079) 4890-2100`;

    const blob = new Blob([content], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `${submissionRef}-AquaForge-RFQ.txt`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 pt-28 pb-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-sky-50 border border-sky-200 text-sky-800 text-xs font-mono font-bold uppercase tracking-wider mb-4">
            <FileText className="w-3.5 h-3.5 text-sky-600" />
            <span>Industrial Project Enquiry Form</span>
          </div>
          <h1 className="text-3xl sm:text-5xl font-black text-slate-900 font-heading tracking-tight">
            Request an Engineering Proposal (RFQ)
          </h1>
          <p className="mt-4 text-sm sm:text-base text-slate-600 leading-relaxed">
            Submit your raw water chemistry analysis or treated effluent objectives. Our application engineers will calculate hydraulic mass balances and prepare a custom P&ID and quotation within 24–48 hours.
          </p>
        </div>

        {isSubmitted ? (
          /* Submission Success View */
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="max-w-2xl mx-auto p-8 sm:p-12 rounded-2xl bg-white border border-slate-200 shadow-2xs text-center space-y-6"
          >
            <div className="w-16 h-16 rounded-2xl bg-emerald-50 text-emerald-600 border border-emerald-200 mx-auto flex items-center justify-center">
              <CheckCircle2 className="w-8 h-8" />
            </div>

            <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 font-heading">
              RFQ Successfully Submitted!
            </h2>

            <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 font-mono text-xs sm:text-sm space-y-1">
              <div className="text-slate-500">Your Engineering Reference Number:</div>
              <div className="text-xl sm:text-2xl font-bold text-sky-800 tracking-wider">
                {submissionRef}
              </div>
            </div>

            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed max-w-lg mx-auto">
              Our lead process application engineer has received your specifications for <strong>{formData.companyName}</strong>. You will receive a technical review, sizing sheet, and preliminary techno-commercial proposal within <strong>24–48 business hours</strong>.
            </p>

            <div className="pt-4 flex flex-col sm:flex-row items-center justify-center gap-3">
              <button
                onClick={handleDownloadConfirmation}
                className="w-full sm:w-auto px-6 py-3 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-800 text-xs font-mono font-bold uppercase flex items-center justify-center gap-2 border border-slate-200 cursor-pointer transition-colors"
              >
                <Download className="w-4 h-4 text-sky-700" />
                <span>Download RFQ Summary</span>
              </button>

              <button
                onClick={() => {
                  setIsSubmitted(false);
                  setSubmissionRef('');
                }}
                className="w-full sm:w-auto px-6 py-3 rounded-xl bg-sky-600 hover:bg-sky-500 text-white text-xs font-mono font-bold uppercase shadow-2xs cursor-pointer transition-colors"
              >
                Submit Another Requirement
              </button>
            </div>
          </motion.div>
        ) : (
          /* Main RFQ Form + Summary Sidebar */
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            
            {/* Form Fields */}
            <form
              onSubmit={handleSubmit}
              className="lg:col-span-8 p-6 sm:p-10 rounded-2xl bg-white border border-slate-200 shadow-2xs space-y-8"
            >
              {/* SECTION 1: Client & Company Information */}
              <div className="space-y-4">
                <div className="flex items-center gap-2 text-xs font-mono font-bold uppercase text-sky-800 tracking-wider pb-2 border-b border-slate-100">
                  <Building className="w-4 h-4 text-sky-600" />
                  <span>1. Plant & Organization Details</span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-medium text-slate-700 mb-1">
                      Full Name *
                    </label>
                    <input
                      type="text"
                      required
                      value={formData.fullName}
                      onChange={e => setFormData({ ...formData, fullName: e.target.value })}
                      placeholder="e.g. Rajesh Sharma"
                      className="w-full px-3.5 py-2.5 text-xs sm:text-sm bg-slate-50 border border-slate-300 rounded-xl text-slate-900 focus:outline-none focus:border-sky-500 focus:bg-white"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-medium text-slate-700 mb-1">
                      Corporate Email *
                    </label>
                    <input
                      type="email"
                      required
                      value={formData.email}
                      onChange={e => setFormData({ ...formData, email: e.target.value })}
                      placeholder="e.g. rsharma@company.com"
                      className="w-full px-3.5 py-2.5 text-xs sm:text-sm bg-slate-50 border border-slate-300 rounded-xl text-slate-900 focus:outline-none focus:border-sky-500 focus:bg-white"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-medium text-slate-700 mb-1">
                      Mobile / WhatsApp (+91) *
                    </label>
                    <input
                      type="tel"
                      required
                      value={formData.phone}
                      onChange={e => setFormData({ ...formData, phone: e.target.value })}
                      placeholder="e.g. 98765 43210"
                      className="w-full px-3.5 py-2.5 text-xs sm:text-sm bg-slate-50 border border-slate-300 rounded-xl text-slate-900 focus:outline-none focus:border-sky-500 focus:bg-white"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-medium text-slate-700 mb-1">
                      Company / Plant Name *
                    </label>
                    <input
                      type="text"
                      required
                      value={formData.companyName}
                      onChange={e => setFormData({ ...formData, companyName: e.target.value })}
                      placeholder="e.g. Suntech Synthetics Pvt Ltd"
                      className="w-full px-3.5 py-2.5 text-xs sm:text-sm bg-slate-50 border border-slate-300 rounded-xl text-slate-900 focus:outline-none focus:border-sky-500 focus:bg-white"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-medium text-slate-700 mb-1">
                      Industry Vertical *
                    </label>
                    <select
                      value={formData.industrySector}
                      onChange={e => setFormData({ ...formData, industrySector: e.target.value })}
                      className="w-full px-3.5 py-2.5 text-xs sm:text-sm bg-slate-50 border border-slate-300 rounded-xl text-slate-800 focus:outline-none focus:border-sky-500 focus:bg-white"
                    >
                      {industryOptions.map(ind => (
                        <option key={ind} value={ind}>{ind}</option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-medium text-slate-700 mb-1">
                      Plant Location / Industrial Area *
                    </label>
                    <select
                      value={formData.location}
                      onChange={e => setFormData({ ...formData, location: e.target.value })}
                      className="w-full px-3.5 py-2.5 text-xs sm:text-sm bg-slate-50 border border-slate-300 rounded-xl text-slate-800 focus:outline-none focus:border-sky-500 focus:bg-white"
                    >
                      <option value="">Select Industrial Region...</option>
                      {indianStates.map(st => (
                        <option key={st} value={st}>{st}</option>
                      ))}
                    </select>
                  </div>
                </div>
              </div>

              {/* SECTION 2: Process & Equipment Scope */}
              <div className="space-y-4">
                <div className="flex items-center gap-2 text-xs font-mono font-bold uppercase text-sky-800 tracking-wider pb-2 border-b border-slate-100">
                  <Droplets className="w-4 h-4 text-sky-600" />
                  <span>2. Treatment Technology & Flow Sizing</span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-medium text-slate-700 mb-1">
                      Primary Water / Wastewater System *
                    </label>
                    <select
                      value={formData.selectedSolutions[0] || 'Effluent Treatment Plant (ETP)'}
                      onChange={e => setFormData({ ...formData, selectedSolutions: [e.target.value] })}
                      className="w-full px-3.5 py-2.5 text-xs sm:text-sm bg-slate-50 border border-slate-300 rounded-xl text-slate-800 focus:outline-none focus:border-sky-500 focus:bg-white"
                    >
                      {SOLUTIONS.map(sol => (
                        <option key={sol.id} value={sol.name}>{sol.name}</option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-medium text-slate-700 mb-1">
                      Required Capacity / Flow Rate *
                    </label>
                    <input
                      type="text"
                      required
                      value={formData.requiredCapacity}
                      onChange={e => setFormData({ ...formData, requiredCapacity: e.target.value })}
                      placeholder="e.g. 250 KLD or 15 m³/hr or 10,000 LPH"
                      className="w-full px-3.5 py-2.5 text-xs sm:text-sm bg-slate-50 border border-slate-300 rounded-xl text-slate-900 focus:outline-none focus:border-sky-500 focus:bg-white"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-medium text-slate-700 mb-1">
                      Raw Water / Influent Source
                    </label>
                    <select
                      value={formData.waterSourceType}
                      onChange={e => setFormData({ ...formData, waterSourceType: e.target.value })}
                      className="w-full px-3.5 py-2.5 text-xs sm:text-sm bg-slate-50 border border-slate-300 rounded-xl text-slate-800 focus:outline-none focus:border-sky-500 focus:bg-white"
                    >
                      <option value="Industrial Process Effluent">Industrial Process Effluent (High COD/BOD)</option>
                      <option value="Borewell / Groundwater">Borewell / Deep Groundwater (High TDS/Hardness)</option>
                      <option value="River / Canal / Surface Water">River / Canal / Surface Water (High Turbidity)</option>
                      <option value="Domestic Sewage / Township Blackwater">Domestic Sewage / Township Blackwater</option>
                      <option value="RO Reject / Hypersaline Stream">RO Reject / Hypersaline Effluent for ZLD</option>
                      <option value="Municipal Corporation Supply">Municipal / Industrial Water Supply</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-medium text-slate-700 mb-1">
                      Turnkey Scope
                    </label>
                    <select
                      value={formData.projectScope}
                      onChange={e => setFormData({ ...formData, projectScope: e.target.value })}
                      className="w-full px-3.5 py-2.5 text-xs sm:text-sm bg-slate-50 border border-slate-300 rounded-xl text-slate-800 focus:outline-none focus:border-sky-500 focus:bg-white"
                    >
                      <option value="Turnkey Supply + Erection + Commissioning">Turnkey Supply + Erection + Commissioning</option>
                      <option value="Equipment Supply Only (Ex-Works)">Equipment Supply Only (Ex-Works)</option>
                      <option value="Retrofit / Debottlenecking of Existing Plant">Retrofit / Debottlenecking of Existing Plant</option>
                      <option value="Annual Maintenance Contract (AMC) & Operations">Annual Maintenance Contract (AMC) & Operations</option>
                    </select>
                  </div>
                </div>
              </div>

              {/* SECTION 3: Raw Water Chemistry & Water Analysis */}
              <div className="space-y-4">
                <div className="flex items-center gap-2 text-xs font-mono font-bold uppercase text-sky-800 tracking-wider pb-2 border-b border-slate-100">
                  <Activity className="w-4 h-4 text-sky-600" />
                  <span>3. Raw Water Chemistry / Effluent Analysis (Optional)</span>
                </div>

                <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-3 font-mono">
                  <div>
                    <label className="block text-[11px] text-slate-500 mb-1">TDS (ppm)</label>
                    <input
                      type="text"
                      value={formData.inletWaterParams.tds}
                      onChange={e => setFormData({
                        ...formData,
                        inletWaterParams: { ...formData.inletWaterParams, tds: e.target.value }
                      })}
                      placeholder="e.g. 4500"
                      className="w-full px-3 py-2 text-xs bg-slate-50 border border-slate-300 rounded-lg text-slate-900 focus:bg-white focus:border-sky-500"
                    />
                  </div>

                  <div>
                    <label className="block text-[11px] text-slate-500 mb-1">COD (mg/L)</label>
                    <input
                      type="text"
                      value={formData.inletWaterParams.cod}
                      onChange={e => setFormData({
                        ...formData,
                        inletWaterParams: { ...formData.inletWaterParams, cod: e.target.value }
                      })}
                      placeholder="e.g. 6000"
                      className="w-full px-3 py-2 text-xs bg-slate-50 border border-slate-300 rounded-lg text-slate-900 focus:bg-white focus:border-sky-500"
                    />
                  </div>

                  <div>
                    <label className="block text-[11px] text-slate-500 mb-1">BOD (mg/L)</label>
                    <input
                      type="text"
                      value={formData.inletWaterParams.bod}
                      onChange={e => setFormData({
                        ...formData,
                        inletWaterParams: { ...formData.inletWaterParams, bod: e.target.value }
                      })}
                      placeholder="e.g. 2200"
                      className="w-full px-3 py-2 text-xs bg-slate-50 border border-slate-300 rounded-lg text-slate-900 focus:bg-white focus:border-sky-500"
                    />
                  </div>

                  <div>
                    <label className="block text-[11px] text-slate-500 mb-1">TSS (mg/L)</label>
                    <input
                      type="text"
                      value={formData.inletWaterParams.tss}
                      onChange={e => setFormData({
                        ...formData,
                        inletWaterParams: { ...formData.inletWaterParams, tss: e.target.value }
                      })}
                      placeholder="e.g. 450"
                      className="w-full px-3 py-2 text-xs bg-slate-50 border border-slate-300 rounded-lg text-slate-900 focus:bg-white focus:border-sky-500"
                    />
                  </div>

                  <div>
                    <label className="block text-[11px] text-slate-500 mb-1">pH Range</label>
                    <input
                      type="text"
                      value={formData.inletWaterParams.ph}
                      onChange={e => setFormData({
                        ...formData,
                        inletWaterParams: { ...formData.inletWaterParams, ph: e.target.value }
                      })}
                      placeholder="e.g. 6.5 - 8.5"
                      className="w-full px-3 py-2 text-xs bg-slate-50 border border-slate-300 rounded-lg text-slate-900 focus:bg-white focus:border-sky-500"
                    />
                  </div>

                  <div>
                    <label className="block text-[11px] text-slate-500 mb-1">Hardness</label>
                    <input
                      type="text"
                      value={formData.inletWaterParams.hardness}
                      onChange={e => setFormData({
                        ...formData,
                        inletWaterParams: { ...formData.inletWaterParams, hardness: e.target.value }
                      })}
                      placeholder="e.g. 600 ppm"
                      className="w-full px-3 py-2 text-xs bg-slate-50 border border-slate-300 rounded-lg text-slate-900 focus:bg-white focus:border-sky-500"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-medium text-slate-700 mb-1">
                    Or Paste Laboratory Water Test Report / Effluent Characteristics:
                  </label>
                  <textarea
                    rows={3}
                    value={formData.rawWaterReportText}
                    onChange={e => setFormData({ ...formData, rawWaterReportText: e.target.value })}
                    placeholder="Paste parameter report: e.g. Color: dark brown, Chlorides: 1800 ppm, Sulphates: 950 ppm, Heavy Metals: None..."
                    className="w-full px-3.5 py-2.5 text-xs sm:text-sm bg-slate-50 border border-slate-300 rounded-xl text-slate-900 font-mono focus:outline-none focus:border-sky-500 focus:bg-white"
                  />
                </div>
              </div>

              {/* SECTION 4: Timeline & Submit */}
              <div className="space-y-4">
                <div>
                  <label className="block text-xs font-medium text-slate-700 mb-1">
                    Target Execution Timeline
                  </label>
                  <div className="grid grid-cols-3 gap-3">
                    {['Immediate (< 1 Month)', '1 to 3 Months', '3 to 6 Months'].map(tl => (
                      <button
                        type="button"
                        key={tl}
                        onClick={() => setFormData({ ...formData, timeline: tl })}
                        className={`p-2.5 rounded-xl text-xs font-mono font-semibold border transition-all cursor-pointer ${
                          formData.timeline === tl
                            ? 'bg-sky-600 text-white border-sky-600 shadow-2xs'
                            : 'bg-slate-50 text-slate-600 border-slate-200 hover:text-slate-900'
                        }`}
                      >
                        {tl}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="pt-4 border-t border-slate-100 flex flex-col sm:flex-row items-center justify-between gap-4">
                  <div className="text-xs text-slate-500">
                    <ShieldCheck className="w-4 h-4 text-sky-600 inline mr-1" />
                    <span>Non-disclosure protected. Sizing by chemical engineers.</span>
                  </div>

                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full sm:w-auto px-8 py-3.5 rounded-xl bg-sky-600 hover:bg-sky-500 text-white font-mono font-bold text-xs uppercase tracking-wider flex items-center justify-center gap-2 shadow-2xs cursor-pointer disabled:opacity-50 transition-colors"
                  >
                    {isSubmitting ? (
                      <span>Validating Chemistry...</span>
                    ) : (
                      <>
                        <span>Submit Project RFQ</span>
                        <Send className="w-4 h-4" />
                      </>
                    )}
                  </button>
                </div>
              </div>
            </form>

            {/* Right Sidebar: Live RFQ Preview & Guarantees */}
            <div className="lg:col-span-4 space-y-6">
              
              {/* Live Proposal Summary Card */}
              <div className="p-6 rounded-2xl bg-white border border-slate-200 shadow-2xs space-y-4">
                <div className="text-xs font-mono font-bold uppercase text-sky-800 pb-2 border-b border-slate-100">
                  Live Enquiry Summary
                </div>

                <div className="space-y-2 text-xs font-mono">
                  <div className="flex justify-between">
                    <span className="text-slate-500">Plant System:</span>
                    <span className="font-bold text-slate-900 text-right">{formData.selectedSolutions[0]}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-500">Target Flow:</span>
                    <span className="font-bold text-sky-800">{formData.requiredCapacity || 'Pending'}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-500">Sector:</span>
                    <span className="font-bold text-slate-900">{formData.industrySector}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-500">Scope:</span>
                    <span className="font-bold text-slate-900 truncate max-w-[150px]">{formData.projectScope}</span>
                  </div>
                </div>

                <div className="p-3 rounded-xl bg-slate-50 border border-slate-200 text-[11px] text-slate-600 space-y-1">
                  <div className="font-bold text-slate-900">Expected Deliverables:</div>
                  <div>• Mass Balance & Hydraulic Calculation</div>
                  <div>• Preliminary Process Flow & P&ID Diagram</div>
                  <div>• Equipment Sizing & Itemized Capex/Opex</div>
                </div>
              </div>

              {/* Direct Help Desk */}
              <div className="p-6 rounded-2xl bg-white border border-slate-200 space-y-3 shadow-2xs">
                <h4 className="text-sm font-bold text-slate-900 font-heading">
                  Prefer Direct Technical Consultation?
                </h4>
                <p className="text-xs text-slate-600 leading-relaxed">
                  Call our application engineering team directly for urgent plant retrofits or pollution board compliance deadlines.
                </p>

                <div className="pt-2 space-y-2 text-xs font-mono">
                  <div className="flex items-center gap-2 text-slate-700">
                    <Phone className="w-3.5 h-3.5 text-sky-600" />
                    <span>+91 (079) 4890-2100 (Ahmedabad Works)</span>
                  </div>
                  <div className="flex items-center gap-2 text-slate-700">
                    <Mail className="w-3.5 h-3.5 text-sky-600" />
                    <span>rfq@aquaforge-water.in</span>
                  </div>
                </div>
              </div>

            </div>

          </div>
        )}

      </div>
    </div>
  );
};

