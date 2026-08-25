import { ComplianceStandard } from '../types';

export const COMPLIANCE_FRAMEWORK = [
  {
    id: 'iso-9001',
    badge: 'ISO 9001:2015',
    title: 'Quality Management Framework',
    description: 'Design, vessel fabrication, orbital welding, and hydrostatic testing aligned with international QA/QC benchmarks.',
    organization: 'International ISO Guidelines'
  },
  {
    id: 'iso-14001',
    badge: 'ISO 14001:2015',
    title: 'Environmental Management',
    description: 'Effluent recovery architectures engineered for maximum water recycling (>95%) and minimum specific power consumption.',
    organization: 'Environmental Framework'
  },
  {
    id: 'asme-is2825',
    badge: 'ASME / IS 2825',
    title: 'Pressure Vessel Codes',
    description: 'Unfired pressure vessels, sand/carbon filters, and RO housing skids fabricated to ASME Section VIII Div 1 & IS 2825 standards.',
    organization: 'Pressure Vessel Standards'
  },
  {
    id: 'cpcb-spcb',
    badge: 'CPCB / SPCB',
    title: 'Pollution Board Norms',
    description: 'Guaranteed outlet treated parameters meeting Central & State Pollution Control Board discharge and ZLD consent directives.',
    organization: 'Indian Regulatory Norms'
  }
];

export const TECHNICAL_STANDARDS = [
  { code: 'IS 10500:2012', name: 'Potable Drinking Water Standards' },
  { code: 'IS 2825', name: 'Unfired Pressure Vessels Construction' },
  { code: 'ASME Sec VIII', name: 'Boiler & Pressure Vessel Code' },
  { code: 'CPHEEO', name: 'Manual on Sewerage & Sewage Treatment' },
  { code: 'IEC 61439', name: 'Low-Voltage Switchgear & PLC Automation' }
];

export const COMPLIANCE_STANDARDS: ComplianceStandard[] = [
  {
    id: 'iso-9001',
    code: 'ISO 9001:2015 Framework',
    title: 'Quality Management Systems Reference',
    body: 'Engineering, fabrication, component traceability, and hydrostatic testing aligned with international industrial QA/QC protocols.',
    relevance: 'Design & Fabrication Reference',
    iconType: 'shield'
  },
  {
    id: 'iso-14001',
    code: 'ISO 14001:2015 Framework',
    title: 'Environmental Management Principles',
    body: 'System architectures optimized for sludge reduction, lower specific energy consumption, and high recycling yields.',
    relevance: 'Eco-Efficiency Framework',
    iconType: 'leaf'
  },
  {
    id: 'iso-45001',
    code: 'ISO 45001:2018 Framework',
    title: 'Occupational Health & Safety Engineering',
    body: 'Safe chemical dosing skids, pressure relief failsafes, emergency interlocks, and ergonomically laid-out maintenance access.',
    relevance: 'Plant Safety Design',
    iconType: 'hard-hat'
  },
  {
    id: 'bis-standards',
    code: 'BIS Standards Reference',
    title: 'IS 10500:2012 & Equipment Codes',
    body: 'Drinking water and process water purity benchmarks; pressure vessel fabrication in accordance with IS 2825 / ASME Sec VIII.',
    relevance: 'Equipment & Water Purity',
    iconType: 'award'
  },
  {
    id: 'cpheeo-guidelines',
    code: 'CPHEEO Manual Reference',
    title: 'Water Supply & Sewage Treatment Manuals',
    body: 'Hydraulic retention calculations, aeration kinetics, and civil design standards engineered according to CPHEEO guidelines.',
    relevance: 'STP & Civil Engineering',
    iconType: 'book-open'
  },
  {
    id: 'cpcb-norms',
    code: 'CPCB & SPCB Norms',
    title: 'Industrial Effluent Discharge Norms',
    body: 'Target outlet standards designed to meet or exceed State Pollution Control Board discharge and Zero Liquid Discharge consents.',
    relevance: 'Regulatory Compliance',
    iconType: 'file-check'
  }
];

export const TRUSTED_CLIENTS = [
  { name: 'Arvex Industries', segment: 'Heavy Manufacturing', city: 'Surat' },
  { name: 'Nexora Chemicals', segment: 'Specialty Chemicals', city: 'Dahej' },
  { name: 'Pragati Foods Ltd', segment: 'Food & Dairy', city: 'Baddi' },
  { name: 'Indus Pharma Corp', segment: 'Active Pharmaceutical', city: 'Hyderabad' },
  { name: 'Vertex Textiles', segment: 'Dyeing & Denim', city: 'Tirupur' },
  { name: 'Mahira Engineering', segment: 'Automotive Components', city: 'Pune' },
  { name: 'Trishul Papers', segment: 'Kraft & Pulp Mills', city: 'Vapi' },
  { name: 'Sankalp Healthcare', segment: 'Multi-Specialty Hospital', city: 'Chennai' },
  { name: 'Urja Power Grid', segment: 'Thermal Power Generation', city: 'Mundra' },
  { name: 'Aura Hospitality SEZ', segment: 'Commercial Real Estate', city: 'Bengaluru' }
];
