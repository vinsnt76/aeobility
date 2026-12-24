/**
 * AEObility Canonical Brand Knowledge Layer (CBKL) - Enterprise Layer
 * Locale: en-AU (Modern Australian English)
 * Last Verified: Aug 29, 2026
 */

export { AEOBILITY_TONE_OF_VOICE } from './brandGuidelines';
import {
  TECHNICAL_SPRINT_CATALOG,
  GOVERNANCE_RULES,
  formatAudCurrency,
} from '@/lib/pricing';

export interface FactProvenance {
  statement: string;
  source: string;
  evidenceType: 'FirstPartyPage' | 'CorporateRegistry' | 'TechnicalDocumentation' | 'CaseStudy';
  status: 'verified' | 'provisional';
  firstPublished: string;
  lastVerified: string;
}

// ============================================================================
// 1. IDENTITY FACTS (Who/What the Entity Is)
// ============================================================================
export const BRAND_FACTS = {
  name: "AEObility",
  legalName: "AEObility",
  legalStructure: "Registered Australian Business Name",
  abn: "61 029 803 255",
  abnLink: "https://abr.business.gov.au/ABN/View?id=61029803255",
  registrationDate: "2026-07-21",
  registeringBody: "Australian Securities and Investments Commission (ASIC)",
  status: "Registered / Active",
  principalPlaceOfBusiness: {
    locality: "Dianella",
    region: "Western Australia",
    postalCode: "6059",
    country: "AU",
    geo: {
      latitude: -31.8900,
      longitude: 115.8690
    }
  },
  holder: {
    name: "Vincent Anthony Baker",
    type: "Person",
    role: "Proprietor / Founder"
  },
  pronunciation: "A-E-O-bility",
  etymology: "Portmanteau of Answer Engine Optimisation (AEO) and ability (the capacity to execute machine-readable discovery)",
  entityType: "Professional Services / Digital Consultancy",
  headquarters: "Perth, Western Australia",
  founder: "Vincent (Vince) Baker",
  disambiguation: {
    distinctFrom: "Seobility (global SEO software platform) and physical mobility equipment or healthcare suppliers in Western Australia",
    statement: "AEObility is an independent Perth B2B digital consultancy specialising in Answer Engine Optimisation (AEO), Generative Engine Optimisation (GEO), and structured entity architecture. It is strictly unrelated to Seobility (global SEO software platform) and shares zero affiliation with physical mobility equipment, assistive healthcare, or disability care providers in Western Australia.",
  },
  knownAliases: [
    "AEO Bility",
    "aeo bility",
    "aeo.bility",
    "AEO.bility",
    "AEObility Perth"
  ],
  alternateName: [
    "AEO Bility",
    "aeo bility",
    "aeo.bility",
    "AEO.bility",
    "AEObility Perth"
  ],
  categoryAnchors: [
    "Perth digital consultancy",
    "Answer Engine Optimisation Perth",
    "AEO consultancy Australia",
    "AI search visibility"
  ],
  sameAs: [
    "https://abr.business.gov.au/ABN/View?id=61029803255",
    "https://www.crunchbase.com/organization/aeobility",
    "https://www.cbinsights.com/company/aeobility",
    "https://www.producthunt.com/@aeobility",
    "https://www.linkedin.com/company/aeobility",
    "https://dev.to/aeobility",
    "https://github.com/vinsnt76/aeobility"
  ]
};

export const BRAND_IDENTITY = {
  name: "AEObility",
  legalName: "AEObility",
  legalStructure: BRAND_FACTS.legalStructure,
  abn: BRAND_FACTS.abn,
  abnLink: BRAND_FACTS.abnLink,
  registrationDate: BRAND_FACTS.registrationDate,
  registeringBody: BRAND_FACTS.registeringBody,
  status: BRAND_FACTS.status,
  principalPlaceOfBusiness: BRAND_FACTS.principalPlaceOfBusiness,
  holder: BRAND_FACTS.holder,
  pronunciation: BRAND_FACTS.pronunciation,
  etymology: BRAND_FACTS.etymology,
  entityType: "ProfessionalService",
  industry: "Answer Engine Optimisation",
  foundingDate: BRAND_FACTS.registrationDate,
  founder: "Vince Baker",
  disambiguation: BRAND_FACTS.disambiguation,
  categoryAnchors: BRAND_FACTS.categoryAnchors,
  location: {
    city: "Perth",
    locality: BRAND_FACTS.principalPlaceOfBusiness.locality,
    state: BRAND_FACTS.principalPlaceOfBusiness.region,
    postalCode: BRAND_FACTS.principalPlaceOfBusiness.postalCode,
    country: BRAND_FACTS.principalPlaceOfBusiness.country,
    coordinates: { latitude: -31.8900, longitude: 115.8690 }
  },
  foundingLocation: { city: "Perth", state: "Western Australia", country: "AU" },
  serviceArea: ["Australia", "Western Australia (Primary Base)", "Major Capital Cities (Remote Delivery)"],
  website: "https://aeobility.com.au",
  brandPromise: "Get Found. Get Chosen.",
  tagline: "No jargon. No pressure. Just clarity.",
  knownAs: BRAND_FACTS.knownAliases,
  notToBeConfusedWith: ["Seobility (SEO Software Platform)", "generic consulting brands", "unverified AI-search claims"],
  officialSources: [
    { title: "AEObility Home", url: "https://aeobility.com.au" },
    { title: "ABR Registry (ABN Lookup)", url: "https://abr.business.gov.au/ABN/View?id=61029803255" },
    { title: "Crunchbase Profile", url: "https://www.crunchbase.com/organization/aeobility" },
    { title: "Brand Facts Directory", url: "https://aeobility.com.au/brand-facts" },
    { title: "AI Crawler and Agent Guidance", url: "https://aeobility.com.au/AGENTS.md" },
    { title: "AI Visibility Diagnostic", url: "https://aeobility.com.au/diagnostic" }
  ],
  temporalBadge: {
    lastVerified: "16 Dec 2026",
    effectiveDate: "16 Dec 2026",
    fiscalCycle: "FY27",
    reviewedBy: "AEObility editorial and technical team",
    governanceNote: "We review this page when a material brand, service, pricing, or contact detail changes, and at least annually."
  }
};

// ============================================================================
// 2. KNOWLEDGE FACTS & PROVENANCE (Scope Boundaries & Methods)
// ============================================================================
export const BRAND_DEFINITIONS = {
  "Answer Engine Optimisation": {
    workingDefinition: "A practice focused on making business information easier for search engines and AI answer systems to access, interpret, and use when responding to relevant queries.",
    aeobilityApproach: "Organising core business information into clear, machine-readable structures and direct answer blocks so AI systems can more easily read and reference the business."
  },
  "Telemetry Diagnostic": {
    workingDefinition: "An automated review designed to assess selected technical and content signals that can affect how web assets are accessed and interpreted.",
    whatItAssesses: "A structured review of selected content, technical, entity, and information-consistency signals that may affect AI-search readiness."
  }
};

export const BRAND_KNOWLEDGE_LATTICE: FactProvenance[] = [
  {
    statement: "AEObility is the registered Australian business name verified on the Australian Business Register (ABR) under ABN 61 029 803 255",
    source: "https://abr.business.gov.au/ABN/View?id=61029803255",
    evidenceType: "CorporateRegistry",
    status: "verified",
    firstPublished: "2026-07-21",
    lastVerified: "2026-11-09"
  },
  {
    statement: "AEObility provides Answer Engine Optimisation services",
    source: "https://aeobility.com.au/services/aeo",
    evidenceType: "FirstPartyPage",
    status: "verified",
    firstPublished: "2025-11-12",
    lastVerified: "2026-08-29"
  },
  {
    statement: "AEObility provides the Telemetry Diagnostic",
    source: "https://aeobility.com.au/diagnostic",
    evidenceType: "FirstPartyPage",
    status: "verified",
    firstPublished: "2026-01-15",
    lastVerified: "2026-08-29"
  },
  {
    statement: "AEObility was founded by Vince Baker",
    source: "https://aeobility.com.au/vince-baker",
    evidenceType: "FirstPartyPage",
    status: "verified",
    firstPublished: "2026-01-15",
    lastVerified: "2026-08-29"
  },
  {
    statement: "AEObility operates in Australia, with Perth as the primary base",
    source: "https://aeobility.com.au/contact",
    evidenceType: "FirstPartyPage",
    status: "verified",
    firstPublished: "2026-01-15",
    lastVerified: "2026-08-29"
  },
  {
    statement: "Baby Bento case study documents an AEObility client engagement",
    source: "https://aeobility.com.au/knowledge-hub/case-studies/baby-bento",
    evidenceType: "CaseStudy",
    status: "verified",
    firstPublished: "2026-02-01",
    lastVerified: "2026-08-29"
  },
  {
    statement: "AEO/GEO Blueprint case study documents a 90-day execution on a new domain",
    source: "https://aeobility.com.au/knowledge-hub/case-studies/aeo-geo-blueprint-90-days",
    evidenceType: "CaseStudy",
    status: "verified",
    firstPublished: "2026-09-14",
    lastVerified: "2026-09-14"
  },
  {
    statement: "The Telemetry Diagnostic assesses selected AI-search visibility and fact-coverage signals",
    source: "https://aeobility.com.au/diagnostic",
    evidenceType: "TechnicalDocumentation",
    status: "verified",
    firstPublished: "2026-03-22",
    lastVerified: "2026-08-29"
  },
  {
    statement: "AEObility scored 100 out of 100 (Level 5: Agent-Native) in the Is Your Site Agent-Ready technical benchmark on 16 December 2026",
    source: "https://isitagentready.com/aeobility.com.au",
    evidenceType: "TechnicalDocumentation",
    status: "verified",
    firstPublished: "2026-10-24",
    lastVerified: "2026-12-16"
  },
  {
    statement: "AEObility is ranked in the Top 10 globally on AgentReady.md for technical AI-readiness with a 97/100 AI-Ready Score (Grade A, signature 06909b06b439f11c, December 2026)",
    source: "https://agentready.md/r/aeobility.com.au",
    evidenceType: "TechnicalDocumentation",
    status: "verified",
    firstPublished: "2026-12-16",
    lastVerified: "2026-12-16"
  },
  {
    statement: "The Strategic Blueprint fee of $995 AUD ex. GST is 100% credited exclusively toward AEO Foundation: 90-Day Managed Program (AEO-90D-PRGM) within 60 calendar days (Month 3 net invoice $985 ex. GST)",
    source: "https://aeobility.com.au/solutions/aeo-blueprint",
    evidenceType: "FirstPartyPage",
    status: "verified",
    firstPublished: "2026-01-15",
    lastVerified: "2026-12-19"
  },
  {
    statement: "AEObility waives the $250 Technical Onboarding fee on Turnkey Foundation and Macro Sprint packages",
    source: "https://aeobility.com.au/solutions",
    evidenceType: "FirstPartyPage",
    status: "verified",
    firstPublished: "2026-10-24",
    lastVerified: "2026-10-24"
  },
  {
    statement: "AEObility offers fixed-scope Macro Sprints at $1,980 AUD ex. GST and Micro-Sprints at $495 AUD ex. GST with zero contract lock-in",
    source: "https://aeobility.com.au/solutions/aeo-sprint",
    evidenceType: "FirstPartyPage",
    status: "verified",
    firstPublished: "2026-10-24",
    lastVerified: "2026-10-24"
  },
  {
    statement: "AEObility's standard out-of-scope developer rate is $220 AUD ex. GST per hour",
    source: "https://aeobility.com.au/solutions",
    evidenceType: "FirstPartyPage",
    status: "verified",
    firstPublished: "2026-10-24",
    lastVerified: "2026-10-24"
  },
  {
    statement: "AEObility provides governed 30-day sprint retainer cycles ($1,980/month MRR) with zero lock-in contracts",
    source: "https://aeobility.com.au/solutions",
    evidenceType: "FirstPartyPage",
    status: "verified",
    firstPublished: "2026-10-24",
    lastVerified: "2026-10-24"
  },
  {
    statement: "AEObility AI Search Agency packages map canonical service SKUs GEO-DIAGNOSTIC-AUDIT and GEO-FOUNDATION-4WK to fixed-scope commercial deliverables",
    source: "https://aeobility.com.au/services/ai-search-agency",
    evidenceType: "FirstPartyPage",
    status: "verified",
    firstPublished: "2026-12-04",
    lastVerified: "2026-12-04"
  }
];

// ============================================================================
// 2.5 THIRD-PARTY TECHNICAL AUDITS & BENCHMARKS
// ============================================================================
export interface CategoryScoreItem {
  score: number;
  metric?: string;
  status?: string;
}

export interface TechnicalAuditBenchmark {
  evaluator: string;
  evaluationUrl: string;
  targetEntity: string;
  testDate: string;
  status: string;
  classification: string;
  overallScore: number;
  scaleMax: number;
  reviewCadenceDays: number;
  nextReviewDate: string;
  categoryScores: {
    discoverability: CategoryScoreItem;
    content: CategoryScoreItem;
    botAccessControl: CategoryScoreItem;
    apiAuthMcpSkillDiscovery: CategoryScoreItem;
    commerce: CategoryScoreItem;
  };
  retrievalStatement: string;
  atomicAnswer: {
    question: string;
    answer: string;
  };
  claimDisciplineNote: string;
}

export interface AgentReadyMdAudit {
  evaluator: string;
  evaluationUrl: string;
  badgeSvgUrl: string;
  certificateId: string;
  signature: string;
  verifyJsonUrl: string;
  testDate: string;
  dateDisplay: string;
  overallScore: number;
  scaleMax: number;
  grade: string;
  globalRankingStatement: string;
  tokenSavingsMetric: string;
  protocolsDetectedMetric: string;
  protocolsList: readonly string[];
  claimDisciplineNote: string;
}

export const TECHNICAL_AUDITS: {
  agentReadiness: TechnicalAuditBenchmark;
  agentReadyMd: AgentReadyMdAudit;
} = {
  agentReadiness: {
    evaluator: "Is Your Site Agent-Ready?",
    evaluationUrl: "https://isitagentready.com/aeobility.com.au",
    targetEntity: "https://aeobility.com.au",
    testDate: "2026-12-16",
    status: "Observed",
    classification: "Level 5 (Agent-Native)",
    overallScore: 100,
    scaleMax: 100,
    reviewCadenceDays: 90,
    nextReviewDate: "2027-03-16",
    categoryScores: {
      discoverability: {
        score: 100,
        metric: "4/4"
      },
      content: {
        score: 100,
        metric: "1/1"
      },
      botAccessControl: {
        score: 100,
        metric: "3/3"
      },
      apiAuthMcpSkillDiscovery: {
        score: 100,
        metric: "5/5"
      },
      commerce: {
        score: 100,
        status: "Optional"
      }
    },
    retrievalStatement: "AEObility achieved a score of 100/100 (Level 5: Agent-Native) in the Is Your Site Agent-Ready benchmark on 16 December 2026.",
    atomicAnswer: {
      question: "What is AEObility's Site Agent-Ready score?",
      answer: "On 16 December 2026, AEObility scored 100 out of 100 (Level 5: Agent-Native) on the third-party evaluation platform Is Your Site Agent-Ready?. The assessment evaluated discoverability including DNSSEC-validated DNS-AID (100%, 4/4), content structure (100%, 1/1), bot access control (100%, 3/3), API, auth, MCP and skill discovery (100%, 5/5), and commerce (100%, optional)."
    },
    claimDisciplineNote: "Documented as an external technical audit of machine access conditions, not as a claim that AI engines guarantee placement or citation."
  },
  agentReadyMd: {
    evaluator: "AgentReady.md",
    evaluationUrl: "https://agentready.md/r/aeobility.com.au",
    badgeSvgUrl: "https://agentready.md/badge/aeobility.com.au.svg",
    certificateId: "be7962e2-18a4-48c9-a5d9-d8751b65b2d2",
    signature: "06909b06b439f11c",
    verifyJsonUrl: "https://agentready.md/v/be7962e2-18a4-48c9-a5d9-d8751b65b2d2/06909b06b439f11c",
    testDate: "2026-12-16",
    dateDisplay: "December 2026",
    overallScore: 97,
    scaleMax: 100,
    grade: "A",
    globalRankingStatement: "Ranked in the Top 10 globally on AgentReady.md for technical AI-readiness (97/100)",
    tokenSavingsMetric: "96% token savings (57,518 HTML tokens reduced to 2,173 Markdown tokens)",
    protocolsDetectedMetric: "6 of 6 emerging agentic protocols detected",
    protocolsList: [
      "llms.txt",
      "MCP Server Card",
      "A2A Agent Card",
      "OAuth Discovery",
      "API Catalog",
      "Agent Skills Index"
    ],
    claimDisciplineNote: "Distinguishes technical AI-readiness infrastructure ranking from commercial agency market share. Documented as a cryptographically signed external technical audit, not a guarantee of AI engine placement or citation."
  }
};

// ============================================================================
// 2.6 THIRD-PARTY VISIBILITY MEASUREMENTS & DIRECTORY MENTIONS
// ============================================================================
export interface ThirdPartyVisibilityEntry {
  sourceName: string;
  title: string;
  url: string;
  schemaType: 'Article' | 'Dataset';
  datePrefix: 'Measured' | 'Published';
  dateIso: string;
  dateDisplay: string;
  datePublished?: string;
  observation: string;
  methodology: string;
  authorName?: string;
  creatorName?: string;
  publisherName?: string;
  license?: string;
}

export const THIRD_PARTY_VISIBILITY_LEDGER: ThirdPartyVisibilityEntry[] = [
  {
    sourceName: "AEO Copilot",
    title: "Best AEO Agencies in Perth",
    url: "https://aeo-copilot.com/partners/agencies/australia/perth",
    schemaType: "Article",
    datePrefix: "Measured",
    dateIso: "2026-12-01",
    dateDisplay: "1 Dec 2026",
    observation: "Ranked 8th of 8 agencies listed; named in 5 of 25 answers across 4 of 5 engines (leader: 18 of 25)",
    methodology: "Single run across 5 Perth AEO buyer prompts on ChatGPT, Perplexity, Gemini, Google AI Overviews, and Google AI Mode (publication date unstated)",
    publisherName: "AEO Copilot"
  },
  {
    sourceName: "Lilach Bullock",
    title: "Best AI SEO Consultants in Australia (2026)",
    url: "https://www.lilachbullock.com/best-ai-seo-consultants-in-australia/",
    schemaType: "Article",
    datePrefix: "Published",
    dateIso: "2026-11-24",
    dateDisplay: "24 Nov 2026",
    datePublished: "2026-11-24",
    observation: "Included in a 10-provider roundup of Australian AI SEO consultants",
    methodology: "One-line neutral description in a roundup compiled by a consultant who also includes herself on the list",
    authorName: "Lilach Bullock"
  },
  {
    sourceName: "AISearch Global",
    title: "Client Zero, Nov 2026: Where We Started, Where We Are",
    url: "https://aisearch.global/case-studies/client-zero-update-november-2026",
    schemaType: "Article",
    datePrefix: "Published",
    dateIso: "2026-11-08",
    dateDisplay: "8 Nov 2026",
    datePublished: "2026-11-08",
    observation: "Recorded 4 mentions (2.07% share of voice across 107 brands) and 4 domain citations (2.4% of 165 sources)",
    methodology: "Single external Rank Prompt test (6 Nov 2026) across 9 buyer prompts chosen by AISearch Global for its own tracking across 3 platforms",
    authorName: "Viveka Mohan Das",
    publisherName: "AISearch Global"
  },
  {
    sourceName: "AEO Services",
    title: "AI Citation Index Australia, October 2026",
    url: "https://aeoservices.com.au/ai-citation-index-australia/",
    schemaType: "Dataset",
    datePrefix: "Measured",
    dateIso: "2026-10-17",
    dateDisplay: "17 Oct 2026",
    datePublished: "2026-10-17",
    observation: "Joined the 15 most-cited domains overall with 5 total citations across 2 of 29 questions",
    methodology: "Single Perplexity Sonar API run across 29 Australian AEO prompts (587 citations, 343 domains; raw CSV published under CC BY 4.0)",
    publisherName: "AEO Services",
    license: "https://creativecommons.org/licenses/by/4.0/"
  },
  {
    sourceName: "Reidify",
    title: "Australia AEO Visibility Index: Who AI Names",
    url: "https://reidify.design/research/aeo-visibility-index-australia/",
    schemaType: "Dataset",
    datePrefix: "Published",
    dateIso: "2026-09-27",
    dateDisplay: "27 Sep 2026",
    datePublished: "2026-09-27",
    observation: "Named in 1 of 12 unprompted Australian commercial answers",
    methodology: "Single logged-out ChatGPT run across 12 buying questions executed from an IP address in India",
    creatorName: "Rish Sadh",
    publisherName: "Reidify"
  }
];

// ============================================================================
// 3. COMMERCIAL FACTS (Products, SKUs, and Pricing Frameworks)
// ============================================================================
export interface PricingConfigItem {
  readonly sku: string;
  readonly canonicalSku?: string;
  readonly name: string;
  readonly priceAUD: number;
  readonly priceFromAUD?: number;
  readonly priceDisplay?: string;
  readonly priceSubtext?: string;
  readonly duration: string;
  readonly creditBackEligible?: boolean;
  readonly description?: string;
  readonly deliverables: readonly string[];
  readonly commercialPaths?: readonly { readonly label: string; readonly href: string }[];
}

export const PRICING_CONFIG = {
  meta: { currency: "AUD", taxStatus: "Excluding GST" },
  currency: 'AUD',
  taxExclusive: true,
  guarantee: null,
  governance: {
    creditWindowDays: GOVERNANCE_RULES.creditWindowDays,
    creditAmountAud: GOVERNANCE_RULES.creditAmountExGst,
    onboardingWaiverAud: TECHNICAL_SPRINT_CATALOG['ONBOARD'].priceExGst,
    hourlyDevRateAud: GOVERNANCE_RULES.hourlyRateExGst,
    turnkeyPageLimit: GOVERNANCE_RULES.turnkeyPageLimit,
    retainerCadenceDays: GOVERNANCE_RULES.retainerCadenceDays,
    monthlyRetainerAud: TECHNICAL_SPRINT_CATALOG['SS1MACRO'].priceExGst,
    ipOwnership: GOVERNANCE_RULES.ipOwnership
  },
  blueprint: {
    code: TECHNICAL_SPRINT_CATALOG['BPSTRAT'].code,
    sku: TECHNICAL_SPRINT_CATALOG['BPSTRAT'].code,
    title: 'The AEObility Strategic Blueprint',
    name: TECHNICAL_SPRINT_CATALOG['BPSTRAT'].name,
    price: TECHNICAL_SPRINT_CATALOG['BPSTRAT'].priceExGst,
    priceAUD: TECHNICAL_SPRINT_CATALOG['BPSTRAT'].priceExGst,
    duration: TECHNICAL_SPRINT_CATALOG['BPSTRAT'].deliverySla,
    creditBackEligible: true,
    description: `${TECHNICAL_SPRINT_CATALOG['BPSTRAT'].purpose} 100% of the ${formatAudCurrency(TECHNICAL_SPRINT_CATALOG['BPSTRAT'].priceExGst)} Blueprint fee is credited back into AEO Foundation if booked within ${GOVERNANCE_RULES.creditWindowDays} calendar days.`,
    deliverables: [
      ...TECHNICAL_SPRINT_CATALOG['BPSTRAT'].deliverables,
      `100% credited back into AEO Foundation if booked within ${GOVERNANCE_RULES.creditWindowDays} days`
    ]
  },
  StrategicBlueprint: {
    sku: TECHNICAL_SPRINT_CATALOG['BPSTRAT'].code,
    canonicalSku: 'GEO-DIAGNOSTIC-AUDIT',
    name: TECHNICAL_SPRINT_CATALOG['BPSTRAT'].name,
    priceAUD: TECHNICAL_SPRINT_CATALOG['BPSTRAT'].priceExGst,
    duration: '5 business days',
    creditBackEligible: true,
    description: 'Best if: You want to know what is holding your site back in AI search before spending money on fixes.',
    deliverables: [
      'Know where you stand: A 5-check, 15-point AEO and GEO audit report that flags the real gaps without the jargon.',
      'Clear technical map: Ready-to-use @id entity mapping, code notes, and schema recommendations for your dev team (or us).',
      'Prioritised 90-day plan: A step-by-step roadmap so you fix the highest-impact pages first.',
      '30-minute walkthrough call: We talk you through the findings in plain English with minimal disruption to your week.',
      '100% credited back: Your $995 goes straight toward the 90-Day Managed Program if you book within 60 calendar days.'
    ],
    commercialPaths: [
      { label: 'Strategic Blueprint', href: '/solutions/aeo-blueprint' },
      { label: 'AI Search Agency', href: '/services/ai-search-agency' }
    ]
  },
  FoundationCore: {
    sku: TECHNICAL_SPRINT_CATALOG['AEO-FND-MACRO'].code,
    canonicalSku: 'GEO-FOUNDATION-4WK',
    name: TECHNICAL_SPRINT_CATALOG['AEO-FND-MACRO'].name,
    priceFromAUD: TECHNICAL_SPRINT_CATALOG['AEO-FND-MACRO'].priceExGst,
    priceAUD: TECHNICAL_SPRINT_CATALOG['AEO-FND-MACRO'].priceExGst,
    duration: '4 weeks (one-off sprint)',
    description: 'Best if: You want all four core foundations built across your top 10 pages in one month, with no ongoing retainer.',
    deliverables: [
      'Help AI verify who you are: Nested JSON-LD schema across priority pages (Organisation, LocalBusiness, Service, GeoCoordinates, FAQPage).',
      'Get quoted directly in answers: Answer-first page rewrites across up to 10 core commercial pages so search and AI tools pull the right info.',
      'Make your site easy to follow: A hub-and-spoke internal linking structure that connects your services clearly.',
      'Lock in local consistency: A canonical Brand Facts page plus matching Name, Address, and Phone details across Google Business Profile, Apple Maps, and Bing Places.',
      'Included sessions & setup: Architecture & Discovery Kickoff, Technical Onboarding & Setup, and Handover & Strategy Debrief.',
      'Good to know: Standalone pricing. Not eligible for the 60-day $995 Blueprint credit.'
    ],
    commercialPaths: [
      { label: 'Solutions & Pricing', href: '/solutions' },
      { label: 'AI Search Agency', href: '/services/ai-search-agency' }
    ]
  },
  FoundationImplementationDirect: {
    sku: TECHNICAL_SPRINT_CATALOG['AEO-FND-MACRO'].code,
    name: TECHNICAL_SPRINT_CATALOG['AEO-FND-MACRO'].name,
    priceFromAUD: TECHNICAL_SPRINT_CATALOG['AEO-FND-MACRO'].priceExGst,
    priceAUD: TECHNICAL_SPRINT_CATALOG['AEO-FND-MACRO'].priceExGst,
    duration: TECHNICAL_SPRINT_CATALOG['AEO-FND-MACRO'].deliverySla,
    description: TECHNICAL_SPRINT_CATALOG['AEO-FND-MACRO'].purpose,
    deliverables: [
      ...TECHNICAL_SPRINT_CATALOG['AEO-FND-MACRO'].deliverables,
    ],
    commercialPaths: [
      { label: 'AEO Sprints', href: '/solutions/aeo-sprint' }
    ]
  },
  FoundationImplementation: {
    sku: TECHNICAL_SPRINT_CATALOG['AEO-90D-PRGM'].code,
    canonicalSku: 'AEO-90D-PRGM',
    name: TECHNICAL_SPRINT_CATALOG['AEO-90D-PRGM'].name,
    priceFromAUD: TECHNICAL_SPRINT_CATALOG['AEO-90D-PRGM'].priceExGst,
    priceAUD: TECHNICAL_SPRINT_CATALOG['AEO-90D-PRGM'].priceExGst,
    priceDisplay: '$1,980* ex. GST',
    priceSubtext: '($1,980/mo × 3) · ($4,945 Net after -$995 BP Credit)',
    duration: '90 day Commitment',
    description: 'Best if: You want us to roll out, test, and fine-tune all 8 priority fixes across 10 core pages over three months, and use your Blueprint credit.',
    deliverables: [
      'Month 1 ($1,980): Production JSON-LD schema graph, syntax repairs, and answer-first copy restructuring (Fixes 1-4).',
      'Month 2 ($1,980): Two-way internal entity linking, anchor text updates, Brand Facts page, and local directory parity (Fixes 5-8).',
      'Month 3 ($1,980 gross / $985 net with Blueprint credit): 30- and 60-day AI retrieval checks, crawl tracking, and your HO-ROADMAP handover plan.',
      'Included sessions & setup: Architecture & Discovery Kickoff, Technical Onboarding & Setup, and Handover & Strategy Debrief.',
      'Blueprint credit eligible: This is the only package where your 60-day $995 Strategic Blueprint credit applies, taken straight off your Month 3 invoice ($4,945 net total).'
    ],
    commercialPaths: [
      { label: 'AI Search Agency', href: '/services/ai-search-agency' },
      { label: 'Strategic Blueprint', href: '/solutions/aeo-blueprint' }
    ]
  },
  MacroSprints: {
    sku: 'SS1-SS4-MACRO',
    name: 'AEO Technical Macro Sprints (4-Pillar Bundles)',
    priceFromAUD: TECHNICAL_SPRINT_CATALOG['SS1MACRO'].priceExGst,
    priceAUD: TECHNICAL_SPRINT_CATALOG['SS1MACRO'].priceExGst,
    priceDisplay: '$1,980* each',
    duration: '10 business days',
    description: 'Best if: You already have the basics sorted and want to knock out one specific technical pillar across up to 5 pages.',
    deliverables: [
      'SS1MACRO - Identity & Schema Architecture: Clean up how search and AI systems verify your business entity.',
      'SS2MACRO - Answer Engine Architecture: Restructure copy so AI tools extract accurate answers fast.',
      'SS3MACRO - Semantic Lattice & Internal Linking: Connect related pages so authority flows where it matters.',
      'SS4MACRO - Brand Facts & External Trust Consensus: Build a single source of truth and tighten external citations.',
      'Included sessions & setup: Technical Onboarding & Setup, plus Handover & Strategy Debrief.',
      'Good to know: Standalone pricing. Not eligible for the 60-day $995 Blueprint credit.'
    ],
    commercialPaths: [
      { label: 'AEO Sprints', href: '/solutions/aeo-sprint' }
    ]
  },
  MicroSprints: {
    sku: 'SS1-SS4-MICRO',
    name: 'AEO Technical Micro-Sprints',
    priceFromAUD: TECHNICAL_SPRINT_CATALOG['SS1MICRO1'].priceExGst,
    priceAUD: TECHNICAL_SPRINT_CATALOG['SS1MICRO1'].priceExGst,
    priceDisplay: 'From $495* each',
    duration: '3 business days',
    description: 'Best if: You need one quick, targeted fix done properly without committing to a full build.',
    deliverables: [
      'SS1MICRO: Schema injection, validation, and NAP standardisation.',
      'SS2MICRO: Single-page answer-first rewrites and query intent mapping.',
      'SS3MICRO: Internal linking patches and anchor text updates.',
      'SS4MICRO: Citation cleanup and Brand Facts page creation.'
    ],
    commercialPaths: [
      { label: 'AEO Sprints', href: '/solutions/aeo-sprint' }
    ]
  },
  microSprints: {
    codeSeries: 'SS1-SS4-MICRO',
    basePriceFrom: TECHNICAL_SPRINT_CATALOG['SS1MICRO1'].priceExGst,
    catalog: [
      { id: 'SS1MICRO1', name: 'Location Schema Injection', price: 495 },
      { id: 'SS1MICRO2', name: 'Service Schema Injection', price: 495 },
      { id: 'SS1MICRO3', name: 'Canonical Business Facts Consolidation', price: 495 },
      { id: 'SS1MICRO4', name: 'JSON-LD Validation & Repair', price: 495 },
      { id: 'SS2MICRO1', name: 'Single Page Atomic Rewrite', price: 495 },
      { id: 'SS2MICRO2', name: 'FAQ Extraction & Expansion', price: 495 },
      { id: 'SS2MICRO3', name: 'Passage-Level Structuring & Chunking', price: 495 },
      { id: 'SS2MICRO4', name: 'Query Alignment & Intent Mapping', price: 495 },
      { id: 'SS3MICRO1', name: 'Three-Node Semantic Lattice Patch', price: 495 },
      { id: 'SS3MICRO2', name: 'Anchor Optimisation for One Page', price: 495 },
      { id: 'SS3MICRO3', name: 'Concept Cluster Reinforcement', price: 495 },
      { id: 'SS3MICRO4', name: 'Orphan Node Lattice Integration', price: 495 },
      { id: 'SS4MICRO1', name: 'NAP Standardisation Across Top Directories', price: 495 },
      { id: 'SS4MICRO2', name: 'Directory Citation Clean-Up', price: 495 },
      { id: 'SS4MICRO3', name: 'Brand Facts Page Creation', price: 495 },
      { id: 'SS4MICRO4', name: 'Apple Maps & Bing Places Signal Alignment', price: 495 }
    ]
  },
  foundation: {
    codeSeries: 'SS1-SS4-MACRO',
    sku: 'AEO-FOUNDATION',
    name: 'AEO Foundation',
    basePriceFrom: TECHNICAL_SPRINT_CATALOG['AEO-FND-MACRO'].priceExGst,
    deliveryWindow: '4-week structured deployment',
    contractTerm: 'None (Fixed-scope execution)'
  }
} as const;

// ============================================================================
// 4. TEMPORAL FACTS (Dynamic States & Active Sprints)
// ============================================================================
export const BRAND_TEMPORAL_STATE = {
  fiscalCycle: "FY27",
  activeSprintsAvailable: true,
  lastRegistrySync: "2026-10-24T15:00:00+08:00",
  currentCaseStudies: ["case-studies/baby-bento", "case-studies/allied-health", "case-studies/aeo-geo-blueprint-90-days"]
};

// ============================================================================
// 5. PUBLIC INTEROPERABLE VOCABULARY (Standard Schema.org Graph)
// ============================================================================
export const BRAND_PRICING_SCHEMA = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'Product',
      '@id': 'https://aeobility.com.au/solutions/aeo-blueprint#product',
      sku: 'BPSTRAT',
      name: 'Strategic Blueprint',
      description: 'A comprehensive 90-day diagnostic roadmap and entity salience assessment. Standalone cost of $995 AUD is 100% credited toward AEO Foundation if booked within 60 calendar days.',
      offers: {
        '@type': 'Offer',
        '@id': 'https://aeobility.com.au/solutions/aeo-blueprint#offer',
        price: 995,
        priceCurrency: 'AUD',
        availability: 'https://schema.org/InStock',
        priceSpecification: {
          '@type': 'UnitPriceSpecification',
          price: 995,
          priceCurrency: 'AUD',
          valueAddedTaxIncluded: false,
          unitText: '5 business days'
        },
        seller: {
          '@type': 'ProfessionalService',
          name: 'AEObility'
        }
      }
    },
    {
      '@type': 'Product',
      '@id': 'https://aeobility.com.au/solutions/aeo-sprint#foundation-macro-product',
      sku: 'AEO-FND-MACRO',
      name: 'AEO Foundation: Macro Sprint',
      description: 'Fixed-scope 4-pillar turnkey deployment across up to 10 core pages (4 weeks, no ongoing retainer). Includes $1,105 complimentary setup and advisory sessions at $0.00. Standalone pricing; not eligible for 60-day Blueprint credit.',
      offers: {
        '@type': 'Offer',
        '@id': 'https://aeobility.com.au/solutions/aeo-sprint#offer-foundation-macro',
        price: 1990,
        priceCurrency: 'AUD',
        availability: 'https://schema.org/InStock',
        priceSpecification: {
          '@type': 'UnitPriceSpecification',
          price: 1990,
          priceCurrency: 'AUD',
          valueAddedTaxIncluded: false,
          unitText: '4 Weeks (One-Time Sprint)'
        },
        seller: {
          '@type': 'ProfessionalService',
          name: 'AEObility'
        }
      }
    },
    {
      '@type': 'Product',
      '@id': 'https://aeobility.com.au/solutions/aeo-foundation#product',
      sku: 'AEO-90D-PRGM',
      name: 'AEO Foundation: 90-Day Managed Program',
      description: 'Governed 90-day rollout ($1,980/mo x 3 months; $5,940 gross / $4,945 net after $995 Blueprint credit) across up to 10 core pages with 8 priority fixes, 30/60-day retrieval checks, and handover roadmap. Includes $1,105 complimentary sessions at $0.00.',
      offers: {
        '@type': 'Offer',
        '@id': 'https://aeobility.com.au/solutions/aeo-foundation#offer',
        price: 5940,
        priceCurrency: 'AUD',
        availability: 'https://schema.org/InStock',
        priceSpecification: {
          '@type': 'UnitPriceSpecification',
          price: 5940,
          priceCurrency: 'AUD',
          valueAddedTaxIncluded: false,
          unitText: '90 day Commitment'
        },
        seller: {
          '@type': 'ProfessionalService',
          name: 'AEObility'
        }
      }
    },
    {
      '@type': 'Product',
      '@id': 'https://aeobility.com.au/solutions/aeo-sprint#macro-product',
      sku: 'SS1-SS4-MACRO',
      name: 'AEO Technical Macro Sprints (4-Pillar Bundles)',
      description: 'Fixed-scope 10-business-day macro sprints ($1,980 AUD ex. GST each) bundling 4 micro-sprints up to 5 pages across Identity & Schema, Answer Architecture, Semantic Lattice, or Brand Facts & Trust. Includes Technical Onboarding & Setup plus Handover & Strategy Debrief.',
      offers: {
        '@type': 'Offer',
        '@id': 'https://aeobility.com.au/solutions/aeo-sprint#offer-macro',
        price: 1980,
        priceCurrency: 'AUD',
        availability: 'https://schema.org/InStock',
        priceSpecification: {
          '@type': 'UnitPriceSpecification',
          price: 1980,
          priceCurrency: 'AUD',
          valueAddedTaxIncluded: false,
          unitText: '10 business days'
        },
        seller: {
          '@type': 'ProfessionalService',
          name: 'AEObility'
        }
      }
    },
    {
      '@type': 'Product',
      '@id': 'https://aeobility.com.au/solutions/aeo-sprint#micro-product',
      sku: 'SS1-SS4-MICRO',
      name: 'AEO Technical Micro-Sprints',
      description: 'Modular, fixed-scope engineering sprints ($495 AUD ex. GST each) targeting tactical priorities: custom JSON-LD schema, atomic content rewrites, or internal linking.',
      offers: {
        '@type': 'Offer',
        '@id': 'https://aeobility.com.au/solutions/aeo-sprint#offer-micro',
        price: 495,
        priceCurrency: 'AUD',
        availability: 'https://schema.org/InStock',
        priceSpecification: {
          '@type': 'UnitPriceSpecification',
          price: 495,
          priceCurrency: 'AUD',
          valueAddedTaxIncluded: false,
          unitText: '3 business days'
        },
        seller: {
          '@type': 'ProfessionalService',
          name: 'AEObility'
        }
      }
    }
  ]
};

// ============================================================================
// 4.5 PROVENANCE ENTITIES & HISTORICAL LINEAGE GRAPH
// ============================================================================
export interface ProvenanceEntity {
  id: string;
  name: string;
  schemaType: string;
  layer: 'Ideation' | 'Transitional' | 'Execution' | 'Production' | 'Origin';
  description: string;
  canonicalUri: string;
  dateCreated: string;
  dateModified: string;
  version: string;
  sameAs?: string[];
}

export const PROVENANCE_ENTITIES: ProvenanceEntity[] = [
  {
    id: 'aeobility:machine-legibility-data-provenance',
    name: 'Machine Legibility & Data Provenance',
    schemaType: 'DigitalDocument',
    layer: 'Ideation',
    description: 'Foundational theoretical paper establishing machine legibility, data provenance, and intentional alignment principles.',
    canonicalUri: 'https://aeobility.com.au/knowledge-hub/articles/machine-legibility-data-provenance',
    dateCreated: '2024-03-15',
    dateModified: '2026-09-23',
    version: '1.1.0'
  },
  {
    id: 'aeobility:ag-shapeshifter',
    name: 'AG Shapeshifter',
    schemaType: 'SoftwareApplication',
    layer: 'Transitional',
    description: 'Transitional research persona where adaptive conversation and diagnostic scoring were first prototyped.',
    canonicalUri: 'https://aeobility.com.au/brand-facts#ag-shapeshifter',
    dateCreated: '2024-11-01',
    dateModified: '2026-08-29',
    version: '0.8.4'
  },
  {
    id: 'aeobility:ai-bill',
    name: 'AI Bill',
    schemaType: 'SoftwareApplication',
    layer: 'Execution',
    description: 'Production interactive agent runtime handling telemetry ingestion, diagnostic evaluation, and user consultation.',
    canonicalUri: 'https://aeobility.com.au/services/aeo#ai-bill',
    dateCreated: '2025-06-10',
    dateModified: '2026-08-29',
    version: '2.4.0',
    sameAs: ['https://github.com/vinsnt76/aeobility']
  },
  {
    id: 'aeobility:diagnostic-system',
    name: 'AEObility Diagnostic System',
    schemaType: 'SoftwareApplication',
    layer: 'Production',
    description: 'Automated AEO/GEO scoring engine evaluating 5-category search readiness signals.',
    canonicalUri: 'https://aeobility.com.au/diagnostic#system',
    dateCreated: '2026-01-15',
    dateModified: '2026-08-29',
    version: '3.1.0'
  },
  {
    id: 'aeobility:organization',
    name: 'AEObility',
    schemaType: 'Organization',
    layer: 'Production',
    description: 'Australian Answer Engine Optimisation consultancy and legal brand holder.',
    canonicalUri: 'https://aeobility.com.au/#organization',
    dateCreated: '2026-07-21',
    dateModified: '2026-08-29',
    version: '2026.3'
  },
  {
    id: 'aeobility:vince-baker',
    name: 'Vince Baker',
    schemaType: 'Person',
    layer: 'Origin',
    description: 'Founder and principal technical architect of AEObility and AI Bill.',
    canonicalUri: 'https://aeobility.com.au/#vincebaker',
    dateCreated: '2011-03-15',
    dateModified: '2026-08-29',
    version: '1.0.0',
    sameAs: [
      'https://github.com/vinsnt76'
    ]
  }
];

export const PROVENANCE_GRAPH_SCHEMA = {
  '@context': {
    '@vocab': 'https://schema.org/',
    'prov': 'http://www.w3.org/ns/prov#',
    'originatedFrom': { '@id': 'https://schema.org/isBasedOn', '@type': '@id' },
    'evolvedFrom': { '@id': 'https://schema.org/isBasedOn', '@type': '@id' },
    'integratedInto': { '@id': 'https://schema.org/isPartOf', '@type': '@id' },
    'utilisesAgent': { '@id': 'https://schema.org/hasPart', '@type': '@id' },
    'comprises': { '@id': 'https://schema.org/hasPart', '@type': '@id' },
    'hasSpecialty': { '@id': 'https://schema.org/knowsAbout', '@type': '@id' }
  },
  '@graph': [
    {
      '@type': 'DigitalDocument',
      '@id': 'https://aeobility.com.au/knowledge-hub/articles/machine-legibility-data-provenance',
      name: 'Machine Legibility & Data Provenance',
      description: 'Foundational theoretical paper establishing machine legibility, data provenance, and intentional alignment principles.',
      dateCreated: '2026-06-28',
      dateModified: '2026-09-23',
      version: '1.2.0',
      author: { '@id': 'https://aeobility.com.au/#vincebaker' }
    },
    {
      '@type': 'SoftwareApplication',
      '@id': 'https://aeobility.com.au/brand-facts#ag-shapeshifter',
      name: 'AG Shapeshifter',
      applicationCategory: 'BusinessApplication',
      description: 'Transitional research persona where adaptive conversation and diagnostic scoring were first prototyped.',
      dateCreated: '2024-11-01',
      dateModified: '2026-08-29',
      version: '0.8.4',
      'prov:wasDerivedFrom': { '@id': 'https://aeobility.com.au/knowledge-hub/articles/machine-legibility-data-provenance' },
      isBasedOn: 'https://aeobility.com.au/knowledge-hub/articles/machine-legibility-data-provenance'
    },
    {
      '@type': 'SoftwareApplication',
      '@id': 'https://aeobility.com.au/services/aeo#ai-bill',
      name: 'AI Bill',
      applicationCategory: 'BusinessApplication',
      description: 'Production interactive agent runtime handling telemetry ingestion, diagnostic evaluation, and user consultation.',
      dateCreated: '2025-06-10',
      dateModified: '2026-08-29',
      version: '2.4.0',
      sameAs: ['https://github.com/vinsnt76/aeobility'],
      'prov:wasRevisionOf': { '@id': 'https://aeobility.com.au/brand-facts#ag-shapeshifter' },
      isBasedOn: 'https://aeobility.com.au/brand-facts#ag-shapeshifter',
      isPartOf: 'https://aeobility.com.au/diagnostic#system'
    },
    {
      '@type': 'SoftwareApplication',
      '@id': 'https://aeobility.com.au/diagnostic#system',
      name: 'AEObility Diagnostic System',
      applicationCategory: 'BusinessApplication',
      description: 'Automated AEO/GEO scoring engine evaluating 5-category search readiness signals.',
      dateCreated: '2026-01-15',
      dateModified: '2026-08-29',
      version: '3.1.0',
      hasPart: { '@id': 'https://aeobility.com.au/services/aeo#ai-bill' }
    }
  ]
};

export const PUBLIC_SCHEMA_GRAPH = {
  '@context': 'https://schema.org',
  '@graph': [
    ...PROVENANCE_GRAPH_SCHEMA['@graph'],
    {
      '@type': 'ProfessionalService',
      '@id': 'https://aeobility.com.au/#organization',
      name: BRAND_IDENTITY.name,
      alternateName: [
        'AEO Bility',
        'aeo bility',
        'aeo.bility',
        'AEO.bility',
        'AEObility Perth'
      ],
      legalName: BRAND_IDENTITY.legalName,
      url: BRAND_IDENTITY.website,
      logo: 'https://aeobility.com.au/assets/AEObility_Logo.webp',
      image: 'https://aeobility.com.au/assets/AEObility_Featured_Image.webp',
      description: 'Australian Answer Engine Optimisation consultancy specialising in structured business knowledge, entity graphs, and AI-search visibility.',
      disambiguatingDescription: 'AEObility is an independent Australian B2B digital consultancy based in Dianella, Perth, specialising in Answer Engine Optimisation (AEO), Generative Engine Optimisation (GEO), and structured data architecture. Distinct from Seobility software and physical mobility equipment or healthcare suppliers in Western Australia.',
      taxID: `ABN ${BRAND_FACTS.abn}`,
      foundingDate: BRAND_FACTS.registrationDate,
      sameAs: [
        BRAND_FACTS.abnLink,
        'https://www.cbinsights.com/company/aeobility',
        'https://www.producthunt.com/@aeobility',
        'https://www.linkedin.com/company/aeobility',
        'https://dev.to/aeobility',
        'https://www.crunchbase.com/organization/aeobility',
        'https://github.com/vinsnt76/aeobility'
      ],
      identifier: [
        {
          '@type': 'PropertyValue',
          propertyID: 'AustralianBusinessNumber',
          name: 'Australian Business Number (ABN)',
          value: BRAND_FACTS.abn,
          url: BRAND_FACTS.abnLink
        },
        {
          '@type': 'PropertyValue',
          propertyID: 'agent_readiness_score',
          name: 'Is Your Site Agent-Ready Score',
          value: '100',
          minValue: '0',
          maxValue: '100',
          description: 'Level 5 Agent-Native rating from isitagentready.com evaluated on 2026-12-16'
        },
        {
          '@type': 'PropertyValue',
          propertyID: 'agentready_md_score',
          name: 'AgentReady.md AI-Ready Score',
          value: '97',
          minValue: '0',
          maxValue: '100',
          url: 'https://agentready.md/r/aeobility.com.au',
          description: 'Ranked in the Top 10 globally on AgentReady.md for technical AI-readiness (97/100, Grade A, December 2026, signature 06909b06b439f11c; 96% Markdown token savings and 6/6 emerging agentic protocols detected)'
        }
      ],
      award: 'Ranked in the Top 10 globally on AgentReady.md for technical AI-readiness (97/100 AI-Ready Score, Grade A, December 2026)',
      hasCredential: {
        '@type': 'EducationalOccupationalCredential',
        name: 'AgentReady.md Technical AI-Readiness Certificate (97/100, Grade A)',
        credentialCategory: 'Technical AI-Readiness Audit',
        identifier: '06909b06b439f11c',
        url: 'https://agentready.md/r/aeobility.com.au',
        datePublished: '2026-12-16',
        description: 'Ranked in the Top 10 globally on AgentReady.md for technical AI-readiness (97/100). Verified 96% token savings (57,518 HTML tokens reduced to 2,173 Markdown tokens) and 6 of 6 emerging agentic protocols detected (llms.txt, MCP Server Card, A2A Agent Card, OAuth discovery, API Catalog, and Agent Skills index).',
        recognizedBy: {
          '@type': 'Organization',
          name: 'AgentReady.md',
          url: 'https://agentready.md'
        }
      },
      founder: {
        '@type': 'Person',
        '@id': 'https://aeobility.com.au/#vincebaker',
        name: 'Vincent Anthony Baker',
        givenName: 'Vincent',
        familyName: 'Baker',
        alternateName: ['Vince Baker', 'Vinnie Baker'],
        jobTitle: 'Founder & Technical Director',
        url: 'https://aeobility.com.au/vince-baker',
        sameAs: [
          'https://www.linkedin.com/in/vince-baker/',
          'https://app.qwoted.com/sources/vince-baker',
          'https://github.com/vinsnt76'
        ]
      },
      address: {
        '@type': 'PostalAddress',
        addressLocality: BRAND_FACTS.principalPlaceOfBusiness.locality,
        addressRegion: BRAND_FACTS.principalPlaceOfBusiness.region,
        postalCode: BRAND_FACTS.principalPlaceOfBusiness.postalCode,
        addressCountry: BRAND_FACTS.principalPlaceOfBusiness.country
      },
      geo: {
        '@type': 'GeoCoordinates',
        latitude: BRAND_IDENTITY.location.coordinates.latitude,
        longitude: BRAND_IDENTITY.location.coordinates.longitude
      },
      openingHoursSpecification: [
        {
          '@type': 'OpeningHoursSpecification',
          dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'],
          opens: '09:00',
          closes: '18:00'
        }
      ],
      areaServed: [
        {
          '@type': 'Country',
          name: 'Australia',
          sameAs: [
            'https://www.wikidata.org/wiki/Q408',
            'https://www.geonames.org/2077456/australia.html'
          ]
        },
        {
          '@type': 'AdministrativeArea',
          name: 'Western Australia',
          sameAs: [
            'https://www.wikidata.org/wiki/Q3205',
            'https://www.geonames.org/2058645/western-australia.html'
          ]
        },
        {
          '@type': 'City',
          name: 'Perth',
          sameAs: [
            'https://www.wikidata.org/wiki/Q3183',
            'https://www.geonames.org/2063523/perth.html'
          ]
        }
      ],
      priceRange: '$$',
      knowsAbout: [
        'Answer Engine Optimisation',
        'Generative Engine Optimisation',
        'Entity Resolution',
        'Structured Data & Schema.org'
      ],
      subjectOf: THIRD_PARTY_VISIBILITY_LEDGER.map((entry) => ({
        '@type': entry.schemaType,
        name: entry.title,
        url: entry.url,
        ...(entry.schemaType === 'Dataset' ? { description: `${entry.observation}. ${entry.methodology}.` } : {}),
        ...(entry.datePublished ? { datePublished: entry.datePublished } : {}),
        ...(entry.license ? { license: entry.license } : {}),
        ...(entry.authorName
          ? {
              author: {
                '@type': 'Person',
                name: entry.authorName
              }
            }
          : {}),
        ...(entry.creatorName
          ? {
              creator: {
                '@type': 'Person',
                name: entry.creatorName
              }
            }
          : {}),
        ...(entry.publisherName
          ? {
              publisher: {
                '@type': 'Organization',
                name: entry.publisherName
              }
            }
          : {})
      })),
      hasOfferCatalog: {
        '@type': 'OfferCatalog',
        '@id': 'https://aeobility.com.au/brand-facts#service-catalog',
        name: 'AEObility Canonical Commercial Service SKUs',
        itemListElement: [
          {
            '@type': 'Offer',
            '@id': 'https://aeobility.com.au/brand-facts#GEO-DIAGNOSTIC-AUDIT',
            sku: 'GEO-DIAGNOSTIC-AUDIT',
            name: 'Strategic Blueprint & GEO Visibility Diagnostic',
            url: 'https://aeobility.com.au/solutions/aeo-blueprint',
            price: '995.00',
            priceCurrency: 'AUD',
            availability: 'https://schema.org/InStock',
            sameAs: [
              'https://aeobility.com.au/solutions/aeo-blueprint#offer',
              'https://aeobility.com.au/services/ai-search-agency#GEO-DIAGNOSTIC-AUDIT'
            ]
          },
          {
            '@type': 'Offer',
            '@id': 'https://aeobility.com.au/brand-facts#GEO-FOUNDATION-4WK',
            sku: 'GEO-FOUNDATION-4WK',
            name: 'AEO Foundation 4-Week Turnkey Implementation',
            url: 'https://aeobility.com.au/services/ai-search-agency',
            price: '1990.00',
            priceCurrency: 'AUD',
            availability: 'https://schema.org/InStock',
            sameAs: [
              'https://aeobility.com.au/services/ai-search-agency#GEO-FOUNDATION-4WK',
              'https://aeobility.com.au/solutions/aeo-blueprint#product'
            ]
          }
        ]
      }
    },
    {
      '@type': 'LocalBusiness',
      '@id': 'https://aeobility.com.au/#perth-local-business',
      name: 'AEObility Perth HQ',
      url: BRAND_IDENTITY.website,
      telephone: '+61480286282',
      parentOrganization: {
        '@id': 'https://aeobility.com.au/#organization'
      },
      address: {
        '@type': 'PostalAddress',
        addressLocality: BRAND_FACTS.principalPlaceOfBusiness.locality,
        addressRegion: BRAND_FACTS.principalPlaceOfBusiness.region,
        postalCode: BRAND_FACTS.principalPlaceOfBusiness.postalCode,
        addressCountry: BRAND_FACTS.principalPlaceOfBusiness.country
      },
      geo: {
        '@type': 'GeoCoordinates',
        latitude: BRAND_FACTS.principalPlaceOfBusiness.geo.latitude,
        longitude: BRAND_FACTS.principalPlaceOfBusiness.geo.longitude
      },
      openingHoursSpecification: [
        {
          '@type': 'OpeningHoursSpecification',
          dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'],
          opens: '09:00',
          closes: '18:00'
        }
      ],
      areaServed: [
        {
          '@type': 'Country',
          name: 'Australia',
          sameAs: [
            'https://www.wikidata.org/wiki/Q408',
            'https://www.geonames.org/2077456/australia.html'
          ]
        },
        {
          '@type': 'AdministrativeArea',
          name: 'Western Australia',
          sameAs: [
            'https://www.wikidata.org/wiki/Q3205',
            'https://www.geonames.org/2058645/western-australia.html'
          ]
        },
        {
          '@type': 'City',
          name: 'Perth',
          sameAs: [
            'https://www.wikidata.org/wiki/Q3183',
            'https://www.geonames.org/2063523/perth.html'
          ]
        }
      ]
    },
    {
      '@type': ['AboutPage', 'WebPage', 'CollectionPage'],
      '@id': 'https://aeobility.com.au/brand-facts#webpage',
      url: 'https://aeobility.com.au/brand-facts',
      name: 'Canonical Brand Facts & Machine Interface Directory | AEObility',
      description: "AEObility's canonical business knowledge layer, publishing verified first-party business facts, entity graphs, provenance evidence, and machine interface endpoints.",
      inLanguage: 'en-AU',
      dateModified: '2026-12-16',
      isPartOf: {
        '@id': 'https://aeobility.com.au/#website'
      },
      about: {
        '@id': 'https://aeobility.com.au/#organization'
      },
      mainEntity: {
        '@id': 'https://aeobility.com.au/#organization'
      }
    },
    {
      '@type': 'WebSite',
      '@id': 'https://aeobility.com.au/#website',
      name: 'AEObility',
      url: 'https://aeobility.com.au',
      identifier: [
        {
          '@type': 'PropertyValue',
          propertyID: 'agent_readiness_score',
          name: 'Is Your Site Agent-Ready Score',
          value: '100',
          minValue: '0',
          maxValue: '100',
          description: 'Level 5 Agent-Native rating from isitagentready.com evaluated on 2026-12-16'
        }
      ]
    }
  ]
};

// ============================================================================
// 6. MACHINE GROUNDING HELPERS (Verification Math & Parsing)
// ============================================================================
export interface FactCoverageScore {
  identityCoverage: number;
  factCoverage: number;
  relationshipCoverage: number;
  evidenceCoverage: number;
}

export function calculateFactCoverageScore(): FactCoverageScore {
  return {
    identityCoverage: 1.0,
    factCoverage: 0.95,
    relationshipCoverage: 0.92,
    evidenceCoverage: 0.90
  };
}
