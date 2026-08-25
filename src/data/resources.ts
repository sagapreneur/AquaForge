import { TechnicalResource } from '../types';

export const RESOURCES: TechnicalResource[] = [
  {
    id: 'industrial-water-treatment-handbook',
    title: 'Industrial Water Treatment Engineering Handbook',
    category: 'Design Handbook',
    readTime: '12 Min Read',
    summary: 'A comprehensive technical overview of primary, secondary, and tertiary industrial water treatment processes, unit operations, and design calculations.',
    iconName: 'BookOpen',
    fileSize: '4.2 MB PDF',
    content: {
      overview: 'Industrial water treatment encompasses a spectrum of unit operations configured specifically to raw water chemistry and target industrial purity. This guide outlines hydraulic calculations, membrane sizing principles, and biological reaction kinetics.',
      sections: [
        {
          heading: '1. Raw Water Characterization & Analysis',
          body: [
            'Accurate system sizing requires testing key parameters across dry and monsoon seasons: Total Dissolved Solids (TDS), Total Hardness (as CaCO3), Silt Density Index (SDI15), Silica (reactive & colloidal), Total Organic Carbon (TOC), and Heavy Metals.',
            'For membrane systems, maintaining feed SDI15 < 3.0 and Turbidity < 0.2 NTU is critical to prevent irreversible particulate fouling.'
          ],
          keyTakeaways: [
            'Always test seasonal extremes (monsoon vs summer)',
            'SDI > 3.0 requires upstream Ultrafiltration or dual-media filtration',
            'Silica scaling limits RO recovery if not properly conditioned'
          ]
        },
        {
          heading: '2. Sizing Membrane Systems (RO & UF)',
          body: [
            'Reverse Osmosis design is governed by the membrane flux equation: J = Kw * (ΔP - Δπ), where J is water flux, Kw is membrane permeability, ΔP is applied pressure, and Δπ is the osmotic pressure differential.',
            'Standard design fluxes for industrial applications range between 14 to 18 LMH (liters per square meter per hour) for surface water, and 18 to 22 LMH for well water.'
          ],
          formulaOrData: [
            { label: 'Standard Well Water RO Flux', value: '18 – 22 LMH' },
            { label: 'Surface / River Water RO Flux', value: '14 – 16 LMH' },
            { label: 'Tertiary ETP Permeate RO Flux', value: '10 – 13 LMH' },
            { label: 'UF Design Flux (PVDF)', value: '60 – 85 LMH' }
          ]
        },
        {
          heading: '3. Pretreatment Selection Matrix',
          body: [
            'Turbidity > 50 NTU: Use Tube Settlers or Lamella Clarifiers with Alum/PAC coagulant dosing.',
            'Suspended Solids 5-50 mg/L: Multi-Grade Dual Media Filters (Anthracite + Quartz Sand).',
            'Free Chlorine > 0.1 mg/L: Activated Carbon Filter (IV > 1000) or Sodium Metabisulfite (SMBS) dosing to prevent polyamide membrane oxidation.'
          ]
        }
      ]
    }
  },
  {
    id: 'etp-design-guide',
    title: 'Industrial ETP Design & SPCB Compliance Guide',
    category: 'Engineering Guide',
    readTime: '15 Min Read',
    summary: 'Step-by-step engineering handbook for designing effluent treatment plants, sizing biological MBBR/SBR tanks, and complying with CPCB standards.',
    iconName: 'Droplets',
    fileSize: '5.8 MB PDF',
    content: {
      overview: 'Designing an industrial Effluent Treatment Plant requires deep understanding of biological kinetics, chemical coagulation constants, and sludge dewatering mechanics. This guide explains how to size equalizers, clarifiers, and aeration basins for challenging industrial effluents.',
      sections: [
        {
          heading: '1. Equalization & Flow Balancing',
          body: [
            'Industrial batch processes create massive pH and COD peaks. Equalization tanks should provide a minimum hydraulic retention time (HRT) of 12 to 24 hours to homogenize the wastewater.',
            'Air agitation grids (coarse bubble diffusers) consuming 1.2 to 1.8 m³/hr of air per m² of tank floor area must be installed to prevent anaerobic septic conditions and solid sedimentation in the equalization basin.'
          ],
          keyTakeaways: [
            'Equalization HRT: minimum 12-24 hours for batch industrial facilities',
            'Continuous mixing prevents septicity and bottom sludge settling'
          ]
        },
        {
          heading: '2. High-Rate Chemical Coagulation & Clarification',
          body: [
            'Coagulation destabilizes colloidal charges. Recommended chemical dosing: Polyaluminum Chloride (PAC) at 50–200 ppm followed by high-molecular-weight anionic polyacrylamide flocculant at 0.5–2.0 ppm.',
            'Lamella clarifiers with 60° inclined plates reduce required settling basin footprint by up to 65% compared to conventional circular clariflocculators.'
          ],
          formulaOrData: [
            { label: 'Lamella Surface Overflow Rate', value: '1.0 – 1.5 m³/m²·hr' },
            { label: 'Flash Mixer Retention Time', value: '60 – 120 seconds' },
            { label: 'Flocculation Basin Retention Time', value: '15 – 25 minutes' }
          ]
        },
        {
          heading: '3. Biological Oxidation Kinetics (MBBR / SBR)',
          body: [
            'For high COD degradation, Moving Bed Biofilm Reactors (MBBR) utilizing fluidized virgin PP media (surface area > 650 m²/m³) operate at organic volumetric loading rates of 1.5 to 3.0 kg COD/m³·day.',
            'Fine bubble tubular diffusers ensure oxygen transfer efficiency (OTE) > 6.5% per meter of liquid submergence.'
          ]
        }
      ]
    }
  },
  {
    id: 'ro-membrane-selection-guide',
    title: 'Industrial RO System & Membrane Selection Guide',
    category: 'Design Handbook',
    readTime: '10 Min Read',
    summary: 'Comparative analysis of low-energy brackish water, seawater, fouling-resistant, and high-pressure disc tube RO membrane modules.',
    iconName: 'Activity',
    fileSize: '3.6 MB PDF',
    content: {
      overview: 'Selecting the appropriate membrane element and staging ratio determines operational energy costs, cleaning frequency, and plant longevity. This guide analyzes standard 8040 industrial spiral-wound elements versus specialized DTRO configurations.',
      sections: [
        {
          heading: '1. Membrane Polymer Chemistry & Element Types',
          body: [
            'Low Energy Brackish Water (LE/BW): Operates at 10-15 bar for feed TDS < 2,500 ppm, maximizing flux with minimal pumping electricity.',
            'Fouling Resistant (FR): Specially modified neutral-charge surface chemistry resists biological and organic foulant adhesion in wastewater recycling.',
            'Disc Tube RO (DTRO): Open-channel high-pressure modules (up to 120 bar) capable of treating high-TDS (up to 80,000 ppm) brines without spacer fouling.'
          ],
          formulaOrData: [
            { label: 'Standard Brackish Rejection', value: '99.5% – 99.7%' },
            { label: 'Seawater Element Pressure', value: '60 – 80 bar' },
            { label: 'DTRO Max Operating Pressure', value: '120 – 160 bar' }
          ]
        },
        {
          heading: '2. Staging Arrays & Recovery Optimization',
          body: [
            'To maintain uniform crossflow velocity and prevent concentration polarization, industrial RO skids use tapered multi-stage arrays (e.g. 2:1 staging for 75% recovery or 3:2:1 for 85% recovery).',
            'Lead elements operate under high flux and low salinity, while tail elements experience highest osmotic pressure and scaling risk (requiring antiscalant dosing).'
          ]
        }
      ]
    }
  },
  {
    id: 'stp-technology-comparison',
    title: 'Sewage Treatment Technologies: MBR vs SBR vs MBBR',
    category: 'Selection Tool',
    readTime: '8 Min Read',
    summary: 'A side-by-side engineering evaluation of CAPEX, OPEX, footprint, treated water quality, and NGT compliance for commercial and industrial STPs.',
    iconName: 'Building2',
    fileSize: '2.9 MB PDF',
    content: {
      overview: 'Choosing between Membrane Bioreactor (MBR), Sequential Batch Reactor (SBR), and Moving Bed Biofilm Reactor (MBBR) depends on land availability, reuse destination, and budget constraints.',
      sections: [
        {
          heading: '1. Technology Comparison Matrix',
          body: [
            'MBR (Membrane Bioreactor): Delivers highest water purity (BOD < 5 mg/L, TSS < 1 mg/L, Turbidity < 0.2 NTU) and requires the smallest land footprint (up to 70% space savings). Ideal for basements, hospitals, and direct cooling tower recycling.',
            'SBR (Sequential Batch Reactor): Lowest operational chemical cost for large flows (> 500 KLD). Delivers excellent biological nitrogen and phosphorus removal.',
            'MBBR (Moving Bed Biofilm Reactor): Simple operation, lowest initial CAPEX, tolerant of hydraulic fluctuations, but requires separate downstream clarification and dual-media filtration.'
          ],
          formulaOrData: [
            { label: 'MBR Footprint Requirement', value: '0.15 – 0.25 m² / KLD' },
            { label: 'SBR Footprint Requirement', value: '0.40 – 0.60 m² / KLD' },
            { label: 'MBBR Footprint Requirement', value: '0.35 – 0.50 m² / KLD' },
            { label: 'Conventional ASP Footprint', value: '0.80 – 1.20 m² / KLD' }
          ]
        }
      ]
    }
  },
  {
    id: 'water-quality-parameters-checklist',
    title: 'Industrial Water Quality & Testing Checklist',
    category: 'Compliance Checklist',
    readTime: '6 Min Read',
    summary: 'Essential laboratory testing parameters, sampling protocols, and analytical benchmarks for boiler feed, cooling towers, and ETP discharge consents.',
    iconName: 'FileCheck',
    fileSize: '1.8 MB PDF',
    content: {
      overview: 'A standardized checklist for industrial plant managers and environmental engineers to benchmark daily water quality and regulatory filings.',
      sections: [
        {
          heading: '1. Boiler Feed & Steam Quality Benchmarks',
          body: [
            'Low Pressure Boilers (< 20 bar): Hardness < 1.0 ppm, TDS < 2,500 ppm, pH 8.5 – 9.5.',
            'Medium Pressure Boilers (20 – 60 bar): Hardness Nil, Silica < 0.2 ppm, TDS < 500 ppm, Conductivity < 50 µS/cm.',
            'High Pressure Supercritical Boilers (> 60 bar): Conductivity < 0.1 µS/cm, Silica < 0.02 ppm, Sodium < 0.01 ppm, Dissolved Oxygen < 0.007 ppm.'
          ]
        },
        {
          heading: '2. Cooling Tower Recirculating Water Norms',
          body: [
            'Cycles of Concentration (COC): Optimize between 4.0 to 6.0 to minimize blowdown water waste while preventing calcium carbonate scale.',
            'Target Parameters: Langelier Saturation Index (LSI) between +0.2 to +0.8, Turbidity < 10 NTU, Total Hardness < 600 ppm, Free Chlorine 0.2 – 0.5 ppm for Legionella prevention.'
          ]
        }
      ]
    }
  },
  {
    id: 'rfq-preparation-checklist',
    title: 'Industrial Water Project RFQ Preparation Checklist',
    category: 'Compliance Checklist',
    readTime: '5 Min Read',
    summary: 'A step-by-step checklist of information needed to receive an accurate, optimized techno-commercial proposal for your water treatment plant.',
    iconName: 'ListChecks',
    fileSize: '1.2 MB PDF',
    content: {
      overview: 'To receive a rapid, accurate engineering design and price quote from AquaForge engineers, prepare this critical technical questionnaire before submitting your RFQ.',
      sections: [
        {
          heading: '1. Essential Raw Water Data',
          body: [
            'Comprehensive lab water report showing pH, TDS, TSS, Hardness, Silica, Alkalinity, Heavy Metals, BOD, and COD.',
            'Raw water source (Borewell, River, Municipal supply, or Industrial Effluent stream).',
            'Minimum, average, and peak flow rates in KLD or m³/hr.'
          ],
          keyTakeaways: [
            'Raw water analysis report (within last 30 days)',
            'Peak operating hours per day (typically 20 or 24 hours)',
            'Available site plot dimensions and height restrictions'
          ]
        },
        {
          heading: '2. Process & Treated Water Requirements',
          body: [
            'Intended treated water application (Boiler feed, cooling tower, process ingredient, or zero discharge compliance).',
            'Degree of automation preferred (Semi-Automatic Multiport Valves vs Fully Automated PLC/SCADA).',
            'Civil scope preference (RCC civil tanks by client with equipment by AquaForge vs Turnkey Skid Modular Assembly).'
          ]
        }
      ]
    }
  }
];
