import { Industry } from '../types';

export const INDUSTRIES: Industry[] = [
  {
    id: 'pharmaceutical',
    name: 'Pharmaceutical & Life Sciences',
    subtitle: 'High-Purity Purified Water (PW/WFI) & Compliant Active Ingredient Effluent Treatment',
    slug: 'pharmaceutical',
    image: 'https://images.unsplash.com/photo-1584992236310-6edddc08acff?auto=format&fit=crop&w=1000&q=80',
    iconName: 'Pill',
    description: 'AquaForge delivers sanitary water purification compliant with USP/IP standards alongside robust ETP systems engineered to neutralize complex active pharmaceutical ingredients (APIs), antibiotics, and solvent-laden streams.',
    waterChallenges: [
      'High COD/TDS streams containing recalcitrant API molecules and bactericidal compounds that poison standard biological cultures',
      'Stringent requirements for ultra-low bioburden, TOC (<10 ppb), and endotoxin-free purified process water',
      'Regulatory compliance mandates from CPCB for Zero Liquid Discharge in pharmaceutical industrial clusters'
    ],
    inletOutletCharacteristics: [
      { param: 'TOC (Purified Water Loop)', rawEffluent: '500 – 2,000 ppb', treatedNorm: '< 10 ppb (USP / IP)' },
      { param: 'Conductivity (Purified Loop)', rawEffluent: '400 – 1,200 µS/cm', treatedNorm: '< 0.1 µS/cm (EDI Grade)' },
      { param: 'API Effluent COD', rawEffluent: '8,000 – 35,000 mg/L', treatedNorm: '< 250 mg/L (or ZLD Condensate)' },
      { param: 'Bioburden (CFU/100ml)', rawEffluent: '> 1,000 CFU', treatedNorm: '< 10 CFU/100ml' }
    ],
    recommendedSolutions: ['Industrial RO Systems', 'Continuous Electrodeionization (EDI)', 'Advanced Oxidation ETP', 'Zero Liquid Discharge (ZLD)'],
    recommendedProductIds: ['af-edi-40', 'af-ro-100', 'af-mb-50', 'af-zld-50', 'af-ozone-10'],
    typicalROI: '14 – 18 Months via solvent/water recovery & zero shutdown compliance assurance',
    complianceGuidelines: ['Indian Pharmacopoeia (IP) Purified Water Norms', 'US FDA / cGMP 21 CFR Part 11', 'CPCB API Discharge Guidelines'],
    featuredProjectSnippet: {
      title: '250 KLD High-Purity RO & API Effluent Recycling',
      capacity: '250 KLD',
      location: 'Hyderabad Pharma City, Telangana',
      achievement: 'Reduced freshwater footprint by 84% with validated TOC < 10 ppb loop'
    }
  },
  {
    id: 'food-beverage',
    name: 'Food & Beverage Processing',
    subtitle: 'Sanitary Process Water & High-Strength Organic Wastewater Remediation',
    slug: 'food-beverage',
    image: 'https://images.unsplash.com/photo-1581092580497-e0d23cbdf1dc?auto=format&fit=crop&w=1000&q=80',
    iconName: 'Utensils',
    description: 'Engineered for dairy processing, breweries, edible oil refineries, and snack manufacturing. We combine sanitary filtration for ingredients with high-rate anaerobic and aerobic biological systems for high BOD/COD wastewater.',
    waterChallenges: [
      'Heavy fat, oil, and grease (FOG) along with high biological oxygen demand (BOD > 3,000 mg/L)',
      'Severe seasonal volumetric and organic fluctuations (e.g. fruit pulping or dairy flush seasons)',
      'Strict FSSAI potable water quality requirements for steam and direct ingredient contact'
    ],
    inletOutletCharacteristics: [
      { param: 'BOD5', rawEffluent: '2,500 – 6,000 mg/L', treatedNorm: '< 30 mg/L' },
      { param: 'COD', rawEffluent: '5,000 – 14,000 mg/L', treatedNorm: '< 250 mg/L' },
      { param: 'Fats, Oil & Grease (FOG)', rawEffluent: '400 – 1,200 mg/L', treatedNorm: '< 10 mg/L' },
      { param: 'TSS', rawEffluent: '1,500 – 3,500 mg/L', treatedNorm: '< 50 mg/L' }
    ],
    recommendedSolutions: ['Dissolved Air Flotation (DAF)', 'High-Rate MBBR / Anaerobic ETP', 'Multi-Grade Sand Filters', 'Industrial Softeners'],
    recommendedProductIds: ['af-daf-60', 'af-etp-250', 'af-mbbr-200', 'af-soft-50', 'af-mgf-40'],
    typicalROI: '12 – 16 Months through biogas generation and cooling tower water recycling',
    complianceGuidelines: ['FSSAI Water Quality Guidelines', 'CPCB Food & Dairy Discharge Limits'],
    featuredProjectSnippet: {
      title: '800 KLD Turnkey Dairy & Food Wastewater Treatment',
      capacity: '800 KLD',
      location: 'Baddi Food Processing Hub, Himachal Pradesh',
      achievement: 'Achieved 95% FOG removal and recycled 500 KLD to boiler and cooling utilities'
    }
  },
  {
    id: 'textile',
    name: 'Textile & Dyeing Mills',
    subtitle: 'Zero Liquid Discharge & Total Salt/Brine Recovery for Dyeing Houses',
    slug: 'textile',
    image: 'https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&w=1000&q=80',
    iconName: 'Shirt',
    description: 'AquaForge specializes in closed-loop water and sodium chloride / sodium sulfate recovery for yarn, denim, and fabric dyeing units, enabling seamless compliance with strict zero-discharge mandates.',
    waterChallenges: [
      'Complex synthetic dyes causing high color intensity (Hazen > 800) and refractory chemical oxygen demand',
      'Extremely high salinity (TDS 15,000 to 45,000 ppm) with heavy hardness from processing salts',
      'Mandatory Zero Liquid Discharge (ZLD) enforcement in major textile hubs (Tirupur, Surat, Ludhiana)'
    ],
    inletOutletCharacteristics: [
      { param: 'Color', rawEffluent: '500 – 1,500 Hazen Units', treatedNorm: '< 5 Hazen (Colorless)' },
      { param: 'TDS (Total Dissolved Solids)', rawEffluent: '18,000 – 40,000 mg/L', treatedNorm: '< 100 mg/L (Permeate) / Zero Discharge' },
      { param: 'COD', rawEffluent: '3,000 – 8,000 mg/L', treatedNorm: '< 100 mg/L' },
      { param: 'Total Recovery Yield', rawEffluent: 'Raw Dye Effluent', treatedNorm: '> 95% Process Reuse' }
    ],
    recommendedSolutions: ['Zero Liquid Discharge (ZLD)', 'High-Pressure RO / DTRO', 'Multiple Effect Evaporation (MEE)', 'Ozone Decolorization'],
    recommendedProductIds: ['af-zld-50', 'af-zld-120', 'af-ro-500', 'af-ozone-10', 'af-crys-30'],
    typicalROI: '16 – 22 Months through salt recovery (NaCl reuse in dye baths) and groundwater cost savings',
    complianceGuidelines: ['CPCB Textile ZLD Mandate', 'Tamil Nadu / Gujarat SPCB Special Dyeing Consents'],
    featuredProjectSnippet: {
      title: '500 KLD Turnkey Textile ETP & ZLD Plant',
      capacity: '500 KLD',
      location: 'Surat Textile Park, Gujarat',
      achievement: 'Delivers 96% treated water recovery back to dyeing house and recovers 8.5 tons of pure salt daily'
    }
  },
  {
    id: 'chemical',
    name: 'Chemical & Specialty Synthetics',
    subtitle: 'Corrosion-Resistant Systems for Aggressive Chemical Wastewaters',
    slug: 'chemical',
    image: 'https://images.unsplash.com/photo-1504917599217-d4dc5ebe6122?auto=format&fit=crop&w=1000&q=80',
    iconName: 'FlaskConical',
    description: 'Engineered with specialty metallurgy (SS 316L, 2205 Duplex, Hastelloy, Titanium) to safely treat and concentrate corrosive, toxic, and high-chloride chemical synthesis effluent.',
    waterChallenges: [
      'Extreme pH swings (1.0 to 13.0) and hazardous dissolved inorganic salts and chlorides',
      'Presence of volatile organic compounds (VOCs) and bio-inhibitory biocides',
      'High thermal scaling tendencies in evaporators and membrane fouling risks'
    ],
    inletOutletCharacteristics: [
      { param: 'pH', rawEffluent: '1.5 – 12.5 (Extreme)', treatedNorm: '6.5 – 8.5 (Neutralized)' },
      { param: 'TDS', rawEffluent: '25,000 – 80,000 mg/L', treatedNorm: 'ZLD Solid Salt + Condensate < 50 ppm' },
      { param: 'Chlorides (Cl-)', rawEffluent: '12,000 – 45,000 mg/L', treatedNorm: 'Fully Segregated in Salt Cake' }
    ],
    recommendedSolutions: ['Forced Circulation MEE', 'High-Rate Chemical Coagulation', 'Disc Tube RO', 'Dryers & Crystallizers'],
    recommendedProductIds: ['af-zld-120', 'af-etp-500', 'af-crys-30', 'af-cdp-20', 'af-ro-250'],
    typicalROI: '18 – 24 Months through zero regulatory fines, by-product recovery, and water reuse',
    complianceGuidelines: ['CPCB Chemical Sector Directives', 'Hazardous Waste Management Rules'],
    featuredProjectSnippet: {
      title: '100 KLD Chemical Synthesis ZLD Evaporator Plant',
      capacity: '100 KLD',
      location: 'Dahej SEZ, Gujarat',
      achievement: 'Successfully handles 60,000 ppm chloride effluent with 2205 Duplex forced circulation MEE'
    }
  },
  {
    id: 'power',
    name: 'Power Generation & Thermal Plants',
    subtitle: 'Ultra-Pure Demineralized Boiler Feed & Cooling Tower Water Conservation',
    slug: 'power',
    image: 'https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=1000&q=80',
    iconName: 'Zap',
    description: 'High-capacity demineralization, condensate polishing, and cooling tower side-stream filtration plants engineered for continuous supercritical boiler uptime and strict specific water consumption limits.',
    waterChallenges: [
      'Boiler feed water requiring silica levels below 0.02 ppm to prevent turbine blade deposition',
      'Immense cooling tower evaporative losses and high cycles of concentration (COC) management',
      'Stringent Ministry of Power specific water consumption mandates (< 3.0 m³/MWh)'
    ],
    inletOutletCharacteristics: [
      { param: 'Reactive Silica (SiO2)', rawEffluent: '15 – 45 mg/L', treatedNorm: '< 0.02 mg/L (Boiler Feed)' },
      { param: 'Conductivity', rawEffluent: '800 – 2,500 µS/cm', treatedNorm: '< 0.1 µS/cm (Supercritical)' },
      { param: 'Total Hardness', rawEffluent: '350 – 850 mg/L', treatedNorm: 'Nil (< 1 mg/L)' }
    ],
    recommendedSolutions: ['Demineralization (DM) & Mixed Bed', 'High-Flux Ultrafiltration', 'Cooling Tower Side-Stream Filters', 'Industrial RO'],
    recommendedProductIds: ['af-dm-100', 'af-mb-50', 'af-ro-500', 'af-uf-200', 'af-dual-80'],
    typicalROI: '12 – 15 Months through turbine efficiency gains and zero scale tube failures',
    complianceGuidelines: ['CEA Thermal Power Water Guidelines', 'IS 1069 Boiler Water Standards'],
    featuredProjectSnippet: {
      title: '400 KLD High-Pressure Demineralization & CPU Unit',
      capacity: '400 KLD',
      location: 'Mundra Thermal Power Corridor, Gujarat',
      achievement: 'Maintained continuous silica < 0.015 ppm across 36 continuous months of operation'
    }
  },
  {
    id: 'automotive',
    name: 'Automotive & Heavy Engineering',
    subtitle: 'Paint Shop DI Water, Electroplating Rinse & Oily Wastewater Treatment',
    slug: 'automotive',
    image: 'https://images.unsplash.com/photo-1581092335397-9583fe92d232?auto=format&fit=crop&w=1000&q=80',
    iconName: 'Car',
    description: 'Turnkey treatment systems for cathodic electrodeposition (CED) paint shops, machining coolant emulsions, phosphating rinse lines, and automotive campus sewage recycling.',
    waterChallenges: [
      'Emulsified tramp oils, machining coolants, and phosphate/heavy metal rinse waters',
      'Ultra-strict conductivity and silica benchmarks for spot-free automotive paint rinsing',
      'High-volume campus sewage treatment for landscaping and cooling tower makeup'
    ],
    inletOutletCharacteristics: [
      { param: 'Oil & Grease (Coolants)', rawEffluent: '500 – 2,500 mg/L', treatedNorm: '< 5 mg/L' },
      { param: 'Paint Shop Rinse Conductivity', rawEffluent: '600 – 1,500 µS/cm', treatedNorm: '< 5 µS/cm (Spot Free)' },
      { param: 'Heavy Metals (Zn, Ni, Cr)', rawEffluent: '15 – 60 mg/L', treatedNorm: '< 0.5 mg/L' }
    ],
    recommendedSolutions: ['Physico-Chemical & DAF ETP', 'Paint Shop RO/DM Skids', 'Membrane Bioreactors (MBR)', 'Ultrafiltration'],
    recommendedProductIds: ['af-etp-250', 'af-daf-60', 'af-ro-100', 'af-mbr-100', 'af-clar-100'],
    typicalROI: '14 – 18 Months via reduced paint defects and closed-loop wash water recycling',
    complianceGuidelines: ['CPCB Automobile Engineering Standards', 'ISO 14001 Guidelines'],
    featuredProjectSnippet: {
      title: '120 KLD Integrated Oily ETP & Paint Shop Demineralizer',
      capacity: '120 KLD',
      location: 'Chakan Automotive Hub, Pune, Maharashtra',
      achievement: '99% oil removal and 85% water recovery back to pre-treatment washing line'
    }
  },
  {
    id: 'paper',
    name: 'Pulp & Paper Manufacturing',
    subtitle: 'High-Volume Lignin & Color Removal and Process Water Clarification',
    slug: 'paper',
    image: 'https://images.unsplash.com/photo-1509391365360-2e959784a276?auto=format&fit=crop&w=1000&q=80',
    iconName: 'FileText',
    description: 'High-capacity clarification, anaerobic digestion, and advanced bio-polishing systems designed to handle massive volumes of fiber-laden, black liquor, and bleaching wastewater.',
    waterChallenges: [
      'High suspended fiber loads causing severe pump cavitation and clarifier choking',
      'Deep brown color caused by dissolved lignins and chlorinated organic compounds (AOX)',
      'Substantial daily water volumes requiring high-rate, low-energy treatment equipment'
    ],
    inletOutletCharacteristics: [
      { param: 'TSS (Pulp Fibers)', rawEffluent: '2,000 – 5,000 mg/L', treatedNorm: '< 30 mg/L' },
      { param: 'COD', rawEffluent: '3,500 – 9,000 mg/L', treatedNorm: '< 200 mg/L' },
      { param: 'Color (Lignins)', rawEffluent: '800 – 2,500 Hazen', treatedNorm: '< 50 Hazen' }
    ],
    recommendedSolutions: ['High-Rate Clarifiers (HRSCC)', 'DAF Fiber Recovery Units', 'Anaerobic Digestors', 'Multi-Grade Filtration'],
    recommendedProductIds: ['af-clar-100', 'af-daf-60', 'af-etp-1000', 'af-mgf-40', 'af-dual-80'],
    typicalROI: '10 – 14 Months via valuable fiber recovery and reduced municipal water intake',
    complianceGuidelines: ['CPCB Pulp & Paper Industry Standards', 'CREP Compliance Reference'],
    featuredProjectSnippet: {
      title: '1.5 MLD Pulp Mill Fiber Recovery & ETP Polishing',
      capacity: '1,500 KLD',
      location: 'Vapi Industrial Corridor, Gujarat',
      achievement: 'Recovered 4.2 tons of usable pulp fiber daily and recycled 1.1 MLD back to pulpers'
    }
  },
  {
    id: 'healthcare',
    name: 'Healthcare & Multi-Specialty Hospitals',
    subtitle: 'Sterile Dialysis Water, Pathology RO & Hospital Sewage Disinfection',
    slug: 'healthcare',
    image: 'https://images.unsplash.com/photo-1584992236310-6edddc08acff?auto=format&fit=crop&w=1000&q=80',
    iconName: 'HeartPulse',
    description: 'High-reliability double-pass RO systems for hemodialysis and central sterile supply departments (CSSD), paired with biomedical liquid waste and hospital STP disinfection systems.',
    waterChallenges: [
      'Absolute zero-tolerance for endotoxins, heavy metals, and chloramines in hemodialysis water loops',
      'Presence of antibiotic residues, pathogens, and cytotoxic drugs in hospital sewage',
      'Limited basement space requiring 100% odor-free, vibration-free treatment equipment'
    ],
    inletOutletCharacteristics: [
      { param: 'Endotoxins (Dialysis)', rawEffluent: '> 2.0 EU/ml', treatedNorm: '< 0.03 EU/ml (Ultra-Pure)' },
      { param: 'Coliform Bacteria', rawEffluent: 'Millions / 100ml', treatedNorm: 'Zero / Nil Detected' },
      { param: 'Hospital Sewage BOD', rawEffluent: '300 – 500 mg/L', treatedNorm: '< 5 mg/L (MBR Polished)' }
    ],
    recommendedSolutions: ['Double Pass Medical RO', 'Membrane Bioreactor (MBR) STP', 'Ozone & UV Disinfection', 'Water Softeners'],
    recommendedProductIds: ['af-mbr-100', 'af-ro-100', 'af-soft-50', 'af-ozone-10', 'af-edi-40'],
    typicalROI: 'Critical compliance & patient safety asset with zero downtime guarantee',
    complianceGuidelines: ['AAMI / ISO 23500 Hemodialysis Water Standards', 'Bio-Medical Waste Management Rules'],
    featuredProjectSnippet: {
      title: '50 KLD MBR Hospital STP & CSSD Double Pass RO',
      capacity: '50 KLD',
      location: 'Chennai Healthcare City, Tamil Nadu',
      achievement: 'Odorless basement installation delivering pathogen-free water for cooling and gardens'
    }
  },
  {
    id: 'hospitality',
    name: 'Hospitality & Commercial SEZs',
    subtitle: 'Odorless In-Building STP & High-Recovery Cooling Tower Water Recycling',
    slug: 'hospitality',
    image: 'https://images.unsplash.com/photo-1541888946425-d0fbb18086f6?auto=format&fit=crop&w=1000&q=80',
    iconName: 'Building',
    description: 'Compact, silent, odor-free packaged sewage treatment and softening plants tailored for luxury hotels, commercial IT parks, and high-rise developments.',
    waterChallenges: [
      'Tight basement footprint constraints with zero tolerance for noise, vibration, or sewer odor',
      'High municipal water procurement costs for HVAC cooling tower evaporative makeup',
      'Variable peak load surges during events, conferences, and occupancy spikes'
    ],
    inletOutletCharacteristics: [
      { param: 'BOD', rawEffluent: '250 – 400 mg/L', treatedNorm: '< 5 mg/L (Odorless)' },
      { param: 'Turbidity', rawEffluent: '50 – 150 NTU', treatedNorm: '< 0.5 NTU' },
      { param: 'Total Hardness (Softener)', rawEffluent: '300 – 600 mg/L', treatedNorm: '< 5 mg/L' }
    ],
    recommendedSolutions: ['Packaged MBR / MBBR STP', 'Industrial Water Softeners', 'Dual Media Filters', 'UV Disinfection'],
    recommendedProductIds: ['af-stp-150', 'af-mbr-100', 'af-soft-50', 'af-mgf-40', 'af-acf-40'],
    typicalROI: '10 – 14 Months via 65% reduction in commercial water tanker purchases',
    complianceGuidelines: ['NGT Sewage Benchmark Norms', 'State Pollution Control Board Consents'],
    featuredProjectSnippet: {
      title: '200 KLD Basement MBR STP & Water Softening Skid',
      capacity: '200 KLD',
      location: 'Whitefield IT Park, Bengaluru, Karnataka',
      achievement: '100% cooling tower makeup supplied from recycled sewage with zero ambient odor'
    }
  },
  {
    id: 'infrastructure',
    name: 'Municipal & Industrial Infrastructure',
    subtitle: 'Large-Scale Potable Water Clarification & Common Effluent Treatment (CETP)',
    slug: 'infrastructure',
    image: 'https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&w=1000&q=80',
    iconName: 'Landmark',
    description: 'Engineered for industrial development corporations (GIDC, MIDC, KIADB, TSIIC), smart city utility boards, and mega industrial corridors requiring reliable, large-scale water treatment.',
    waterChallenges: [
      'Massive seasonal raw water turbidity surges in river and canal intakes (up to 500+ NTU)',
      'Diverse combined wastewater chemistries in Common Effluent Treatment Plants (CETPs)',
      'Need for rugged, 24/7 automated plant operation with SCADA and telemetry'
    ],
    inletOutletCharacteristics: [
      { param: 'Intake Turbidity', rawEffluent: '50 – 500 NTU', treatedNorm: '< 1.0 NTU (IS 10500)' },
      { param: 'CETP Combined COD', rawEffluent: '3,000 – 8,000 mg/L', treatedNorm: '< 250 mg/L' },
      { param: 'Flow Capacity', rawEffluent: 'Raw River Intake', treatedNorm: '1 MLD to 50 MLD Continuous' }
    ],
    recommendedSolutions: ['High-Rate Solids Contact Clarifiers (HRSCC)', 'Industrial WTP & Pretreatment', 'Mega SBR / MBBR Plants', 'Central SCADA'],
    recommendedProductIds: ['af-etp-1000', 'af-sbr-500', 'af-clar-100', 'af-dual-80', 'af-panel-plc'],
    typicalROI: 'Long-term regional water security and continuous industrial park enablement',
    complianceGuidelines: ['CPHEEO Water Supply & Sewage Manual', 'CPCB CETP Discharge Guidelines'],
    featuredProjectSnippet: {
      title: '1.2 MLD Common Effluent Polishing & Desalination Plant',
      capacity: '1,200 KLD',
      location: 'Pithampur Industrial Corridor, Madhya Pradesh',
      achievement: 'Stabilized park-wide effluent compliance across 40+ diverse manufacturing units'
    }
  }
];
