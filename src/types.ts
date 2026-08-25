export type ProductCategory = 
  | 'All'
  | 'RO'
  | 'ETP'
  | 'STP'
  | 'WTP'
  | 'Filtration'
  | 'Pretreatment'
  | 'Pumps'
  | 'Membranes'
  | 'Chemical Dosing'
  | 'Accessories'
  | 'ZLD'
  | 'Demineralization'
  | string;

export interface ProductSpec {
  capacity?: string;
  capacityLPH?: string;
  material?: string;
  constructionMetallurgy?: string;
  operatingPressure?: string;
  automation?: string;
  automationGrade?: string;
  powerRequirement?: string;
  membraneType?: string;
  recoveryRate?: string;
  recoveryPercentage?: string;
  footprint?: string;
  dimensions?: string;
  feedTDSLimit?: string;
  maxInletTDS?: string;
  permeateQuality?: string;
  inletPipeSize?: string;
  outletPipeSize?: string;
  temperatureRange?: string;
  controlPanel?: string;
  skidOrMounting?: string;
}

export interface Product {
  id: string;
  model: string;
  name: string;
  category: ProductCategory;
  technology?: string;
  capacity: string;
  capacityNumber?: number; // in KLD for sorting
  application?: string;
  tagline?: string;
  description?: string;
  shortDescription?: string;
  fullDescription?: string;
  image: string;
  galleryImages?: string[];
  specifications: ProductSpec;
  keyFeatures?: string[];
  features?: string[];
  industries?: string[];
  applications?: string[];
  standardsReferenced?: string[];
  availability?: 'Standard Delivery (2-3 Weeks)' | 'Engineered to Order (4-6 Weeks)' | 'In Stock Component' | 'Custom Fabrication' | string;
  featured?: boolean;
}

export interface Solution {
  id: string;
  code: string;
  name: string;
  tagline: string;
  description: string;
  longOverview?: string;
  iconName?: string;
  image: string;
  typicalCapacityRange: string;
  processPhases?: {
    phase: string;
    title: string;
    description: string;
    techUsed: string;
  }[];
  processFlow?: string[];
  keyBenefits: string[];
  targetParameters?: {
    parameter: string;
    typicalInlet: string;
    guaranteedOutlet: string;
    unit: string;
  }[];
  inletVsOutletBenchmarks?: {
    parameter: string;
    rawRange: string;
    treatedStandard: string;
  }[];
  recommendedIndustries?: string[];
  targetIndustries?: string[];
  relatedProductIds?: string[];
  recommendedProductIds?: string[];
  complianceNorms?: string[];
  featuredCaseStudy?: {
    title: string;
    capacity: string;
    location: string;
    achievement: string;
  };
}

export interface Industry {
  id: string;
  name: string;
  subtitle: string;
  slug?: string;
  image: string;
  iconName?: string;
  description: string;
  waterChallenges: string[];
  inletOutletCharacteristics: {
    param: string;
    rawEffluent: string;
    treatedNorm: string;
  }[];
  recommendedSolutions?: string[];
  recommendedProductIds: string[];
  typicalROI: string;
  complianceGuidelines: string[];
  featuredProjectSnippet?: {
    title: string;
    capacity: string;
    location: string;
    achievement: string;
  };
}

export interface ProjectInstallation {
  id: string;
  title: string;
  capacity: string;
  technology: string;
  industry: string;
  location: string;
  year: string;
  image: string;
  challenge: string;
  solutionDelivered: string;
  keyMetrics: {
    label: string;
    value: string;
  }[];
  systemHighlights: string[];
}

export interface ResourceItem {
  id: string;
  title: string;
  category: string;
  format: string;
  fileSize: string;
  description: string;
  highlights: string[];
  author: string;
}

export interface TechnicalResource {
  id: string;
  title: string;
  category: 'Engineering Guide' | 'Design Handbook' | 'Selection Tool' | 'Compliance Checklist' | string;
  readTime: string;
  summary: string;
  iconName?: string;
  content?: {
    overview: string;
    sections: {
      heading: string;
      body: string[];
      keyTakeaways?: string[];
      formulaOrData?: {
        label: string;
        value: string;
      }[];
    }[];
  };
  fileSize: string;
}

export interface FAQItem {
  id: string;
  category: 'Technical' | 'Commercial' | 'Compliance' | 'Service & AMC' | string;
  question: string;
  answer: string;
}

export interface ComplianceStandard {
  id: string;
  code: string;
  title: string;
  body: string;
  relevance: string;
  iconType: string;
}

export interface RFQFormData {
  fullName?: string;
  companyName?: string;
  email?: string;
  phone?: string;
  city?: string;
  state?: string;
  location?: string;
  industry?: string;
  industrySector?: string;
  requiredSolution?: string;
  selectedSolutions?: string[];
  selectedProducts?: string[];
  productModel?: string;
  requiredCapacity?: string;
  capacityUnit?: 'KLD' | 'm³/hr' | 'LPH' | string;
  waterSourceType?: string;
  rawWaterSource?: 'Borewell / Ground' | 'Municipal / Industrial Estate' | 'Surface / River' | 'Raw Industrial Effluent' | 'Treated Sewage' | string;
  installationRequired?: 'Turnkey Supply + Erection + Commissioning' | 'Equipment Supply Only' | 'Engineering & Supervision Only' | string;
  projectScope?: string;
  timeline?: string;
  projectTimeline?: 'Immediate (< 1 Month)' | '1 to 3 Months' | '3 to 6 Months' | 'Budgetary / Feasibility Stage' | string;
  inletWaterParams?: {
    tds?: string;
    cod?: string;
    bod?: string;
    tss?: string;
    ph?: string;
    hardness?: string;
  };
  rawWaterReportText?: string;
  existingTDS?: string;
  targetApplication?: string;
  comments?: string;
  message?: string;
}

export interface RFQSubmissionResult {
  referenceId: string;
  timestamp: string;
  formData: RFQFormData;
  estimatedEngineeringDays: string;
}
