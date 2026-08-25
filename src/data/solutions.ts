import { Solution } from '../types';

export const SOLUTIONS: Solution[] = [
  {
    id: 'etp',
    code: 'ETP',
    name: 'Effluent Treatment Plants',
    tagline: 'Customized Physico-Chemical & Biological Treatment for Complex Industrial Wastewater',
    description: 'Engineered to reduce high COD, BOD, TSS, heavy metals, and oil & grease from industrial effluent to meet stringent SPCB/CPCB discharge norms.',
    longOverview: 'AquaForge Effluent Treatment Plants (ETP) are custom-engineered systems designed around the specific chemical profile of your manufacturing effluent. Utilizing advanced physical separation, chemical precipitation, flash flocculation, lamella clarification, and high-rate biological reactors (MBBR/Activated Sludge/Anaerobic Digestors), our ETP systems guarantee reliable compliance and clear effluent suitable for secondary recycling or legal discharge.',
    iconName: 'Droplets',
    image: 'https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&w=1200&q=80',
    typicalCapacityRange: '10 KLD to 5,000+ KLD',
    processPhases: [
      {
        phase: 'Phase 01: Pre-treatment',
        title: 'Screening & Oil-Water Separation',
        description: 'Bar screens, grit chambers, and Corrugated Plate Interceptors (CPI) remove coarse solids and free floating oils.',
        techUsed: 'Fine Mechanical Screens, Oil Skimmers, CPI/DAF'
      },
      {
        phase: 'Phase 02: Physico-Chemical',
        title: 'Coagulation, Flocculation & Clarification',
        description: 'Automated chemical dosing of coagulants and poly-electrolytes followed by high-rate Lamella Plate Clarifiers.',
        techUsed: 'Flash Mixers, Lamella Clarifiers, Tube Settlers'
      },
      {
        phase: 'Phase 03: Biological Treatment',
        title: 'Aerobic & Anaerobic Biodegradation',
        description: 'Moving Bed Biofilm Reactors (MBBR) or Extended Aeration systems digest dissolved organic loads (BOD/COD).',
        techUsed: 'Virgin MBBR Media, Fine Bubble Diffusers, Root Blowers'
      },
      {
        phase: 'Phase 04: Tertiary Polishing',
        title: 'Filtration & Disinfection',
        description: 'Multi-Grade Sand Filters, Activated Carbon Filters, and Ozone/Chlorine dosing ensure sparkling clear treated water.',
        techUsed: 'Dual Media Pressure Vessels, Ozone Generators, Micron Cartridges'
      }
    ],
    keyBenefits: [
      'Guaranteed compliance with SPCB/CPCB discharge and consent-to-operate norms',
      'Compact footprint with high-rate Lamella clarifiers and MBBR technology',
      'Heavy-duty non-corrosive construction (FRP, Epoxy-Coated MS, SS 316)',
      'Automated PLC/SCADA control panel with continuous DO, pH, and flow telemetry',
      'Low chemical consumption through automated proportional dosing systems'
    ],
    targetParameters: [
      { parameter: 'BOD (Biochemical Oxygen Demand)', typicalInlet: '1,500 – 4,000', guaranteedOutlet: '< 30', unit: 'mg/L' },
      { parameter: 'COD (Chemical Oxygen Demand)', typicalInlet: '4,000 – 12,000', guaranteedOutlet: '< 250', unit: 'mg/L' },
      { parameter: 'Total Suspended Solids (TSS)', typicalInlet: '800 – 2,500', guaranteedOutlet: '< 50', unit: 'mg/L' },
      { parameter: 'Oil & Grease', typicalInlet: '100 – 500', guaranteedOutlet: '< 10', unit: 'mg/L' },
      { parameter: 'pH Range', typicalInlet: '4.0 – 10.5', guaranteedOutlet: '6.5 – 8.5', unit: 'pH' }
    ],
    recommendedIndustries: ['Chemical & Petrochemical', 'Textile & Dyeing', 'Pharmaceutical', 'Automotive', 'Food Processing', 'Paper & Pulp'],
    relatedProductIds: ['af-etp-250', 'af-etp-500', 'af-mbbr-200', 'af-daf-60', 'af-cdp-20'],
    complianceNorms: ['CPCB Industrial Standards', 'State Pollution Control Board Consent Terms', 'CPHEEO Industrial Guidelines']
  },
  {
    id: 'stp',
    code: 'STP',
    name: 'Sewage Treatment Plants',
    tagline: 'Odor-Free, Automated Sewage Treatment & Water Recycling for Commercial & Industrial Campuses',
    description: 'Advanced MBR, SBR, and MBBR biological treatment plants turning domestic and commercial campus sewage into high-grade water for cooling towers, flushing, and landscaping.',
    longOverview: 'AquaForge Sewage Treatment Plants (STP) deliver modern biological wastewater treatment engineered specifically for industrial townships, IT parks, commercial complexes, hotels, and hospital campuses. Our systems utilize cutting-edge Membrane Bioreactors (MBR) or Sequential Batch Reactors (SBR) to provide compact, odorless, low-maintenance operations that turn sewage into reusable water compliant with the highest NGT/CPCB standards.',
    iconName: 'Building2',
    image: 'https://images.unsplash.com/photo-1579684385127-1ef15d508118?auto=format&fit=crop&w=1200&q=80',
    typicalCapacityRange: '20 KLD to 10,000+ KLD',
    processPhases: [
      {
        phase: 'Phase 01: Inlet Screening & Equalization',
        title: 'Fine Screening & Homogenization',
        description: 'Auto-cleaning rotary bar screens eliminate rags and plastic debris, while aerated equalization prevents septic odors.',
        techUsed: 'Auto Drum Screens, Submersible Mixers, Coarse Bubble Aeration'
      },
      {
        phase: 'Phase 02: Biological Oxidation',
        title: 'Nutrient Removal & Sludge Digestion',
        description: 'Anoxic and aerobic zones drive nitrification, denitrification, and biological phosphorous removal.',
        techUsed: 'Anoxic Mixers, High-Efficiency Turbo Blowers, Fine Bubble Diffusers'
      },
      {
        phase: 'Phase 03: Solid-Liquid Separation',
        title: 'Membrane Filtration or Clarification',
        description: 'Submerged hollow-fiber MBR membranes (0.04 micron) provide absolute barrier filtration, eliminating secondary clarifiers.',
        techUsed: 'PVDF Reinforced MBR Modules, Permeate Suction Pumps'
      },
      {
        phase: 'Phase 04: Disinfection & Re-use',
        title: 'Ozonation & UV Disinfection',
        description: 'Chlorine-free disinfection ensures zero pathogen breakthrough, safe for HVAC cooling tower make-up and toilet flushing.',
        techUsed: 'Medium Pressure UV Reactors, Hydro-Pneumatic Booster Systems'
      }
    ],
    keyBenefits: [
      '100% Odor-free closed design suitable for basements and congested campuses',
      'Ultra-compact MBR footprint requiring up to 70% less land than conventional ASP',
      'NGT benchmark compliance: BOD < 10 mg/L, TSS < 10 mg/L, Turbidity < 1 NTU',
      'Water directly reusable in industrial cooling towers, boiler feed pretreatment, and horticulture',
      'Fully automated PLC systems with cloud-connected remote SCADA monitoring'
    ],
    targetParameters: [
      { parameter: 'BOD', typicalInlet: '250 – 400', guaranteedOutlet: '< 10', unit: 'mg/L' },
      { parameter: 'COD', typicalInlet: '500 – 800', guaranteedOutlet: '< 50', unit: 'mg/L' },
      { parameter: 'TSS', typicalInlet: '200 – 350', guaranteedOutlet: '< 5', unit: 'mg/L' },
      { parameter: 'Faecal Coliform', typicalInlet: '10^6 – 10^7', guaranteedOutlet: 'Nil / < 100', unit: 'MPN/100ml' },
      { parameter: 'Total Nitrogen', typicalInlet: '40 – 80', guaranteedOutlet: '< 10', unit: 'mg/L' }
    ],
    recommendedIndustries: ['Industrial Townships', 'Healthcare & Hospitals', 'Hospitality & Resorts', 'IT & Commercial Campuses', 'Automotive Plants'],
    relatedProductIds: ['af-stp-150', 'af-stp-300', 'af-sbr-500', 'af-mbr-100', 'af-mgf-40'],
    complianceNorms: ['NGT Sewage Discharge Standards (BOD < 10)', 'CPCB Urban Sewage Guidelines', 'State PCB Norms']
  },
  {
    id: 'ro',
    code: 'RO',
    name: 'Industrial Reverse Osmosis Systems',
    tagline: 'High-Recovery Membrane Desalination for Process Water, Boiler Feed & Effluent Recycling',
    description: 'Heavy-duty single and double pass RO skids engineered for high TDS raw water, brackish sources, seawater desalination, and ETP permeate recovery.',
    longOverview: 'AquaForge Industrial Reverse Osmosis (RO) systems are precision-engineered to produce high-purity demineralized water for critical industrial processes, boiler feed, cooling towers, and high-recovery wastewater recycling. Designed with energy recovery devices, automated CIP skids, and fouling-resistant low-energy polyamide spiral-wound membranes, our RO plants achieve up to 85–90% recovery with exceptional operational longevity.',
    iconName: 'Activity',
    image: 'https://images.unsplash.com/photo-1584992236310-6edddc08acff?auto=format&fit=crop&w=1200&q=80',
    typicalCapacityRange: '1,000 LPH to 200,000+ LPH (5,000 KLD)',
    processPhases: [
      {
        phase: 'Phase 01: Pre-treatment Conditioning',
        title: 'Media Filtration & Antiscalant Dosing',
        description: 'Dual media sand and carbon filtration followed by antiscalant and SMBS dosing to prevent scaling and free chlorine attack.',
        techUsed: 'FRP Vessels with Automatic Multiport Valves, Proportional Metering Pumps'
      },
      {
        phase: 'Phase 02: Micron Safety Barrier',
        title: 'High-Flow Cartridge Filtration',
        description: 'SS 316 cartridge housings with 5-micron and 1-micron spun polypropylene filters protect high-pressure pumps.',
        techUsed: 'SS316 Filter Housings, 5-Micron Meltblown Polypropylene Cartridges'
      },
      {
        phase: 'Phase 03: High-Pressure Membrane Separation',
        title: 'Crossflow Desalination',
        description: 'Vertical multistage SS 316 high pressure pumps drive feed water across 8-inch spiral wound industrial membranes.',
        techUsed: 'Grundfos/CNP SS316 High Pressure Pumps, FRP 300/450/1000 PSI Pressure Vessels'
      },
      {
        phase: 'Phase 04: Instrumentation & CIP',
        title: 'Online Monitoring & Recovery Optimization',
        description: 'Continuous digital flow meters, conductivity transmitters, ORP sensors, and integrated clean-in-place skid.',
        techUsed: 'Siemens/Schneider PLC, Burkert Conductivity Sensors, Dedicated CIP Skid'
      }
    ],
    keyBenefits: [
      'High salt rejection (up to 99.5%) and high water recovery (75% to 85% on brackish water)',
      'Energy-efficient high pressure pumps and variable frequency drives (VFD)',
      'Robust structural skids in SS 304 or structural steel with high-grade epoxy coating',
      'Automated permeate flush cycles during shutdowns to prevent membrane foulant bake-on',
      'Optional remote IoT cloud telemetry for flow, pressure, conductivity, and recovery trending'
    ],
    targetParameters: [
      { parameter: 'Total Dissolved Solids (TDS)', typicalInlet: '1,500 – 8,000', guaranteedOutlet: '< 30 – 50', unit: 'ppm / mg/L' },
      { parameter: 'Total Hardness (as CaCO3)', typicalInlet: '300 – 1,200', guaranteedOutlet: '< 5', unit: 'ppm' },
      { parameter: 'Silica (Reactive)', typicalInlet: '20 – 60', guaranteedOutlet: '< 1', unit: 'ppm' },
      { parameter: 'Conductivity', typicalInlet: '2,500 – 12,000', guaranteedOutlet: '< 50', unit: 'µS/cm' },
      { parameter: 'Recovery Rate', typicalInlet: 'Feed 100%', guaranteedOutlet: '75% – 85%', unit: '%' }
    ],
    recommendedIndustries: ['Pharmaceutical & Biotech', 'Power & Cogeneration', 'Chemical Manufacturing', 'Textiles', 'Food & Beverage', 'Automotive Paint Shops'],
    relatedProductIds: ['af-ro-100', 'af-ro-250', 'af-ro-500', 'af-swro-150', 'af-cip-30'],
    complianceNorms: ['IS 10500 Guidelines', 'ASME B31.3 Process Piping Codes', 'US FDA / USP Purified Water Guidelines']
  },
  {
    id: 'zld',
    code: 'ZLD',
    name: 'Zero Liquid Discharge Systems',
    tagline: 'Total Water Recovery & Solute Crystallization with Zero Environmental Discharge',
    description: 'Complete integrated thermal and membrane ZLD systems combining High Recovery RO, Multiple Effect Evaporators (MEE), and ATFD / Crystallizers to achieve >98% water recovery.',
    longOverview: 'AquaForge Zero Liquid Discharge (ZLD) plants provide end-to-end engineering to ensure total water circularity and strict regulatory compliance for highly polluting industries in sensitive ecological zones. By harmonizing High-Efficiency Reverse Osmosis (HERO/DTRO), Multiple Effect Evaporation (MEE) or Mechanical Vapour Recompression (MVR), and Agitated Thin Film Dryers (ATFD), we recover 98%+ of wastewater as high-purity condensate while recovering solid dry salts for authorized disposal or reuse.',
    iconName: 'Recycle',
    image: 'https://images.unsplash.com/photo-1516937941344-00b4e0337589?auto=format&fit=crop&w=1200&q=80',
    typicalCapacityRange: '10 KLD to 1,000+ KLD',
    processPhases: [
      {
        phase: 'Phase 01: High-Recovery Membrane Brine Concentration',
        title: 'Disc Tube RO / High-Pressure RO',
        description: 'Concentrates effluent TDS from 15,000 ppm to 70,000+ ppm at 120 bar pressure, reducing the volume sent to thermal evaporators by 70%.',
        techUsed: 'DTRO Modules, 120-Bar High Pressure Plunger Pumps'
      },
      {
        phase: 'Phase 02: Multiple Effect Evaporation',
        title: 'Falling Film / Forced Circulation Evaporator',
        description: 'Steam-heated multiple effects in SS 316L / Titanium metallurgy evaporate water vapor, concentrating brine up to saturation (~300,000 ppm).',
        techUsed: 'Falling Film & Forced Circulation Calendrias, Steam Jet Ejectors'
      },
      {
        phase: 'Phase 03: Thermal Crystallization',
        title: 'Agitated Thin Film Dryer (ATFD)',
        description: 'Heated mechanical scraper blades convert saturated brine slurry into dry, baggable solid inorganic salts (NaCl / Na2SO4).',
        techUsed: 'ATFD Units with Hard-Chromed Blades, Cyclone Separators, Salt Bagging Skids'
      },
      {
        phase: 'Phase 04: Process Condensate Polishing',
        title: 'Condensate Polishing Unit (CPU)',
        description: 'Stripped VOCs and trace carryover in condensate are polished through activated carbon and mixed bed for direct boiler feed.',
        techUsed: 'Condensate Stripping Towers, CPU Ion Exchange Polishers'
      }
    ],
    keyBenefits: [
      '100% compliance with strict Zero Liquid Discharge mandates from CPCB/SPCB',
      'Over 98% freshwater recovery, dramatically decreasing industrial borehole extraction charges',
      'Optimized thermal economy (steam consumption reduced via multi-effect and MVR designs)',
      'Corrosion-resistant metallurgy tailored for high-chloride industrial brines (SS316L, 254 SMO, Duplex, Titanium)',
      'Fully automated PLC/SCADA loops with automated anti-scaling CIP cycles'
    ],
    targetParameters: [
      { parameter: 'Total Water Recovery', typicalInlet: '100% Raw Effluent', guaranteedOutlet: '> 98.5%', unit: '%' },
      { parameter: 'Condensate Purity (TDS)', typicalInlet: 'Feed > 30,000', guaranteedOutlet: '< 50', unit: 'ppm' },
      { parameter: 'Solid Salt Cake Moisture', typicalInlet: 'Liquid Slurry', guaranteedOutlet: '< 8%', unit: '%' },
      { parameter: 'Steam Economy', typicalInlet: 'Standard single effect (1:1)', guaranteedOutlet: 'Triple/Quadruple Effect (> 3.2)', unit: 'kg vap/kg steam' },
      { parameter: 'Environmental Discharge', typicalInlet: 'Hazardous Wastewater', guaranteedOutlet: 'ZERO Liquid Outflow', unit: 'Liter/Day' }
    ],
    recommendedIndustries: ['Textile Dyeing & Processing', 'Chemical & Agrochemical', 'Pharmaceutical API', 'Distilleries & Breweries', 'Tanneries', 'Electroplating & Pickling'],
    relatedProductIds: ['af-zld-50', 'af-zld-120', 'af-crys-30', 'af-ro-500', 'af-cdp-20'],
    complianceNorms: ['CPCB Zero Liquid Discharge Mandate', 'State Pollution Board ZLD Guidelines', 'ASME Boiler and Pressure Vessel Code']
  },
  {
    id: 'dm',
    code: 'DM',
    name: 'Demineralization Plants',
    tagline: 'High-Purity Deionized Water via Ion Exchange & Continuous Electrodeionization (EDI)',
    description: 'Two-bed, mixed-bed, and modern chemical-free EDI systems delivering ultra-pure water with conductivity < 0.1 µS/cm and silica < 0.02 ppm for high-pressure boilers and electronics.',
    longOverview: 'AquaForge Demineralization (DM) plants utilize advanced strong acid cation (SAC), strong base anion (SBA), mixed bed polishers, or state-of-the-art Electrodeionization (EDI) modules to strip all dissolved mineral salts from process streams. Built with rubber-lined carbon steel (MSRL), FRP, or sanitary SS 316 vessels and corrosion-proof PVDF/PTFE internal distribution manifolds, our DM plants ensure unyielding steam boiler reliability.',
    iconName: 'Zap',
    image: 'https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&w=1200&q=80',
    typicalCapacityRange: '500 LPH to 150,000 LPH',
    processPhases: [
      {
        phase: 'Phase 01: Cation Exchange',
        title: 'Strong Acid Cation Bed (SAC)',
        description: 'Exchanges positively charged minerals (Ca²⁺, Mg²⁺, Na⁺, K⁺) with hydrogen ions (H⁺), producing acidic decationized water.',
        techUsed: 'Premium Gel-Type SAC Resins, Hydrochloric Acid (HCl) Ejector System'
      },
      {
        phase: 'Phase 02: Degassification',
        title: 'Forced Draft Degasser Tower',
        description: 'Removes dissolved carbon dioxide (CO₂) generated in the cation exchanger, reducing chemical load on the downstream anion bed.',
        techUsed: 'FRP Packed Tower with PP Pall Rings, Centrifugal Air Blower'
      },
      {
        phase: 'Phase 03: Anion Exchange',
        title: 'Strong Base Anion Bed (SBA)',
        description: 'Exchanges negatively charged mineral anions (SO₄²⁻, Cl⁻, SiO₂²⁻, HCO₃⁻) with hydroxide ions (OH⁻).',
        techUsed: 'Type-1 SBA Resins, Sodium Hydroxide (NaOH) Dosing System'
      },
      {
        phase: 'Phase 04: Mixed Bed / EDI Polishing',
        title: 'Ultra-Pure Polishing',
        description: 'Mixed bed ion exchange or Continuous EDI eliminates the final trace ionic leakage, reaching conductivity < 0.1 µS/cm.',
        techUsed: 'Nuclear Grade Mixed Bed Resins or Ionpure/SnowPure EDI Modules'
      }
    ],
    keyBenefits: [
      'Ultra-pure boiler feed and process water with silica reduction below 0.02 mg/L',
      'Option for chemical-free EDI systems with zero acid/caustic handling hazard',
      'Rubber-lined steel (MSRL) or heavy-duty composite FRP vessels with pneumatic diaphragm valves',
      'Automated regeneration sequencing controlled by PLC with continuous resistivity monitoring',
      'Extended resin life through optimized hydraulic distribution and backwash design'
    ],
    targetParameters: [
      { parameter: 'Conductivity', typicalInlet: '500 – 1,500', guaranteedOutlet: '< 0.1', unit: 'µS/cm' },
      { parameter: 'Resistivity', typicalInlet: '< 0.002', guaranteedOutlet: '> 10 – 18.2', unit: 'MΩ·cm' },
      { parameter: 'Reactive Silica (as SiO2)', typicalInlet: '10 – 30', guaranteedOutlet: '< 0.02', unit: 'ppm' },
      { parameter: 'Total Dissolved Solids', typicalInlet: '300 – 1,000', guaranteedOutlet: '< 0.5', unit: 'ppm' },
      { parameter: 'Sodium (Na+)', typicalInlet: '50 – 200', guaranteedOutlet: '< 0.01', unit: 'ppm' }
    ],
    recommendedIndustries: ['Thermal Power Plants', 'Semiconductor & Electronics', 'Pharmaceutical Formulations', 'Chemical Synthesis', 'High-Pressure Boiler Operations'],
    relatedProductIds: ['af-dm-100', 'af-mb-50', 'af-edi-40', 'af-ro-250', 'af-soft-50'],
    complianceNorms: ['IS 1069 Water for Laboratory / Boiler Standards', 'ASME Boiler Water Consensus Limits', 'USP Purified Water Specs']
  },
  {
    id: 'uf',
    code: 'UF',
    name: 'Ultrafiltration Systems',
    tagline: 'Absolute 0.02-Micron Colloidal & Pathogen Barrier for RO Protection & Water Clarification',
    description: 'High-flux hollow-fiber UF skids engineered for total suspended solids (TSS) elimination, silt density index (SDI < 2.5) control, and virus/bacteria removal.',
    longOverview: 'AquaForge Ultrafiltration (UF) systems deploy premium hydrophilic PVDF hollow fiber membranes with a nominal pore size of 0.02 microns. Operating in pressurized or submerged dead-end / crossflow configurations, our UF plants reliably replace conventional clarifiers and sand filters, delivering consistent filtrate with SDI < 2.5 and Turbidity < 0.1 NTU regardless of feed water turbidity spikes.',
    iconName: 'Layers',
    image: 'https://images.unsplash.com/photo-1581092580497-e0d23cbdf1dc?auto=format&fit=crop&w=1200&q=80',
    typicalCapacityRange: '2,000 LPH to 500,000+ LPH',
    processPhases: [
      {
        phase: 'Phase 01: Pre-Screening',
        title: 'Auto-Backwashing Disc / Strainer',
        description: '100–200 micron automatic backwashing disc filter protects hollow fibers from sharp particulates.',
        techUsed: 'Arkal/Amiad Automated Screen/Disc Filters'
      },
      {
        phase: 'Phase 02: Ultrafiltration Separation',
        title: 'Out-to-In Hollow Fiber Filtration',
        description: 'Modified PVDF hollow fibers remove colloids, suspended solids, bacteria, and macro-molecules with 99.9999% log removal.',
        techUsed: 'Inge/DuPont PVDF Ultrafiltration Modules, SS316 Piping Skids'
      },
      {
        phase: 'Phase 03: Automated Backwash & Air Scour',
        title: 'Hydrodynamic Cleaning Cycle',
        description: 'Periodic 30-second backwash with simultaneous oil-free air scour dislodges accumulated cake layer from membrane pores.',
        techUsed: 'High-Volume Backwash Pumps, Low Pressure Oil-Free Blowers'
      },
      {
        phase: 'Phase 04: Chemically Enhanced Backwash',
        title: 'Automated CEB Skid',
        description: 'Automated dosing of chlorine/acid maintains high operating flux and prevents biofouling build-up.',
        techUsed: 'Chemical Dosing Skids with Flow Proportional Control'
      }
    ],
    keyBenefits: [
      'Guarantees SDI < 2.5 and Turbidity < 0.1 NTU for extended RO membrane longevity',
      'High chemical tolerance (chlorine, caustic, acid) with high-strength PVDF fibers',
      'Automated backwash and CEB sequencing with zero operator intervention',
      'Low operating pressure (1.0 to 2.5 bar) for minimal electricity consumption',
      'Skid-mounted modular design with seamless expandability'
    ],
    targetParameters: [
      { parameter: 'Silt Density Index (SDI15)', typicalInlet: '6.0 – 15.0', guaranteedOutlet: '< 2.5 (often < 1.8)', unit: 'SDI' },
      { parameter: 'Turbidity', typicalInlet: '10 – 150', guaranteedOutlet: '< 0.1', unit: 'NTU' },
      { parameter: 'Total Suspended Solids', typicalInlet: '20 – 100', guaranteedOutlet: '< 1', unit: 'mg/L' },
      { parameter: 'Bacteria & Virus Removal', typicalInlet: 'High raw counts', guaranteedOutlet: '> 6 Log (99.9999%)', unit: 'Log Reduction' },
      { parameter: 'Operating Flux', typicalInlet: 'Variable', guaranteedOutlet: '55 – 85', unit: 'LMH' }
    ],
    recommendedIndustries: ['Surface Water Treatment', 'RO Pretreatment', 'Secondary STP/ETP Polishing', 'Food & Dairy Processing', 'Pharma Pre-treatment'],
    relatedProductIds: ['af-uf-80', 'af-uf-200', 'af-nf-100', 'af-ro-250', 'af-mgf-40'],
    complianceNorms: ['IS 10500 Surface Water Pre-treatment', 'CPHEEO Water Treatment Directives', 'ISO 9001 Reference']
  },
  {
    id: 'wtp',
    code: 'WTP',
    name: 'Industrial Water Treatment Plants',
    tagline: 'Comprehensive Surface, River & Borewell Water Clarification and Softening',
    description: 'Heavy-duty clarification, multi-grade filtration, activated carbon adsorption, and softening plants designed for large industrial facilities, manufacturing utilities, and cooling towers.',
    longOverview: 'AquaForge Water Treatment Plants (WTP) transform challenging raw water sources (rivers, canals, lakes, and high-hardness borewells) into reliable, process-ready water. Combining flash mixing, High-Rate Solids Contact Clarifiers (HRSCC) or Tube Settlers, Multi-Grade Sand Filters (MGF), Activated Carbon Filters (ACF), and Ion Exchange Softening units, our WTP installations power utility operations with zero downtime.',
    iconName: 'Filter',
    image: 'https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&w=1200&q=80',
    typicalCapacityRange: '10,000 LPH to 1,000,000+ LPH (24,000 KLD)',
    processPhases: [
      {
        phase: 'Phase 01: Chemical Coagulation & Flocculation',
        title: 'Flash Mixing & Polyelectrolyte Conditioning',
        description: 'Alum, PAC, and poly-electrolyte dosing destabilizes colloidal clay and organic turbidity in river/borewell water.',
        techUsed: 'High-Shear Flash Mixers, Slurry Recirculation Agitators'
      },
      {
        phase: 'Phase 02: High-Rate Clarification',
        title: 'Tube Settler / Lamella Clarifier',
        description: 'Inclined PVC hexagonal tube decks accelerate gravity settling, achieving 80% surface area reduction compared to clariflocculators.',
        techUsed: 'Virgin PVC Hexagonal Tube Settler Media, Sludge Bleed Valves'
      },
      {
        phase: 'Phase 03: Deep Bed Dual Media Filtration',
        title: 'Multi-Grade Sand & Anthracite Filtration',
        description: 'Graded silex, quartz sand, and anthracite filter beds trap fine suspended particulates and reduce turbidity below 1 NTU.',
        techUsed: 'MSRL / FRP Filter Vessels, Automatic Butterfly Valve Manifolds'
      },
      {
        phase: 'Phase 04: Carbon Adsorption & Softening',
        title: 'De-chlorination & Hardness Elimination',
        description: 'High iodine value coconut shell carbon removes color, organics, and chlorine; ion exchange resins eliminate calcium and magnesium hardness.',
        techUsed: 'Activated Carbon Vessels, Gel-Type Sodium Cation Softeners'
      }
    ],
    keyBenefits: [
      'Reliable handling of raw river/canal water with seasonal turbidity surges up to 500 NTU',
      'High-durability vessel fabrication in Mild Steel Rubber Lined (MSRL) or composite FRP',
      'Significant reduction in cooling tower scaling, biological fouling, and heat exchanger downtime',
      'Automated backwash and rinse cycles based on differential pressure (DP) switches',
      'Custom civil layout engineering with 3D CAD modeling and hydraulic profile simulation'
    ],
    targetParameters: [
      { parameter: 'Turbidity', typicalInlet: '50 – 500', guaranteedOutlet: '< 1.0', unit: 'NTU' },
      { parameter: 'Total Suspended Solids', typicalInlet: '50 – 300', guaranteedOutlet: '< 5', unit: 'mg/L' },
      { parameter: 'Total Hardness (as CaCO3)', typicalInlet: '300 – 1,000', guaranteedOutlet: '< 5 (after Softener)', unit: 'ppm' },
      { parameter: 'Iron Content', typicalInlet: '2.0 – 15.0', guaranteedOutlet: '< 0.1', unit: 'mg/L' },
      { parameter: 'Color & Odor', typicalInlet: 'Apparent / Brownish', guaranteedOutlet: 'Clear / Odorless (< 5 Hazen)', unit: 'Hazen' }
    ],
    recommendedIndustries: ['Steel & Metal Fabrication', 'Power Plants', 'Pulp & Paper', 'Cement Plants', 'Textile Processing', 'Food & Agro Processing'],
    relatedProductIds: ['af-mgf-40', 'af-acf-40', 'af-sf-30', 'af-soft-50', 'af-clar-100'],
    complianceNorms: ['IS 10500:2012 Drinking Water Specification', 'IS 2825 Pressure Vessel Codes', 'CPHEEO Water Supply Manual']
  },
  {
    id: 'mee',
    code: 'MEE',
    name: 'Multiple Effect Evaporators',
    tagline: 'Energy-Efficient Thermal Evaporation & Brine Concentration for High-TDS Streams',
    description: 'Custom-designed falling film and forced circulation evaporation systems utilizing thermal multi-staging or MVR for high concentration factors with minimal steam consumption.',
    longOverview: 'AquaForge Multiple Effect Evaporators (MEE) are engineered for the concentration of refractory, non-biodegradable, high-COD, and high-TDS industrial wastewater streams. By re-using latent heat across multiple successive effects operating under decreasing pressure stages, our MEE systems maximize steam economy and reliably concentrate effluent to saturation before crystallization.',
    iconName: 'Flame',
    image: 'https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=1200&q=80',
    typicalCapacityRange: '5 KLD to 500+ KLD',
    processPhases: [
      {
        phase: 'Phase 01: Pre-Heating & Degassing',
        title: 'Condensate Heat Recovery Exchangers',
        description: 'Feed effluent is pre-heated using hot process condensate and stripped of non-condensable gases.',
        techUsed: 'Plate & Frame SS316 Heat Exchangers, Vent Condensers'
      },
      {
        phase: 'Phase 02: Falling Film Evaporation',
        title: 'Initial High-Efficiency Concentration',
        description: 'Vaporizes water from low-viscosity brine at high heat transfer coefficients in tubular falling film calendrias.',
        techUsed: 'SS316L / Titanium Tube Bundles, Liquid Distribution Cones'
      },
      {
        phase: 'Phase 03: Forced Circulation Evaporation',
        title: 'High-Viscosity & Slurry Concentration',
        description: 'High-velocity axial flow pumps prevent tube scaling as brine reaches crystallizing saturation (25–35% Total Solids).',
        techUsed: 'High-Flow Low-Head Axial Circulation Pumps, Flash Chambers'
      },
      {
        phase: 'Phase 04: Vapor Condensation & Vacuum System',
        title: 'Barometric Condenser & Vacuum Skids',
        description: 'Maintains precise graduated vacuum across stages, lowering boiling points to protect heat-sensitive compounds.',
        techUsed: 'Water Ring Vacuum Pumps, Surface Condensers'
      }
    ],
    keyBenefits: [
      'High steam economy (up to 3.5 to 4.2 kg water evaporated per kg boiler steam in quadruple effects)',
      'High-velocity forced circulation prevents scale adhesion in high-salinity brine tubes',
      'Advanced metallurgy choices: SS 316L, 2205 Duplex, Hastelloy, or Titanium for severe chloride attack',
      'Clean condensate suitable for direct boiler feed or cooling tower make-up recycling',
      'Automated CIP acid flush loops integrated into the master PLC controller'
    ],
    targetParameters: [
      { parameter: 'Feed TDS Concentration', typicalInlet: '20,000 – 60,000', guaranteedOutlet: '300,000 – 450,000 (Slurry)', unit: 'ppm' },
      { parameter: 'Steam Economy (Quadruple Effect)', typicalInlet: '1 kg Steam Feed', guaranteedOutlet: '3.2 – 3.8 kg Evaporated', unit: 'kg/kg' },
      { parameter: 'Condensate TDS', typicalInlet: 'Feed > 50,000', guaranteedOutlet: '< 50', unit: 'ppm' },
      { parameter: 'Condensate COD', typicalInlet: 'Feed > 10,000', guaranteedOutlet: '< 100', unit: 'mg/L' },
      { parameter: 'Operating Temperature Range', typicalInlet: '30°C Ambient', guaranteedOutlet: '55°C (Final) to 105°C (1st Effect)', unit: '°C' }
    ],
    recommendedIndustries: ['Chemical & Dye Intermediates', 'Pharmaceutical API', 'Distillery Stillage', 'Electroplating & Pickling', 'Pesticide & Agrochemicals'],
    relatedProductIds: ['af-zld-50', 'af-zld-120', 'af-crys-30', 'af-cdp-20', 'af-hpp-45'],
    complianceNorms: ['CPCB Zero Liquid Discharge Technical Guidelines', 'ASME Section VIII Div 1', 'IBR Indian Boiler Regulations Reference']
  }
];
