/**
 * AEObility Technical Sprint Pricing Architecture
 * Path: src/lib/pricing.ts
 * Single Source of Truth (SSOT) for all SKUs, tiers, SLAs, and commercial governance rules.
 * Reconciled to docs/pricing/Technical Sprint Pricing Table _ AEObility - SSOT_Website_Pricing.csv
 * Locale: en-AU (Australian English spelling and AUD currency, zero em dashes)
 */

export type SprintSKUCategory =
  | 'blueprint'
  | 'onboarding'
  | 'macro'
  | 'micro'
  | 'foundation'
  | 'enterprise'
  | 'hourly'
  | 'advisory';

export interface SprintSKU {
  code: string;
  name: string;
  priceExGst: number;
  gstAmount: number;
  priceIncGst: number;
  handsOnEffort: string;
  deliverySla: string;
  category: SprintSKUCategory;
  purpose: string;
  deliverables: string[];
  onboardingFeeExGst?: number;
  isWaivedWithPackage?: boolean;
  includedSkus?: string[];
  inclusionsBonusValueExGst?: number;
  appliesBlueprintCredit?: boolean;
  netPriceAfterCreditExGst?: number;
  month3NetInvoiceExGst?: number;
  upgradeCreditWindowDays?: number;
  creditPolicySummary: string;
}

export interface PricingTier {
  id: string;
  name: string;
  tagline: string;
  priceDisplay: string;
  priceExGst: number;
  sla: string;
  targetGoal: string;
  deliverables: string[];
  skuCodes: string[];
  popular: boolean;
  ctaText: string;
  ctaHref: string;
  badge?: string;
  inclusionsBadge?: string;
}

export interface GovernanceRules {
  creditWindowDays: number;
  creditAmountExGst: number;
  blueprintCreditWindowDays: number;
  blueprintCreditAmountExGst: number;
  microUpgradeCreditWindowDays: number;
  microUpgradeCreditAmountExGst: number;
  outOfScopeHourlyRate: number;
  hourlyRateExGst: number;
  gstRate: number;
  turnkeyPageLimit: number;
  clientIpOwnership: string;
  ipOwnership: string;
  retainerCadence: string;
  retainerCadenceDays: number;
  outOfScopeRate: string;
}

export interface GovernancePolicyRule {
  ruleId: 'GOV-01' | 'GOV-02' | 'GOV-03' | 'GOV-04' | 'GOV-05';
  category: string;
  policyStandard: string;
  specification: string;
  qualifyingWindow: string;
  scopeEligibility: string;
  ineligibleServices: string;
  clientProtection: string;
}

// ============================================================================
// 1. GOVERNANCE RULES & COMPLIANCE MATRIX (GOV-01 to GOV-05)
// ============================================================================

export const GOVERNANCE_RULES: GovernanceRules = {
  creditWindowDays: 60,
  creditAmountExGst: 995,
  blueprintCreditWindowDays: 60,
  blueprintCreditAmountExGst: 995,
  microUpgradeCreditWindowDays: 30,
  microUpgradeCreditAmountExGst: 295,
  outOfScopeHourlyRate: 220,
  hourlyRateExGst: 220,
  gstRate: 0.1,
  turnkeyPageLimit: 10,
  clientIpOwnership: '100% Outright Client IP Ownership',
  ipOwnership: '100% Outright Client IP Ownership',
  retainerCadence: 'Governed 30-Day Sprint Cycles (3x $1,980/mo MRR)',
  retainerCadenceDays: 30,
  outOfScopeRate: '$220 AUD ex. GST / hr',
};

export const GOVERNANCE_MATRIX: GovernancePolicyRule[] = [
  {
    ruleId: 'GOV-01',
    category: 'Credit Reversal Policy',
    policyStandard: '100% Blueprint Diagnostic Credit Absorption',
    specification:
      '100% of the $995 upfront Strategic Blueprint fee is credited against the Month 3 invoice of AEO Foundation: 90-Day Managed Program (AEO-90D-PRGM), maintaining $5,940 total cash parity ($1,980/mo x 3).',
    qualifyingWindow: 'Strict 60-Calendar-Day Window (expires 23:59 AEST on Day 60)',
    scopeEligibility: 'AEO Foundation: 90-Day Managed Program (AEO-90D-PRGM, $5,940 AUD)',
    ineligibleServices:
      'AEO Foundation: Macro Sprint (AEO-FND-MACRO, $1,990 AUD), Macro Sprints 1-4 (SS1MACRO-SS4MACRO, $1,980 AUD), Standalone Micro-Sprints ($495 AUD), and ad-hoc technical hours ($220/hr)',
    clientProtection: 'Guarantees zero net cost for the diagnostic roadmap upon 90-day commitment.',
  },
  {
    ruleId: 'GOV-02',
    category: 'Expiry & Extension Governance',
    policyStandard: 'Strict 60-Day Expiry Window Enforcement',
    specification:
      'The 60-day credit window commences electronically upon delivery of the Blueprint audit report; unredeemed credit lapses without rollover.',
    qualifyingWindow: '60 Calendar Days Post-Delivery',
    scopeEligibility: 'Valid 90-day implementations initiated within 60 calendar days',
    ineligibleServices: 'Implementations initiated more than 60 days post-delivery',
    clientProtection: 'Clear pre-contractual notice compliant with Australian Consumer Law standards.',
  },
  {
    ruleId: 'GOV-03',
    category: 'Technical Onboarding',
    policyStandard: 'Complimentary Onboarding & Environment Setup',
    specification:
      'Technical Onboarding ($250 AUD value) is included at $0.00 for Blueprint, Macro Sprints, and Foundation packages; billed only for standalone Micro-Sprints.',
    qualifyingWindow: '1 to 2 Business Days during Kickoff',
    scopeEligibility: 'Blueprint (BPSTRAT), Macro Sprints, AEO-FND-MACRO, and AEO-90D-PRGM',
    ineligibleServices: 'Standalone Micro-Sprints without prior onboarding setup',
    clientProtection: 'Eliminates administrative friction and upfront setup surcharges on bundled tiers.',
  },
  {
    ruleId: 'GOV-04',
    category: 'Tax Compliance & GST',
    policyStandard: 'ATO Pre-Tax Credit & Net GST Calculation',
    specification:
      'All pricing is quoted ex. GST for Australian B2B clients; 10% GST is calculated strictly on the net invoice balance due (Month 3: $1,980 - $995 credit = $985 net balance = $98.50 GST, compliant with ATO Ruling GSTR 2000/19).',
    qualifyingWindow: 'Applied per invoice cycle (M1, M2, M3)',
    scopeEligibility: 'All domestic Australian corporate entities and registered businesses',
    ineligibleServices: 'Offshore entities (GST-free supply under Section 38-190)',
    clientProtection: 'Prevents GST overpayment and ensures clean BAS compliance.',
  },
  {
    ruleId: 'GOV-05',
    category: 'Entity & Domain Scope',
    policyStandard: 'Non-Transferable Single Entity & Web Domain Licence',
    specification:
      'Credit redemption and implementation deliverables are tied to the specific domain and corporate entity audited in the Blueprint; client retains 100% IP ownership of all injected schema and graph code.',
    qualifyingWindow: 'Entire engagement lifecycle',
    scopeEligibility: 'Single verified root domain and associated brand entity profiles',
    ineligibleServices: 'Third-party domains, sibling affiliate brands, or secondary entities',
    clientProtection: '100% outright client IP ownership with zero proprietary platform lock-in.',
  },
];

// ============================================================================
// 2. TECHNICAL SPRINT CATALOGUE (ALL 29 CANONICAL SKUs)
// ============================================================================

export const TECHNICAL_SPRINT_CATALOG: Record<string, SprintSKU> = {
  // Diagnostic & Blueprint Category
  'FREE-AUDIT': {
    code: 'FREE-AUDIT',
    name: 'Free Automated Website Audit',
    priceExGst: 0,
    gstAmount: 0,
    priceIncGst: 0,
    handsOnEffort: 'Automated (0 Hrs)',
    deliverySla: '24 Hours',
    category: 'blueprint',
    purpose: 'Top-of-funnel diagnostic entry point generating baseline visibility metrics and readiness indicators.',
    deliverables: [
      'Automated 6-stage technical crawl',
      'AI First Impression score and classification',
      'Readiness PASS/FAIL verdict report',
    ],
    creditPolicySummary: 'Complimentary automated diagnostic.',
  },
  BPMICRO: {
    code: 'BPMICRO',
    name: 'Micro-Blueprint Scope Validation',
    priceExGst: 295,
    gstAmount: 29.5,
    priceIncGst: 324.5,
    handsOnEffort: '30 Minutes',
    deliverySla: '1 Business Day',
    category: 'blueprint',
    upgradeCreditWindowDays: 30,
    purpose:
      'Streamlined diagnostic scope validation for lower-barrier subsprint engagements; 100% ($295) credited toward BPSTRAT or a technical sprint within 30 calendar days.',
    deliverables: [
      'Pre-meeting automated scan',
      'Baseline entity resolution check',
      'Subsprint scoping report',
      '30-day 100% ($295) upgrade credit toward BPSTRAT or a technical sprint',
    ],
    creditPolicySummary: '100% ($295) upgrade credit toward BPSTRAT or a technical sprint within 30 calendar days.',
  },
  BPSTRAT: {
    code: 'BPSTRAT',
    name: 'Strategic Blueprint',
    priceExGst: 995,
    gstAmount: 99.5,
    priceIncGst: 1094.5,
    handsOnEffort: '4-6 Hours',
    deliverySla: '5 Business Days',
    category: 'blueprint',
    appliesBlueprintCredit: false,
    includedSkus: ['ONBOARD'],
    purpose:
      'Diagnose missing business entities, schema drift, and retrieval vulnerabilities across search networks. 100% ($995) credited exclusively toward AEO Foundation: 90-Day Managed Program (AEO-90D-PRGM) within 60 calendar days.',
    deliverables: [
      '5-Check, 15-Point AEO & GEO Readiness Audit Report',
      '@id Entity Map, Code & Schema Recommendations',
      'Prioritised 90-Day Implementation Roadmap',
      '30-Min Walkthrough Call (5-Day SLA, Minimal Disruption)',
    ],
    creditPolicySummary:
      '100% ($995) credited exclusively toward AEO Foundation: 90-Day Managed Program (AEO-90D-PRGM) within 60 calendar days (excludes AEO-FND-MACRO and Macro Sprints 1-4).',
  },

  // Onboarding & Setup
  ONBOARD: {
    code: 'ONBOARD',
    name: 'Technical Onboarding & Setup',
    priceExGst: 250,
    gstAmount: 25,
    priceIncGst: 275,
    handsOnEffort: '1-1.5 Hours',
    deliverySla: '2 Business Days',
    category: 'onboarding',
    isWaivedWithPackage: true,
    purpose:
      'Initial technical client setup, system integration, and baseline configuration. Included at $0.00 ($250 value) on Blueprint, Macro Sprints, and Foundation packages; $250 standalone.',
    deliverables: [
      'System onboarding and credential access validation',
      'Google Search Console and Bing Places pipeline integration',
      'Baseline pre-deployment telemetry environment initialisation',
    ],
    creditPolicySummary: 'Complimentary ($0.00 / $250 value) on Blueprint, Macro Sprints, and Foundation packages.',
  },

  // Fixed-Fee Advisory & Client Sessions
  'CL-INTAKE': {
    code: 'CL-INTAKE',
    name: 'Architecture & Discovery Kickoff',
    priceExGst: 220,
    gstAmount: 22,
    priceIncGst: 242,
    handsOnEffort: '45 Mins (Fixed-Fee Live Call)',
    deliverySla: 'Within 3 Business Days of Booking',
    category: 'advisory',
    isWaivedWithPackage: true,
    purpose:
      'Live stakeholder scoping, entity fact alignment, and tech onboarding (fixed-fee session, distinct from standard $220/hr technical rate). Included at $0.00 with AEO-FND-MACRO and AEO-90D-PRGM; $220 standalone.',
    deliverables: [
      'Live scoping session recording and transcript',
      'Baseline entity fact intake document',
      'Technical access and staging environment confirmation',
    ],
    creditPolicySummary: 'Complimentary ($0.00 / $220 value) on AEO-FND-MACRO and AEO-90D-PRGM.',
  },
  'CL-REVIEW': {
    code: 'CL-REVIEW',
    name: 'Sprint Handover & Strategy Debrief',
    priceExGst: 285,
    gstAmount: 28.5,
    priceIncGst: 313.5,
    handsOnEffort: '45 Mins (Fixed-Fee Live Call)',
    deliverySla: 'Within 2 Business Days of Completion',
    category: 'advisory',
    isWaivedWithPackage: true,
    purpose:
      'Screen-share walkthrough of schema validation, IndexNow responses, and next steps (fixed-fee session). Included at $0.00 with AEO-FND-MACRO, AEO-90D-PRGM, and all Macro Sprints (SS1MACRO-SS4MACRO); $285 standalone.',
    deliverables: [
      'Handover walkthrough screen-share recording',
      'Validated schema audit report',
      'IndexNow submission log and verification summary',
    ],
    creditPolicySummary: 'Complimentary ($0.00 / $285 value) on Macro Sprints, AEO-FND-MACRO, and AEO-90D-PRGM.',
  },
  'CL-ADV': {
    code: 'CL-ADV',
    name: 'Monthly Advisory Call',
    priceExGst: 350,
    gstAmount: 35,
    priceIncGst: 385,
    handsOnEffort: '60 Mins (Fixed-Fee Live Call)',
    deliverySla: 'Monthly Scheduled Cadence',
    category: 'advisory',
    isWaivedWithPackage: true,
    purpose:
      'High-level monthly entity health review, schema drift audit, and AI search visibility check (fixed-fee scheduled cadence). Included at $0.00 with AEO-FND-MACRO, AEO-90D-PRGM, and all Macro Sprints; $350 standalone.',
    deliverables: [
      'Monthly entity health scorecard',
      'Schema drift and citation parity audit log',
      'Strategic optimisation priorities and roadmap guidance',
    ],
    creditPolicySummary: 'Complimentary ($0.00 / $350 value) on Macro Sprints, AEO-FND-MACRO, and AEO-90D-PRGM.',
  },

  // Foundation Deployments (Standalone Macro Sprint vs. 90-Day Managed Program)
  'AEO-FND-MACRO': {
    code: 'AEO-FND-MACRO',
    name: 'AEO Foundation: Macro Sprint',
    priceExGst: 1990,
    gstAmount: 199,
    priceIncGst: 2189,
    handsOnEffort: '12 Hours',
    deliverySla: '4 Weeks (One-Time Sprint)',
    category: 'foundation',
    includedSkus: ['ONBOARD', 'CL-INTAKE', 'CL-REVIEW', 'CL-ADV'],
    inclusionsBonusValueExGst: 1105,
    appliesBlueprintCredit: false,
    purpose:
      'Fixed-scope 4-pillar turnkey deployment across up to 10 core pages (no ongoing retainer). Includes $1,105 in complimentary setup and advisory sessions at $0.00. Standalone pricing; not eligible for the 60-day $995 Blueprint credit.',
    deliverables: [
      'Pillar 1: Nested JSON-LD schema graph across priority pages (Organisation, LocalBusiness, Service, GeoCoordinates, FAQPage)',
      'Pillar 2: Answer-first atomic copy rewrites across up to 10 core commercial pages',
      'Pillar 3: Hub-and-spoke semantic lattice and contextual internal linking',
      'Pillar 4: Canonical Brand Facts page and GBP, Apple Maps, and Bing Places NAP parity',
      'Complimentary $1,105 Session & Setup Bundle ($0.00): ONBOARD ($250), CL-INTAKE ($220), CL-REVIEW ($285), and CL-ADV ($350)',
    ],
    creditPolicySummary: 'Standalone turnkey sprint ($1,990 ex. GST); not eligible for 60-day Blueprint credit.',
  },
  'AEO-90D-PRGM': {
    code: 'AEO-90D-PRGM',
    name: 'AEO Foundation: 90-Day Managed Program',
    priceExGst: 5940,
    gstAmount: 594,
    priceIncGst: 6534,
    handsOnEffort: '42.25 Hours (36 Hrs Retainer + 6.25 Hrs Setup/Blueprint)',
    deliverySla: '90 Days (3 Monthly Cycles at $1,980/mo)',
    category: 'foundation',
    includedSkus: ['ONBOARD', 'CL-INTAKE', 'CL-REVIEW', 'CL-ADV', 'HO-ROADMAP'],
    inclusionsBonusValueExGst: 1105,
    appliesBlueprintCredit: true,
    netPriceAfterCreditExGst: 4945,
    month3NetInvoiceExGst: 985,
    purpose:
      'Governed 90-day managed rollout ($1,980/mo x 3 months) across up to 10 core pages with 8 priority fixes, 30/60-day retrieval checks, and handover roadmap. Includes $1,105 complimentary sessions at $0.00 and is exclusively eligible for the 60-day $995 Blueprint credit ($4,945 net; Month 3 invoice $985 ex. GST).',
    deliverables: [
      'Month 1 ($1,980): Production JSON-LD schema graph, syntax repair, and answer-first copy restructuring (Fixes 1-4)',
      'Month 2 ($1,980): Bidirectional semantic entity lattice, anchor optimisation, Brand Facts, and NAP parity (Fixes 5-8)',
      'Month 3 ($1,980 gross / $985 net with Blueprint credit): 30/60-day LLM retrieval checks, crawl telemetry, and HO-ROADMAP handover',
      'Complimentary $1,105 Session & Setup Bundle ($0.00): ONBOARD ($250), CL-INTAKE ($220), CL-REVIEW ($285), and CL-ADV ($350)',
      'Exclusive 60-day 100% ($995) Strategic Blueprint credit applied directly on Month 3 invoice',
    ],
    creditPolicySummary:
      'Exclusively eligible for 60-day $995 Blueprint credit on Month 3 invoice ($4,945 net ex. GST; Month 3 net invoice $985 ex. GST).',
  },

  // Bundled Macro Sprints ($1,980 AUD ex. GST each, up to 5 pages)
  SS1MACRO: {
    code: 'SS1MACRO',
    name: 'SS1: Brand Identity & Schema',
    priceExGst: 1980,
    gstAmount: 198,
    priceIncGst: 2178,
    handsOnEffort: '12 Hours (4x Sprints)',
    deliverySla: '10 Business Days',
    category: 'macro',
    includedSkus: ['ONBOARD', 'CL-REVIEW', 'CL-ADV'],
    inclusionsBonusValueExGst: 885,
    appliesBlueprintCredit: false,
    purpose:
      'Establish machine-readable identity, resolve entity confusion, and deploy rich schema graphs across up to 5 pages. Includes $885 complimentary setup and sessions at $0.00 (excludes CL-INTAKE).',
    deliverables: [
      'Bundles 4x Micro-Sprints (SS1MICRO1-SS1MICRO4) up to 5 pages',
      'Location and Service Schema Injection with GeoCoordinates',
      'Canonical Business Facts consolidation and legalName mapping',
      'Complete JSON-LD validation, nesting repair, and syntax cleanup',
      'Complimentary $885 Setup & Session Package ($0.00): ONBOARD ($250), CL-REVIEW ($285), and CL-ADV ($350)',
    ],
    creditPolicySummary: 'Standalone pricing; not eligible for 60-day Blueprint credit.',
  },
  SS1MICRO1: {
    code: 'SS1MICRO1',
    name: 'Location Schema Injection',
    priceExGst: 495,
    gstAmount: 49.5,
    priceIncGst: 544.5,
    onboardingFeeExGst: 250,
    handsOnEffort: '3 Hours (Half-Day)',
    deliverySla: '3 Business Days',
    category: 'micro',
    appliesBlueprintCredit: false,
    purpose: 'Add complete location-level schema to one target page.',
    deliverables: [
      'LocalBusiness JSON-LD schema deployment',
      'GeoCoordinates, OpeningHoursSpecification, and ServiceArea definition',
      'ContactPoint verification and schema markup test validation',
    ],
    creditPolicySummary: 'Standalone pricing (+$250 onboarding if standalone); not eligible for Blueprint credit.',
  },
  SS1MICRO2: {
    code: 'SS1MICRO2',
    name: 'Service Schema Injection',
    priceExGst: 495,
    gstAmount: 49.5,
    priceIncGst: 544.5,
    onboardingFeeExGst: 250,
    handsOnEffort: '3 Hours (Half-Day)',
    deliverySla: '3 Business Days',
    category: 'micro',
    appliesBlueprintCredit: false,
    purpose: 'Add structured Service schema to one primary service page.',
    deliverables: [
      'Service schema graph deployment',
      'ServiceType, AreaServed, Provider, and offers definition',
      'Parent organisation linkage and related service mapping',
    ],
    creditPolicySummary: 'Standalone pricing (+$250 onboarding if standalone); not eligible for Blueprint credit.',
  },
  SS1MICRO3: {
    code: 'SS1MICRO3',
    name: 'Canonical Business Facts Consolidation',
    priceExGst: 495,
    gstAmount: 49.5,
    priceIncGst: 544.5,
    onboardingFeeExGst: 250,
    handsOnEffort: '3 Hours (Half-Day)',
    deliverySla: '3 Business Days',
    category: 'micro',
    appliesBlueprintCredit: false,
    purpose: 'Standardise business facts for AI engines and local directory profiles.',
    deliverables: [
      'Single-source-of-truth business facts dictionary',
      'Name, Address, Phone (NAP) standardisation across site assets',
      'Legal name, ABN, and founding details verification',
    ],
    creditPolicySummary: 'Standalone pricing (+$250 onboarding if standalone); not eligible for Blueprint credit.',
  },
  SS1MICRO4: {
    code: 'SS1MICRO4',
    name: 'JSON-LD Validation and Repair',
    priceExGst: 495,
    gstAmount: 49.5,
    priceIncGst: 544.5,
    onboardingFeeExGst: 250,
    handsOnEffort: '3 Hours (Half-Day)',
    deliverySla: '3 Business Days',
    category: 'micro',
    appliesBlueprintCredit: false,
    purpose: 'Validate and repair broken or conflicting schema blocks across priority pages.',
    deliverables: [
      'JSON-LD syntax and hierarchy validation audit',
      'Correction of schema collision and circular references',
      'Removal of deprecated Schema.org fields and warning resolution',
    ],
    creditPolicySummary: 'Standalone pricing (+$250 onboarding if standalone); not eligible for Blueprint credit.',
  },

  SS2MACRO: {
    code: 'SS2MACRO',
    name: 'SS2: Commercial Answer Architecture',
    priceExGst: 1980,
    gstAmount: 198,
    priceIncGst: 2178,
    handsOnEffort: '12 Hours (4x Sprints)',
    deliverySla: '10 Business Days',
    category: 'macro',
    includedSkus: ['ONBOARD', 'CL-REVIEW', 'CL-ADV'],
    inclusionsBonusValueExGst: 885,
    appliesBlueprintCredit: false,
    purpose:
      'Convert priority pages into retrieval-ready atomic content blocks for generative engines (up to 5 pages). Includes $885 complimentary setup and sessions at $0.00 (excludes CL-INTAKE).',
    deliverables: [
      'Bundles 4x Micro-Sprints (SS2MICRO1-SS2MICRO4) up to 5 pages',
      'Answer-first atomic copy restructuring (90-120 token blocks)',
      'Conversational FAQ extraction and expansion with FAQPage schema',
      'Passage-level chunking, heading hierarchy optimisation, and query intent mapping',
      'Complimentary $885 Setup & Session Package ($0.00): ONBOARD ($250), CL-REVIEW ($285), and CL-ADV ($350)',
    ],
    creditPolicySummary: 'Standalone pricing; not eligible for 60-day Blueprint credit.',
  },
  SS2MICRO1: {
    code: 'SS2MICRO1',
    name: 'Single Page Atomic Rewrite',
    priceExGst: 495,
    gstAmount: 49.5,
    priceIncGst: 544.5,
    onboardingFeeExGst: 250,
    handsOnEffort: '3 Hours (Half-Day)',
    deliverySla: '3 Business Days',
    category: 'micro',
    appliesBlueprintCredit: false,
    purpose: 'Rewrite one critical page into retrieval-ready atomic answer blocks.',
    deliverables: [
      'Answer-first copy restructuring for direct AI passage extraction',
      'Problem-solution-outcome segmentation',
      'Optimised 90-120 token chunk formatting',
    ],
    creditPolicySummary: 'Standalone pricing (+$250 onboarding if standalone); not eligible for Blueprint credit.',
  },
  SS2MICRO2: {
    code: 'SS2MICRO2',
    name: 'FAQ Extraction and Expansion',
    priceExGst: 495,
    gstAmount: 49.5,
    priceIncGst: 544.5,
    onboardingFeeExGst: 250,
    handsOnEffort: '3 Hours (Half-Day)',
    deliverySla: '3 Business Days',
    category: 'micro',
    appliesBlueprintCredit: false,
    purpose: 'Build AI-ready conversational FAQs for one priority service page.',
    deliverables: [
      '5 to 8 atomic conversational FAQ pairs',
      'Direct answer-first phrasing targeting real customer questions',
      'FAQPage Schema.org markup injection',
    ],
    creditPolicySummary: 'Standalone pricing (+$250 onboarding if standalone); not eligible for Blueprint credit.',
  },
  SS2MICRO3: {
    code: 'SS2MICRO3',
    name: 'Passage-Level Structuring and Chunking',
    priceExGst: 495,
    gstAmount: 49.5,
    priceIncGst: 544.5,
    onboardingFeeExGst: 250,
    handsOnEffort: '3 Hours (Half-Day)',
    deliverySla: '3 Business Days',
    category: 'micro',
    appliesBlueprintCredit: false,
    purpose: 'Restructure one page into machine-friendly content chunks.',
    deliverables: [
      'Intent-aligned heading hierarchy restructuring (H1 -> H2 -> H3)',
      'Semantic density optimisation preventing context dilution',
      'Clear topical boundaries per passage',
    ],
    creditPolicySummary: 'Standalone pricing (+$250 onboarding if standalone); not eligible for Blueprint credit.',
  },
  SS2MICRO4: {
    code: 'SS2MICRO4',
    name: 'Query Alignment and Intent Mapping',
    priceExGst: 495,
    gstAmount: 49.5,
    priceIncGst: 544.5,
    onboardingFeeExGst: 250,
    handsOnEffort: '3 Hours (Half-Day)',
    deliverySla: '3 Business Days',
    category: 'micro',
    appliesBlueprintCredit: false,
    purpose: 'Align one page with active conversational AI search queries.',
    deliverables: [
      'Conversational search intent mapping and user intent matrix',
      'Integration of high-frequency AI prompt patterns',
      'Direct answer placement in high-salience positions',
    ],
    creditPolicySummary: 'Standalone pricing (+$250 onboarding if standalone); not eligible for Blueprint credit.',
  },

  SS3MACRO: {
    code: 'SS3MACRO',
    name: 'SS3: Semantic Lattice & Query Coverage',
    priceExGst: 1980,
    gstAmount: 198,
    priceIncGst: 2178,
    handsOnEffort: '12 Hours (4x Sprints)',
    deliverySla: '10 Business Days',
    category: 'macro',
    includedSkus: ['ONBOARD', 'CL-REVIEW', 'CL-ADV'],
    inclusionsBonusValueExGst: 885,
    appliesBlueprintCredit: false,
    purpose:
      'Build internal concept relationships, hub-and-spoke lattices, and cross-page structural meaning (up to 5 pages). Includes $885 complimentary setup and sessions at $0.00 (excludes CL-INTAKE).',
    deliverables: [
      'Bundles 4x Micro-Sprints (SS3MICRO1-SS3MICRO4) up to 5 pages',
      'Three-node semantic lattice deployment connecting services to proof',
      'Descriptive entity anchor text optimisation across priority pages',
      'Concept cluster reinforcement, orphan page mitigation, and query coverage expansion',
      'Complimentary $885 Setup & Session Package ($0.00): ONBOARD ($250), CL-REVIEW ($285), and CL-ADV ($350)',
    ],
    creditPolicySummary: 'Standalone pricing; not eligible for 60-day Blueprint credit.',
  },
  SS3MICRO1: {
    code: 'SS3MICRO1',
    name: 'Three-Node Semantic Lattice Patch',
    priceExGst: 495,
    gstAmount: 49.5,
    priceIncGst: 544.5,
    onboardingFeeExGst: 250,
    handsOnEffort: '3 Hours (Half-Day)',
    deliverySla: '3 Business Days',
    category: 'micro',
    appliesBlueprintCredit: false,
    purpose: 'Build a concept lattice connecting one core service cluster.',
    deliverables: [
      'Three-node micro-lattice architecture',
      'Bidirectional contextual linking between service, concept, and evidence',
      'Descriptive entity anchor text implementation',
    ],
    creditPolicySummary: 'Standalone pricing (+$250 onboarding if standalone); not eligible for Blueprint credit.',
  },
  SS3MICRO2: {
    code: 'SS3MICRO2',
    name: 'Anchor Optimisation for One Page',
    priceExGst: 495,
    gstAmount: 49.5,
    priceIncGst: 544.5,
    onboardingFeeExGst: 250,
    handsOnEffort: '3 Hours (Half-Day)',
    deliverySla: '3 Business Days',
    category: 'micro',
    appliesBlueprintCredit: false,
    purpose: 'Improve internal linking logic and anchor signalling for one key page.',
    deliverables: [
      'Audit of inbound and outbound anchors',
      'Rewrite generic anchors into descriptive topical entity links',
      'Contextual relationship mapping for crawler extraction',
    ],
    creditPolicySummary: 'Standalone pricing (+$250 onboarding if standalone); not eligible for Blueprint credit.',
  },
  SS3MICRO3: {
    code: 'SS3MICRO3',
    name: 'Concept Cluster Reinforcement',
    priceExGst: 495,
    gstAmount: 49.5,
    priceIncGst: 544.5,
    onboardingFeeExGst: 250,
    handsOnEffort: '3 Hours (Half-Day)',
    deliverySla: '3 Business Days',
    category: 'micro',
    appliesBlueprintCredit: false,
    purpose: 'Strengthen semantic meaning across a small cluster of related pages.',
    deliverables: [
      'Cluster relevance mapping across 3 to 5 pages',
      'Cross-page anchor alignment and topical hierarchy reinforcement',
      'Elimination of internal link dead-ends',
    ],
    creditPolicySummary: 'Standalone pricing (+$250 onboarding if standalone); not eligible for Blueprint credit.',
  },
  SS3MICRO4: {
    code: 'SS3MICRO4',
    name: 'Query Coverage & Intent Expansion',
    priceExGst: 495,
    gstAmount: 49.5,
    priceIncGst: 544.5,
    onboardingFeeExGst: 250,
    handsOnEffort: '3 Hours (Half-Day)',
    deliverySla: '3 Business Days',
    category: 'micro',
    appliesBlueprintCredit: false,
    purpose: 'Expand semantic lattice nodes to cover long-tail conversational query patterns.',
    deliverables: [
      'Intent-to-cluster query map',
      'Target semantic query injection list',
      'Answer retrieval coverage validation report',
    ],
    creditPolicySummary: 'Standalone pricing (+$250 onboarding if standalone); not eligible for Blueprint credit.',
  },

  SS4MACRO: {
    code: 'SS4MACRO',
    name: 'SS4: Brand Facts & External Trust',
    priceExGst: 1980,
    gstAmount: 198,
    priceIncGst: 2178,
    handsOnEffort: '12 Hours (4x Sprints)',
    deliverySla: '10 Business Days',
    category: 'macro',
    includedSkus: ['ONBOARD', 'CL-REVIEW', 'CL-ADV'],
    inclusionsBonusValueExGst: 885,
    appliesBlueprintCredit: false,
    purpose:
      'Standardise cross-directory citations, build canonical brand facts, and eliminate external hallucination risks (up to 5 pages). Includes $885 complimentary setup and sessions at $0.00 (excludes CL-INTAKE).',
    deliverables: [
      'Bundles 4x Micro-Sprints (SS4MICRO1-SS4MICRO4) up to 5 pages',
      'Hyper-local NAP consistency audit and legacy directory citation cleanup',
      'Canonical Brand Facts page deployment on client domain',
      'Bing Places entity claiming, verification, and synchronisation',
      'Complimentary $885 Setup & Session Package ($0.00): ONBOARD ($250), CL-REVIEW ($285), and CL-ADV ($350)',
    ],
    creditPolicySummary: 'Standalone pricing; not eligible for 60-day Blueprint credit.',
  },
  SS4MICRO1: {
    code: 'SS4MICRO1',
    name: 'NAP Standardisation',
    priceExGst: 495,
    gstAmount: 49.5,
    priceIncGst: 544.5,
    onboardingFeeExGst: 250,
    handsOnEffort: '3 Hours (Half-Day)',
    deliverySla: '3 Business Days',
    category: 'micro',
    appliesBlueprintCredit: false,
    purpose: 'Correct Name, Address, and Phone inconsistencies across core directories.',
    deliverables: [
      'Hyper-local NAP audit across Google Business Profile, Apple Maps, Bing, and directories',
      'Cross-directory standardisation checklist',
      'Resolution of conflicting phone numbers, addresses, and naming variations',
    ],
    creditPolicySummary: 'Standalone pricing (+$250 onboarding if standalone); not eligible for Blueprint credit.',
  },
  SS4MICRO2: {
    code: 'SS4MICRO2',
    name: 'Directory Citation Cleanup',
    priceExGst: 495,
    gstAmount: 49.5,
    priceIncGst: 544.5,
    onboardingFeeExGst: 250,
    handsOnEffort: '3 Hours (Half-Day)',
    deliverySla: '3 Business Days',
    category: 'micro',
    appliesBlueprintCredit: false,
    purpose: 'Clean up legacy citations in one major directory set.',
    deliverables: [
      'Directory account credentials and profile audit',
      'Correction of outdated business hours, URLs, and descriptions',
      'Removal or merge of duplicate directory entries',
    ],
    creditPolicySummary: 'Standalone pricing (+$250 onboarding if standalone); not eligible for Blueprint credit.',
  },
  SS4MICRO3: {
    code: 'SS4MICRO3',
    name: 'Brand Facts Page Creation',
    priceExGst: 495,
    gstAmount: 49.5,
    priceIncGst: 544.5,
    onboardingFeeExGst: 250,
    handsOnEffort: '3 Hours (Half-Day)',
    deliverySla: '3 Business Days',
    category: 'micro',
    appliesBlueprintCredit: false,
    purpose: 'Deploy a canonical Brand Facts page on the client domain.',
    deliverables: [
      'Single source of truth Brand Facts page deployment',
      'Machine-readable atomic business facts block',
      'Entity graph reinforcement with direct verification provenance',
    ],
    creditPolicySummary: 'Standalone pricing (+$250 onboarding if standalone); not eligible for Blueprint credit.',
  },
  SS4MICRO4: {
    code: 'SS4MICRO4',
    name: 'Bing Places & Secondary Engine Optimisation',
    priceExGst: 495,
    gstAmount: 49.5,
    priceIncGst: 544.5,
    onboardingFeeExGst: 250,
    handsOnEffort: '3 Hours (Half-Day)',
    deliverySla: '3 Business Days',
    category: 'micro',
    appliesBlueprintCredit: false,
    purpose: 'Claim, verify, and synchronise entity data across Bing Places and secondary AI retrieval sources.',
    deliverables: [
      'Bing Places entity profile claiming and verification',
      'Structured business profile synchronisation with GBP baseline',
      'Schema/NAP cross-link audit and Copilot readiness check',
    ],
    creditPolicySummary: 'Standalone pricing (+$250 onboarding if standalone); not eligible for Blueprint credit.',
  },

  // Enterprise & Ad-Hoc Offerings
  'ADV-LATTICE': {
    code: 'ADV-LATTICE',
    name: 'Advanced Semantic Lattice Architecture',
    priceExGst: 6359,
    gstAmount: 635.9,
    priceIncGst: 6994.9,
    handsOnEffort: '~30 Hours (Full Architecture)',
    deliverySla: '15-20 Business Days',
    category: 'enterprise',
    appliesBlueprintCredit: false,
    purpose: 'Enterprise-grade full-site concept graph and cross-page structural linking network.',
    deliverables: [
      'Full-site semantic lattice across multi-tier service categories',
      'Comprehensive entity anchor strategy and contextual taxonomy',
      'Multi-location relationship mapping and entity disambiguation',
      'Custom vector passage chunking architecture for complex enterprise domains',
    ],
    creditPolicySummary: 'Custom enterprise scope; not eligible for 60-day Blueprint credit.',
  },
  'HO-ROADMAP': {
    code: 'HO-ROADMAP',
    name: 'Handover Roadmap & Strategic Transition',
    priceExGst: 155,
    gstAmount: 15.5,
    priceIncGst: 170.5,
    handsOnEffort: '1 Hour',
    deliverySla: '3-5 Business Days',
    category: 'enterprise',
    appliesBlueprintCredit: false,
    purpose: 'Formalise quarterly handover roadmap, strategic transition, and ongoing retainer governance.',
    deliverables: [
      'Comprehensive 90-day handover roadmap report',
      'Governance transition scorecard with telemetry verification logs',
      'Quarter-ahead optimisation priorities and ongoing SLA options',
    ],
    creditPolicySummary: 'Included in AEO-90D-PRGM Month 3; $155 standalone.',
  },
  'HOURLY-DEV': {
    code: 'HOURLY-DEV',
    name: 'Hourly Technical Engineering',
    priceExGst: 220,
    gstAmount: 22,
    priceIncGst: 242,
    handsOnEffort: '1 Hour',
    deliverySla: '1-3 Business Days',
    category: 'hourly',
    appliesBlueprintCredit: false,
    purpose: 'Dedicated out-of-scope technical engineering, custom script injection, database integrations, or bespoke development.',
    deliverables: [
      'Dedicated technical engineering execution',
      'Sprint execution log and time tracking record',
      'Direct code commits / pull request deployment',
      'Post-implementation technical verification',
    ],
    creditPolicySummary: 'Standalone hourly rate ($220/hr ex. GST); not eligible for Blueprint credit.',
  },
};

// ============================================================================
// 3. CORE COMMERCIAL PRICING TIERS (FOR UI & GRIDS)
// ============================================================================

export const PRICING_TIERS: PricingTier[] = [
  {
    id: 'blueprint',
    name: 'Strategic Blueprint',
    tagline: 'Diagnostic & Planning',
    priceDisplay: '$995 AUD',
    priceExGst: 995,
    sla: '5 Business Days',
    targetGoal:
      'Find the data errors, missing business facts, and structured code issues preventing search engines and AI models from recommending your business.',
    deliverables: [
      '5-Check, 15-Point AEO & GEO Readiness Audit Report',
      '@id Entity Map, Code & Schema Recommendations',
      'Prioritised 90-Day Implementation Roadmap',
      '30-Min Walkthrough Call (5-Day SLA, Minimal Disruption)',
    ],
    skuCodes: ['BPSTRAT'],
    popular: false,
    ctaText: 'Commission Strategic Blueprint',
    ctaHref: '/contact?tier=blueprint',
    badge: '100% ($995 ex. GST) credited exclusively toward AEO Foundation 90-Day Managed Program within 60 days',
  },
  {
    id: 'foundation-macro',
    name: 'AEO Foundation: Macro Sprint',
    tagline: 'Standalone 4-Week Turnkey Sprint',
    priceDisplay: '$1,990 AUD',
    priceExGst: 1990,
    sla: '4 Weeks (One-Time Sprint)',
    targetGoal:
      'Fixed-scope 4-pillar turnkey deployment across up to 10 core pages with zero ongoing retainer.',
    deliverables: [
      'Nested JSON-LD Schema Graph across priority commercial pages',
      'Answer-First Atomic Copy Rewrites (up to 10 core pages)',
      'Hub-and-Spoke Semantic Lattice & Internal Linking',
      'Canonical Brand Facts Page & Directory NAP Alignment',
    ],
    skuCodes: ['AEO-FND-MACRO'],
    popular: false,
    ctaText: 'Deploy Foundation Macro Sprint',
    ctaHref: '/contact?tier=foundation-macro',
    badge: 'One-time 4-week sprint • No retainer • Not eligible for $995 Blueprint credit',
    inclusionsBadge: '$1,105 Complimentary Sessions Included ($0.00)',
  },
  {
    id: 'foundation',
    name: 'AEO Foundation: 90-Day Managed Program',
    tagline: 'Governed 90-Day Rollout (Recommended)',
    priceDisplay: '$1,980 AUD / mo (3 Months)',
    priceExGst: 5940,
    sla: '90 Days (3 Monthly Cycles)',
    targetGoal:
      'Governed 3-month managed rollout ($5,940 gross / $4,945 net after $995 Blueprint credit) across up to 10 pages with 8 priority fixes, 30/60-day retrieval checks, and handover roadmap.',
    deliverables: [
      'Month 1: Production JSON-LD Schema Graph & Answer-First Copy (Fixes 1-4)',
      'Month 2: Semantic Entity Lattice, Brand Facts & NAP Parity (Fixes 5-8)',
      'Month 3: 30/60-Day LLM Retrieval Checks & 90-Day Handover Roadmap',
      'Exclusive 60-Day $995 Blueprint Credit (Month 3 Net Invoice: $985 ex. GST)',
    ],
    skuCodes: ['AEO-90D-PRGM'],
    popular: true,
    ctaText: 'Start 90-Day Managed Program',
    ctaHref: '/contact?tier=foundation',
    badge: 'Exclusive $995 Blueprint credit eligible ($4,945 net) • 100% Client IP Ownership',
    inclusionsBadge: '$1,105 Complimentary Sessions Included ($0.00)',
  },
  {
    id: 'macro-sprints',
    name: 'AEO Sprints (Macro & Micro)',
    tagline: 'Modular Fixed-Scope Execution',
    priceDisplay: 'From $495 AUD',
    priceExGst: 1980,
    sla: '3 Days (Micro) / 10 Days (Macro)',
    targetGoal:
      'Focused technical work blocks to clear site bottlenecks, expand service pages, and fix schema or citations with zero long-term contracts.',
    deliverables: [
      'Micro-Sprints ($495): 1 priority page, schema fix, or directory cleanup (3-day SLA)',
      'Macro Sprints ($1,980): 4x bundled Micro-Sprints across 1 pillar up to 5 pages (10-day SLA)',
      'Direct CMS Deployment or Ready-to-Paste Engineering Drop-In',
      'Full Documentation, Schema Validation & IndexNow Verification',
    ],
    skuCodes: ['SS1MACRO', 'SS2MACRO', 'SS3MACRO', 'SS4MACRO'],
    popular: false,
    ctaText: 'Explore AEO Sprints',
    ctaHref: '/solutions/aeo-sprint',
    badge: 'Standalone modular pricing • No lock-in contracts • Not eligible for Blueprint credit',
    inclusionsBadge: '$885 Session & Setup Package Included on Macro Sprints ($0.00)',
  },
];

// ============================================================================
// 4. HELPER FUNCTIONS
// ============================================================================

/**
 * Format a numeric amount into a standardised Australian Dollar string.
 * Example: formatAudCurrency(1990) -> "$1,990 AUD ex. GST"
 */
export function formatAudCurrency(
  amount: number,
  options: { includeTaxSuffix?: boolean; roundToZero?: boolean; includeAudCode?: boolean } = {}
): string {
  const { includeTaxSuffix = true, roundToZero = true, includeAudCode = true } = options;

  const formattedNumber = new Intl.NumberFormat('en-AU', {
    style: 'currency',
    currency: 'AUD',
    minimumFractionDigits: roundToZero ? 0 : 2,
    maximumFractionDigits: roundToZero ? 0 : 2,
  }).format(amount);

  if (!includeAudCode && !includeTaxSuffix) {
    return formattedNumber;
  }

  if (!includeTaxSuffix) {
    return `${formattedNumber} AUD`;
  }

  return `${formattedNumber} AUD ex. GST`;
}

/**
 * Calculates total price including 10% Australian GST.
 */
export function calculateIncGst(priceExGst: number): number {
  return Math.round(priceExGst * (1 + GOVERNANCE_RULES.gstRate) * 100) / 100;
}

/**
 * Calculates net balance payable for an implementation package,
 * subtracting the $995 Blueprint credit if eligible and within the 60-day credit window.
 */
export function calculateNetBalance(
  basePrice: number,
  appliesBlueprintCredit: boolean
): number {
  if (!appliesBlueprintCredit) {
    return basePrice;
  }
  return Math.max(0, basePrice - GOVERNANCE_RULES.blueprintCreditAmountExGst);
}

/**
 * Retrieves a SKU by its canonical code.
 */
export function getSkuByCode(code: string): SprintSKU | undefined {
  return TECHNICAL_SPRINT_CATALOG[code];
}

/**
 * Retrieves all SKUs matching a specific category.
 */
export function getSkusByCategory(category: SprintSKUCategory): SprintSKU[] {
  return Object.values(TECHNICAL_SPRINT_CATALOG).filter(
    (sku) => sku.category === category
  );
}

/**
 * Retrieves all Macro Sprints (SS1MACRO through SS4MACRO).
 */
export function getMacroSprints(): SprintSKU[] {
  return getSkusByCategory('macro');
}

/**
 * Retrieves all Micro-Sprints ($495 half-day units), optionally filtered by pillar prefix.
 * Example: getMicroSprints('SS1') returns SS1MICRO1 through SS1MICRO4.
 */
export function getMicroSprints(pillarPrefix?: 'SS1' | 'SS2' | 'SS3' | 'SS4'): SprintSKU[] {
  const micros = getSkusByCategory('micro');
  if (!pillarPrefix) {
    return micros;
  }
  return micros.filter((sku) => sku.code.startsWith(pillarPrefix));
}
