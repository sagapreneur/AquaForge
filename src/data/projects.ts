import { ProjectInstallation } from '../types';

export const PROJECTS: ProjectInstallation[] = [
  {
    id: 'proj-surat-etp-zld',
    title: '500 KLD Turnkey Textile ETP & ZLD Plant',
    capacity: '500 KLD (21 m³/hr)',
    technology: 'Physico-Chemical + MBBR + High-Recovery RO + Triple Effect MEE + ATFD',
    industry: 'Textile Manufacturing',
    location: 'Surat Textile Cluster, Gujarat',
    year: '2024',
    image: 'https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&w=1200&q=80',
    challenge: 'The facility generated 500 KLD of highly colored, hypersaline reactive dye effluent with COD > 4,500 mg/L and TDS > 22,000 ppm. Strict Gujarat Pollution Control Board (GPCB) zero-discharge consent required 100% wastewater recycling.',
    solutionDelivered: 'AquaForge engineered a comprehensive ZLD architecture: DAF for lint/oil removal, automated chemical coagulation, high-rate MBBR biological oxidation, two-stage Brackish RO recovering 82% water, and a steam-efficient Triple Effect Falling Film MEE with ATFD drying.',
    keyMetrics: [
      { label: 'Freshwater Recovery', value: '96.2%' },
      { label: 'Salt Recovered Daily', value: '8.4 Tons' },
      { label: 'COD Reduction', value: '4,500 → <25 mg/L' },
      { label: 'Steam Economy', value: '3.1 kg/kg steam' }
    ],
    systemHighlights: [
      'Pure sodium chloride recovery recycled directly back to the reactive dye bath',
      'High-grade RO permeate (<40 ppm TDS) returned to boiler feed and dyeing machines',
      'Fully automated Siemens PLC with cloud telemetry connected to GPCB dashboard'
    ]
  },
  {
    id: 'proj-pune-stp',
    title: '1 MLD SBR Sewage Treatment Plant',
    capacity: '1,000 KLD (1 MLD)',
    technology: 'Cyclic Activated Sludge Sequential Batch Reactor (SBR) + Ozonation',
    industry: 'Industrial Township & Automotive SEZ',
    location: 'Chakan Industrial Township, Pune, Maharashtra',
    year: '2023',
    image: 'https://images.unsplash.com/photo-1579684385127-1ef15d508118?auto=format&fit=crop&w=1200&q=80',
    challenge: 'A massive 150-acre industrial automotive manufacturing campus with 12,000 workers required an odorless, energy-efficient STP capable of handling high morning peak flows and recycling 100% of treated water for cooling towers and landscaping.',
    solutionDelivered: 'AquaForge installed a twin-basin SBR plant with stainless steel motorized decanters, fine-bubble EPDM diffuser grids, turbo aeration blowers, and automatic ozone polishing skids.',
    keyMetrics: [
      { label: 'Daily Treated Flow', value: '1.0 MLD' },
      { label: 'Outlet BOD', value: '< 6.0 mg/L' },
      { label: 'Outlet Turbidity', value: '< 0.8 NTU' },
      { label: 'Energy Savings', value: '32% vs Conventional ASP' }
    ],
    systemHighlights: [
      '100% of campus HVAC cooling tower makeup water supplied from treated sewage',
      'Zero odor emission achieved with enclosed biological basins and carbon scrubbers',
      'Over 350,000 m³ of freshwater conserved annually'
    ]
  },
  {
    id: 'proj-hyderabad-ro-pharma',
    title: '250 KLD High-Purity RO & API Effluent Recycling',
    capacity: '250 KLD (10.5 m³/hr)',
    technology: 'Two-Pass RO + Continuous EDI + Advanced Catalytic Fenton Oxidation',
    industry: 'Pharmaceutical API Facility',
    location: 'Jinnaram Industrial Area, Hyderabad, Telangana',
    year: '2024',
    image: 'https://images.unsplash.com/photo-1584992236310-6edddc08acff?auto=format&fit=crop&w=1200&q=80',
    challenge: 'Active Pharmaceutical Ingredient (API) synthesis generated solvent-contaminated refractory effluent that inhibited standard biological cultures, while formulation lines needed continuous USP-grade purified water.',
    solutionDelivered: 'Implemented an integrated double-pass RO + EDI system for formulation alongside an advanced Fenton catalytic oxidation and membrane polisher for API wastewater recovery.',
    keyMetrics: [
      { label: 'Purified Water Resistivity', value: '16.5 MΩ·cm' },
      { label: 'TOC Level', value: '< 8.0 ppb' },
      { label: 'API Effluent Recovery', value: '85%' },
      { label: 'Regulatory Compliance', value: '100% US FDA / CPCB' }
    ],
    systemHighlights: [
      'Chemical-free Continuous Electrodeionization (EDI) eliminates acid/alkali handling',
      '316L orbital-welded sanitary piping with complete validation documentation pack',
      'Dual online TOC and conductivity analyzers for continuous compliance audit logging'
    ]
  },
  {
    id: 'proj-dahej-zld-chem',
    title: '100 KLD Chemical Synthesis ZLD System',
    capacity: '100 KLD (4.2 m³/hr)',
    technology: 'Disc Tube RO (DTRO 120 Bar) + Forced Circulation MEE + ATFD',
    industry: 'Specialty Chemical Manufacturing',
    location: 'Dahej SEZ, Gujarat',
    year: '2023',
    image: 'https://images.unsplash.com/photo-1516937941344-00b4e0337589?auto=format&fit=crop&w=1200&q=80',
    challenge: 'High-chloride (35,000 ppm Cl-) synthesis wastewater with high thermal scaling tendencies caused rapid fouling and corrosion in standard stainless steel evaporators.',
    solutionDelivered: 'Designed a high-pressure 120-bar DTRO system to pre-concentrate effluent up to 70,000 ppm TDS, followed by a 2205 Duplex Stainless Steel forced circulation evaporator and heavy-duty ATFD.',
    keyMetrics: [
      { label: 'Chloride Concentration', value: '35,000 ppm Handled' },
      { label: 'Water Recycled', value: '98.8%' },
      { label: 'Evaporator Tube Fouling', value: 'Zero Scale after 18 Mos' },
      { label: 'Dry Salt Production', value: '3.8 Tons / Day' }
    ],
    systemHighlights: [
      'High-velocity axial circulation prevents calcium sulfate scale build-up',
      '2205 Duplex and Titanium metallurgy prevents chloride stress-corrosion cracking',
      'Automated batch salt bagging system with dust containment hood'
    ]
  },
  {
    id: 'proj-baddi-wtp-food',
    title: '800 KLD Industrial WTP & Process Water Plant',
    capacity: '800 KLD (35 m³/hr)',
    technology: 'High-Rate Lamella Clarifier + Multi-Grade Sand Filter + Activated Carbon + Softener',
    industry: 'Food Processing & Beverages',
    location: 'Baddi Industrial Area, Himachal Pradesh',
    year: '2024',
    image: 'https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&w=1200&q=80',
    challenge: 'Monsoon flash flooding caused raw river water turbidity to fluctuate wildly between 15 NTU and 450 NTU, disrupting beverage production and causing frequent softener fouling.',
    solutionDelivered: 'Installed an automated high-rate Lamella clarifier with proportional coagulant dosing, followed by dual-media quartz/anthracite pressure filters, coconut shell carbon beds, and duplex automated water softeners.',
    keyMetrics: [
      { label: 'Treated Turbidity', value: '< 0.3 NTU Constantly' },
      { label: 'Total Hardness', value: '< 2.0 ppm' },
      { label: 'Plant Availability', value: '99.8% Uptime' },
      { label: 'FSSAI Compliance', value: '100% Passed' }
    ],
    systemHighlights: [
      'Handles severe raw water turbidity spikes up to 500 NTU with zero disruption',
      'Duplex softeners provide 24/7 continuous soft water supply without regeneration dips',
      'Automated DP-controlled backwashing saves 35% wash water volume'
    ]
  },
  {
    id: 'proj-chennai-mbr-hospital',
    title: '50 KLD Basement MBR Hospital STP',
    capacity: '50 KLD (2.1 m³/hr)',
    technology: 'Submerged PVDF Hollow Fiber Membrane Bioreactor (MBR) + UV Disinfection',
    industry: 'Multi-Specialty Healthcare Facility',
    location: 'OMR Healthcare Corridor, Chennai, Tamil Nadu',
    year: '2024',
    image: 'https://images.unsplash.com/photo-1581092580497-e0d23cbdf1dc?auto=format&fit=crop&w=1200&q=80',
    challenge: 'A premier 450-bed multi-specialty hospital needed to replace an old faulty STP located in the lower basement with an ultra-compact, vibration-free, 100% odorless system that neutralized hospital biomedical pathogens.',
    solutionDelivered: 'AquaForge engineered a compact skid-mounted MBR system equipped with 0.04-micron PVDF membranes, acoustic insulated turbo blowers, and high-intensity medium pressure UV disinfection.',
    keyMetrics: [
      { label: 'Footprint Reduction', value: '68% vs Conventional STP' },
      { label: 'Coliform Bacteria', value: 'Nil / Zero Detected' },
      { label: 'BOD / TSS Output', value: '< 4.0 mg/L' },
      { label: 'Acoustic Level', value: '< 55 dB (Silent Operation)' }
    ],
    systemHighlights: [
      'Installed entirely within existing basement headroom (height < 3.0m)',
      '100% pathogen barrier safe for HVAC cooling tower makeup and gardening',
      'Integrated activated carbon exhaust filtration eliminates all sewer gases'
    ]
  },
  {
    id: 'proj-mundra-dm-power',
    title: '400 KLD Boiler Feed DM Plant & Condensate Polisher',
    capacity: '400 KLD (17 m³/hr)',
    technology: 'Two-Bed DM (SAC + Degasser + SBA) + Mixed Bed (MB) Polisher',
    industry: 'Thermal Power Generation',
    location: 'Mundra Power Corridor, Gujarat',
    year: '2023',
    image: 'https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=1200&q=80',
    challenge: 'A 600 MW thermal power station required high-purity makeup water for 140 kg/cm² supercritical boilers with unyielding silica guarantees (< 0.015 ppm) to prevent turbine deposition.',
    solutionDelivered: 'Engineered a rubber-lined mild steel (MSRL) two-bed DM plant with forced draft degasser and nuclear-grade mixed bed polishers equipped with pneumatic multiport sequencing.',
    keyMetrics: [
      { label: 'Treated Silica Level', value: '< 0.012 ppm' },
      { label: 'Treated Conductivity', value: '< 0.08 µS/cm' },
      { label: 'Continuous Operation', value: '36 Months 100% Uptime' },
      { label: 'Boiler Blowdown Reduction', value: '45%' }
    ],
    systemHighlights: [
      'ASME Section VIII certified heavy-duty rubber-lined steel pressure vessels',
      'Dual resin stream allows 100% redundancy during chemical regeneration',
      'Integrated neutralization pit treats acidic and alkaline regenerants automatically'
    ]
  },
  {
    id: 'proj-ludhiana-auto-etp',
    title: '120 KLD Integrated Oily ETP & Paint Shop Demineralizer',
    capacity: '120 KLD (5 m³/hr)',
    technology: 'Chemical Demulsification + DAF + MBBR + Tertiary Dual Media + RO',
    industry: 'Automotive Component Manufacturing',
    location: 'Ludhiana Auto Cluster, Punjab',
    year: '2024',
    image: 'https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&w=1200&q=80',
    challenge: 'Automotive stamping and electrodeposition paint facility discharged oily coolant emulsions and phosphate rinse water with heavy zinc and nickel content.',
    solutionDelivered: 'Turnkey ETP combining chemical emulsion cracking, high-efficiency DAF clarification, biological polishing, and double-pass RO for spot-free paint rinsing.',
    keyMetrics: [
      { label: 'Oil & Grease Removal', value: '99.4%' },
      { label: 'Heavy Metal (Zn/Ni) Reduction', value: '< 0.2 ppm' },
      { label: 'Paint Shop Rinse Recovery', value: '88%' },
      { label: 'Paint Defect Reduction', value: '42%' }
    ],
    systemHighlights: [
      'Micro-bubble DAF skids strip emulsified tramp oils without chemical residue',
      'Treated spot-free RO water recycled back to 7-stage automotive dip pretreatment tanks',
      'Direct compliance with Punjab Pollution Control Board (PPCB) zero-discharge norms'
    ]
  }
];
