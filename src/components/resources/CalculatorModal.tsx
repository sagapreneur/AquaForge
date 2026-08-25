import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Calculator, ArrowRight } from 'lucide-react';

interface CalculatorModalProps {
  isOpen: boolean;
  onClose: () => void;
  onRequestRFQ: (prefill?: { solutionName?: string; productModel?: string }) => void;
}

export const CalculatorModal: React.FC<CalculatorModalProps> = ({
  isOpen,
  onClose,
  onRequestRFQ
}) => {
  const [activeTab, setActiveTab] = useState<'ro' | 'etp' | 'softener'>('ro');

  // RO State
  const [roCapacityKLD, setRoCapacityKLD] = useState<number>(100);
  const [roRecoveryPct, setRoRecoveryPct] = useState<number>(75);
  const [roOperatingHours, setRoOperatingHours] = useState<number>(20);
  const [roFeedTDS, setRoFeedTDS] = useState<number>(2500);

  // ETP State
  const [etpFlowKLD, setEtpFlowKLD] = useState<number>(250);
  const [etpRawCOD, setEtpRawCOD] = useState<number>(4500);
  const [etpTargetCOD, setEtpTargetCOD] = useState<number>(100);
  const [etpHRTHours, setEtpHRTHours] = useState<number>(16);

  // Softener State
  const [softenerFlowM3, setSoftenerFlowM3] = useState<number>(10);
  const [softenerHardnessPPM, setSoftenerHardnessPPM] = useState<number>(450);
  const [softenerRunHours, setSoftenerRunHours] = useState<number>(12);

  if (!isOpen) return null;

  // RO Calculations
  const roHourlyPermeateM3 = roCapacityKLD / roOperatingHours;
  const roHourlyFeedM3 = roHourlyPermeateM3 / (roRecoveryPct / 100);
  const roHourlyRejectM3 = roHourlyFeedM3 - roHourlyPermeateM3;
  const roRejectTDS = Math.round(roFeedTDS / (1 - roRecoveryPct / 100));
  const estimatedMembranes = Math.ceil((roHourlyPermeateM3 * 1000) / (18 * 40)); // 18 LMH, 40m2 per 8040 membrane

  // ETP Calculations
  const dailyCODLoadKg = (etpFlowKLD * etpRawCOD) / 1000;
  const eqTankVolumeM3 = Math.round((etpFlowKLD / 24) * etpHRTHours * 1.15); // with freeboard
  const codRemovedDaily = (etpFlowKLD * (etpRawCOD - etpTargetCOD)) / 1000;
  const aerationAirCFM = Math.round((codRemovedDaily * 1.8 * 1000) / (24 * 60 * 0.28)); // Oxygen stoichiometry approx

  // Softener Calculations
  const totalHardnessGrams = softenerFlowM3 * softenerRunHours * softenerHardnessPPM;
  const resinVolumeLiters = Math.round(totalHardnessGrams / 50); // ~50 g CaCO3 capacity per liter of strong cation resin
  const saltPerRegenKg = Math.round((resinVolumeLiters * 140) / 1000); // 140g NaCl/L resin

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 overflow-y-auto">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 bg-slate-900/60 backdrop-blur-xs"
        />

        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 15 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 15 }}
          transition={{ type: 'spring', damping: 25, stiffness: 300 }}
          className="relative w-full max-w-3xl bg-white border border-slate-200 rounded-2xl shadow-2xl overflow-hidden z-10 my-8 text-slate-900"
        >
          {/* Header */}
          <div className="flex items-center justify-between px-6 py-4 border-b border-slate-200 bg-slate-50">
            <div className="flex items-center gap-2.5">
              <div className="w-9 h-9 rounded-lg bg-sky-50 text-sky-700 border border-sky-200 flex items-center justify-center">
                <Calculator className="w-5 h-5" />
              </div>
              <div>
                <h3 className="text-base sm:text-lg font-bold text-slate-900 font-heading">
                  Industrial Water Treatment Sizing Calculators
                </h3>
                <p className="text-xs text-slate-500">
                  Preliminary Mass Balance & Process Hydraulic Estimations
                </p>
              </div>
            </div>
            <button
              onClick={onClose}
              className="p-1.5 rounded-lg text-slate-400 hover:text-slate-700 hover:bg-slate-200 transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Calculator Tabs */}
          <div className="flex border-b border-slate-200 bg-slate-50 px-6 pt-3 gap-2">
            <button
              onClick={() => setActiveTab('ro')}
              className={`pb-3 px-3 text-xs font-mono font-bold uppercase tracking-wider border-b-2 transition-all cursor-pointer ${
                activeTab === 'ro'
                  ? 'border-sky-600 text-sky-700'
                  : 'border-transparent text-slate-500 hover:text-slate-900'
              }`}
            >
              RO Recovery & Membrane Flux
            </button>
            <button
              onClick={() => setActiveTab('etp')}
              className={`pb-3 px-3 text-xs font-mono font-bold uppercase tracking-wider border-b-2 transition-all cursor-pointer ${
                activeTab === 'etp'
                  ? 'border-sky-600 text-sky-700'
                  : 'border-transparent text-slate-500 hover:text-slate-900'
              }`}
            >
              ETP Volume & COD Load
            </button>
            <button
              onClick={() => setActiveTab('softener')}
              className={`pb-3 px-3 text-xs font-mono font-bold uppercase tracking-wider border-b-2 transition-all cursor-pointer ${
                activeTab === 'softener'
                  ? 'border-sky-600 text-sky-700'
                  : 'border-transparent text-slate-500 hover:text-slate-900'
              }`}
            >
              Softener Resin Sizing
            </button>
          </div>

          {/* Calculator Body */}
          <div className="p-6 max-h-[70vh] overflow-y-auto space-y-6">
            
            {/* TAB 1: RO CALCULATOR */}
            {activeTab === 'ro' && (
              <div className="space-y-6">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-medium text-slate-700 mb-1">
                      Required Permeate Capacity (KLD):
                    </label>
                    <input
                      type="number"
                      min="5"
                      max="5000"
                      value={roCapacityKLD}
                      onChange={e => setRoCapacityKLD(Number(e.target.value))}
                      className="w-full px-3.5 py-2 text-sm bg-slate-50 border border-slate-300 rounded-lg text-slate-900 font-mono focus:bg-white focus:border-sky-500 focus:outline-none"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-medium text-slate-700 mb-1">
                      Target System Recovery (%):
                    </label>
                    <input
                      type="number"
                      min="50"
                      max="95"
                      value={roRecoveryPct}
                      onChange={e => setRoRecoveryPct(Number(e.target.value))}
                      className="w-full px-3.5 py-2 text-sm bg-slate-50 border border-slate-300 rounded-lg text-slate-900 font-mono focus:bg-white focus:border-sky-500 focus:outline-none"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-medium text-slate-700 mb-1">
                      Operating Hours Per Day:
                    </label>
                    <input
                      type="number"
                      min="8"
                      max="24"
                      value={roOperatingHours}
                      onChange={e => setRoOperatingHours(Number(e.target.value))}
                      className="w-full px-3.5 py-2 text-sm bg-slate-50 border border-slate-300 rounded-lg text-slate-900 font-mono focus:bg-white focus:border-sky-500 focus:outline-none"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-medium text-slate-700 mb-1">
                      Feed TDS (ppm / mg/L):
                    </label>
                    <input
                      type="number"
                      min="500"
                      max="35000"
                      value={roFeedTDS}
                      onChange={e => setRoFeedTDS(Number(e.target.value))}
                      className="w-full px-3.5 py-2 text-sm bg-slate-50 border border-slate-300 rounded-lg text-slate-900 font-mono focus:bg-white focus:border-sky-500 focus:outline-none"
                    />
                  </div>
                </div>

                {/* Sizing Output Cards */}
                <div className="p-5 rounded-xl bg-slate-50 border border-slate-200 space-y-4">
                  <div className="text-xs font-mono font-bold uppercase text-sky-800">
                    Engineered Output Metrics
                  </div>

                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-center">
                    <div className="p-3 rounded-lg bg-white border border-slate-200 shadow-2xs">
                      <div className="text-xs text-slate-500 font-mono">Feed Flow</div>
                      <div className="text-lg font-mono font-black text-slate-900">
                        {roHourlyFeedM3.toFixed(1)} <span className="text-xs text-sky-700 font-normal">m³/hr</span>
                      </div>
                    </div>
                    <div className="p-3 rounded-lg bg-white border border-slate-200 shadow-2xs">
                      <div className="text-xs text-slate-500 font-mono">Permeate Flow</div>
                      <div className="text-lg font-mono font-black text-slate-900">
                        {roHourlyPermeateM3.toFixed(1)} <span className="text-xs text-sky-700 font-normal">m³/hr</span>
                      </div>
                    </div>
                    <div className="p-3 rounded-lg bg-white border border-slate-200 shadow-2xs">
                      <div className="text-xs text-slate-500 font-mono">Reject Flow</div>
                      <div className="text-lg font-mono font-black text-slate-900">
                        {roHourlyRejectM3.toFixed(1)} <span className="text-xs text-sky-700 font-normal">m³/hr</span>
                      </div>
                    </div>
                    <div className="p-3 rounded-lg bg-white border border-slate-200 shadow-2xs">
                      <div className="text-xs text-slate-500 font-mono">Est. Reject TDS</div>
                      <div className="text-lg font-mono font-black text-sky-700">
                        {roRejectTDS.toLocaleString()} <span className="text-xs text-slate-500 font-normal">ppm</span>
                      </div>
                    </div>
                  </div>

                  <div className="text-xs text-slate-600 pt-2 border-t border-slate-200 flex items-center justify-between">
                    <span>Estimated 8040 Membrane Elements Needed: <strong className="text-slate-900">~{estimatedMembranes} Elements</strong></span>
                    <span className="text-sky-700 font-medium">Basis: 18 LMH Flux</span>
                  </div>
                </div>
              </div>
            )}

            {/* TAB 2: ETP CALCULATOR */}
            {activeTab === 'etp' && (
              <div className="space-y-6">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-medium text-slate-700 mb-1">
                      Daily Effluent Flow (KLD):
                    </label>
                    <input
                      type="number"
                      min="10"
                      max="10000"
                      value={etpFlowKLD}
                      onChange={e => setEtpFlowKLD(Number(e.target.value))}
                      className="w-full px-3.5 py-2 text-sm bg-slate-50 border border-slate-300 rounded-lg text-slate-900 font-mono focus:bg-white focus:border-sky-500 focus:outline-none"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-medium text-slate-700 mb-1">
                      Inlet Effluent COD (mg/L):
                    </label>
                    <input
                      type="number"
                      min="500"
                      max="50000"
                      value={etpRawCOD}
                      onChange={e => setEtpRawCOD(Number(e.target.value))}
                      className="w-full px-3.5 py-2 text-sm bg-slate-50 border border-slate-300 rounded-lg text-slate-900 font-mono focus:bg-white focus:border-sky-500 focus:outline-none"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-medium text-slate-700 mb-1">
                      Target Discharge COD (mg/L):
                    </label>
                    <input
                      type="number"
                      min="10"
                      max="250"
                      value={etpTargetCOD}
                      onChange={e => setEtpTargetCOD(Number(e.target.value))}
                      className="w-full px-3.5 py-2 text-sm bg-slate-50 border border-slate-300 rounded-lg text-slate-900 font-mono focus:bg-white focus:border-sky-500 focus:outline-none"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-medium text-slate-700 mb-1">
                      Equalization Tank HRT (Hours):
                    </label>
                    <input
                      type="number"
                      min="8"
                      max="48"
                      value={etpHRTHours}
                      onChange={e => setEtpHRTHours(Number(e.target.value))}
                      className="w-full px-3.5 py-2 text-sm bg-slate-50 border border-slate-300 rounded-lg text-slate-900 font-mono focus:bg-white focus:border-sky-500 focus:outline-none"
                    />
                  </div>
                </div>

                {/* Sizing Output Cards */}
                <div className="p-5 rounded-xl bg-slate-50 border border-slate-200 space-y-4">
                  <div className="text-xs font-mono font-bold uppercase text-sky-800">
                    ETP Civil & Aeration Sizing Outputs
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-center">
                    <div className="p-3 rounded-lg bg-white border border-slate-200 shadow-2xs">
                      <div className="text-xs text-slate-500 font-mono">Daily COD Load</div>
                      <div className="text-lg font-mono font-black text-slate-900">
                        {dailyCODLoadKg.toFixed(1)} <span className="text-xs text-sky-700 font-normal">kg/day</span>
                      </div>
                    </div>
                    <div className="p-3 rounded-lg bg-white border border-slate-200 shadow-2xs">
                      <div className="text-xs text-slate-500 font-mono">Equalization Tank Vol</div>
                      <div className="text-lg font-mono font-black text-slate-900">
                        {eqTankVolumeM3} <span className="text-xs text-sky-700 font-normal">m³</span>
                      </div>
                    </div>
                    <div className="p-3 rounded-lg bg-white border border-slate-200 shadow-2xs">
                      <div className="text-xs text-slate-500 font-mono">Aeration Blower Air</div>
                      <div className="text-lg font-mono font-black text-sky-700">
                        {aerationAirCFM.toLocaleString()} <span className="text-xs text-slate-500 font-normal">CFM</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* TAB 3: SOFTENER CALCULATOR */}
            {activeTab === 'softener' && (
              <div className="space-y-6">
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <div>
                    <label className="block text-xs font-medium text-slate-700 mb-1">
                      Flow Rate (m³/hr):
                    </label>
                    <input
                      type="number"
                      min="1"
                      max="100"
                      value={softenerFlowM3}
                      onChange={e => setSoftenerFlowM3(Number(e.target.value))}
                      className="w-full px-3.5 py-2 text-sm bg-slate-50 border border-slate-300 rounded-lg text-slate-900 font-mono focus:bg-white focus:border-sky-500 focus:outline-none"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-medium text-slate-700 mb-1">
                      Raw Total Hardness (ppm as CaCO3):
                    </label>
                    <input
                      type="number"
                      min="50"
                      max="2000"
                      value={softenerHardnessPPM}
                      onChange={e => setSoftenerHardnessPPM(Number(e.target.value))}
                      className="w-full px-3.5 py-2 text-sm bg-slate-50 border border-slate-300 rounded-lg text-slate-900 font-mono focus:bg-white focus:border-sky-500 focus:outline-none"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-medium text-slate-700 mb-1">
                      Operating Run Between Regens (Hours):
                    </label>
                    <input
                      type="number"
                      min="4"
                      max="48"
                      value={softenerRunHours}
                      onChange={e => setSoftenerRunHours(Number(e.target.value))}
                      className="w-full px-3.5 py-2 text-sm bg-slate-50 border border-slate-300 rounded-lg text-slate-900 font-mono focus:bg-white focus:border-sky-500 focus:outline-none"
                    />
                  </div>
                </div>

                {/* Sizing Output Cards */}
                <div className="p-5 rounded-xl bg-slate-50 border border-slate-200 space-y-4">
                  <div className="text-xs font-mono font-bold uppercase text-sky-800">
                    Resin & Salt Regeneration Sizing
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-center">
                    <div className="p-3 rounded-lg bg-white border border-slate-200 shadow-2xs">
                      <div className="text-xs text-slate-500 font-mono">Cation Resin Required</div>
                      <div className="text-xl font-mono font-black text-slate-900">
                        {resinVolumeLiters.toLocaleString()} <span className="text-xs text-sky-700 font-normal">Liters</span>
                      </div>
                    </div>
                    <div className="p-3 rounded-lg bg-white border border-slate-200 shadow-2xs">
                      <div className="text-xs text-slate-500 font-mono">NaCl Salt / Regeneration</div>
                      <div className="text-xl font-mono font-black text-sky-700">
                        {saltPerRegenKg.toLocaleString()} <span className="text-xs text-slate-500 font-normal">kg</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            )}

          </div>

          {/* Footer Action */}
          <div className="p-5 border-t border-slate-200 bg-slate-50 flex flex-col sm:flex-row items-center justify-between gap-3">
            <span className="text-xs text-slate-500">
              Need a formal validated engineering sizing calculation?
            </span>
            <button
              onClick={() => {
                onClose();
                onRequestRFQ({ solutionName: activeTab === 'ro' ? 'Industrial Reverse Osmosis Systems' : activeTab === 'etp' ? 'Effluent Treatment Plants (ETP)' : 'Industrial Water Softeners' });
              }}
              className="w-full sm:w-auto px-6 py-2.5 rounded-lg bg-sky-600 hover:bg-sky-500 text-white font-bold text-xs uppercase tracking-wider font-mono flex items-center justify-center gap-2 cursor-pointer transition-colors shadow-2xs"
            >
              <span>Request Detailed P&ID & Proposal</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>

        </motion.div>
      </div>
    </AnimatePresence>
  );
};

