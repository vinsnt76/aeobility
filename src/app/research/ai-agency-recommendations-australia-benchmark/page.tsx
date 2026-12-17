import React from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import Breadcrumbs from '@/components/Breadcrumbs';
import {
  FileText,
  BarChart3,
  Layers,
  ExternalLink,
  ArrowRight,
  Search,
  AlertTriangle,
  CheckCircle2,
  Compass,
  BookOpen,
  Scale,
  MapPin,
  ListChecks,
  Download,
  ChevronDown,
} from 'lucide-react';

const CANONICAL_URL = 'https://aeobility.com.au/research/ai-agency-recommendations-australia-benchmark';
const DATASET_SHEET_URL =
  'https://docs.google.com/spreadsheets/d/12ErJzwc7fuIZvpyeWHpqnmkjIEDr2v6YkRHIUE5DIh4/edit?usp=drive_web';

const DATASET_FILES = [
  {
    tab: 'Tab 1',
    filename: '01_Cohort3_Executive_Summary.csv',
    label: 'Cohort 3 Executive Summary',
    size: '5.0 KB',
    href: '/datasets/aeobility-naairb-2026-c3/01_Cohort3_Executive_Summary.csv',
    description: 'Headline pass rates, geographic leakage matrix, and reconciled 72.7% attrition summary.',
  },
  {
    tab: 'Tab 2',
    filename: '02_Agency_Test_Matrix_120Runs.csv',
    label: 'Agency Test Matrix (120 Runs)',
    size: '379.3 KB',
    href: '/datasets/aeobility-naairb-2026-c3/02_Agency_Test_Matrix_120Runs.csv',
    description: 'Complete 30-chain, 4-engine raw evaluation ledger across all 6 Australian geographic hubs.',
  },
  {
    tab: 'Tab 3',
    filename: '03_Entity_Alias_Map.csv',
    label: 'Canonical Entity Alias Map',
    size: '0.9 KB',
    href: '/datasets/aeobility-naairb-2026-c3/03_Entity_Alias_Map.csv',
    description: 'Normalisation mapping resolving trading-name variants and brand abbreviations.',
  },
  {
    tab: 'Tab 4',
    filename: '04_Turn2_Retention_Reconciliation.csv',
    label: 'Turn 2 Retention Reconciliation',
    size: '1.6 KB',
    href: '/datasets/aeobility-naairb-2026-c3/04_Turn2_Retention_Reconciliation.csv',
    description: 'Set-intersection persistence formulas, 24 Copilot phantom exclusions, and normalised retention.',
  },
  {
    tab: 'Tab 5',
    filename: '05_Turn3_Entity_Provenance_Audit.csv',
    label: 'Turn 3 Entity Provenance Audit',
    size: '108.2 KB',
    href: '/datasets/aeobility-naairb-2026-c3/05_Turn3_Entity_Provenance_Audit.csv',
    description: 'Line-by-line source classification and first-party URL audit for all 668 Turn 3 entities across all 4 engines.',
  },
];

export const metadata: Metadata = {
  title: 'AI Agency Recommendations Australia: 2026 Study | AEObility',
  description:
    '120 runs across 4 AI engines and 6 Australian cities: 93.3% interstate leakage, 72.7% multi-turn attrition, and only 10.0% full first-party proof.',
  alternates: {
    canonical: CANONICAL_URL,
  },
  openGraph: {
    title: 'AI Agency Recommendations Australia: 2026 Study | AEObility',
    description:
      '120 runs across 4 AI engines and 6 Australian cities: 93.3% interstate leakage, 72.7% multi-turn attrition, and only 10.0% full first-party proof.',
    url: CANONICAL_URL,
    siteName: 'AEObility',
    locale: 'en_AU',
    type: 'article',
    publishedTime: '2026-12-16T00:00:00.000Z',
    authors: ['Vince Baker'],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'AI Agency Recommendations Australia: 2026 Study | AEObility',
    description:
      '120 runs across 4 AI engines and 6 Australian cities: 93.3% interstate leakage, 72.7% multi-turn attrition, and only 10.0% full first-party proof.',
  },
  keywords: [
    'AI agency recommendations Australia',
    'AI search Australia',
    'AI agency benchmark',
    'ChatGPT agency recommendations',
    'AI search accuracy',
    'AI visibility Australia',
    'AI search citations',
    'AI search Perth',
    'AEO Australia',
  ],
};

const ENGINE_PASS_RATES = [
  { engine: 'ChatGPT', pass: '0.0%', partial: '100.0%', fail: '0.0%', passes: '0/30', passNum: 0 },
  { engine: 'Gemini', pass: '6.7%', partial: '70.0%', fail: '23.3%', passes: '2/30', passNum: 6.7 },
  { engine: 'Perplexity', pass: '3.3%', partial: '96.7%', fail: '0.0%', passes: '1/30', passNum: 3.3 },
  { engine: 'Copilot', pass: '30.0%', partial: '70.0%', fail: '0.0%', passes: '9/30', passNum: 30 },
];

const ENGINE_PERFORMANCE_TABLE = [
  {
    engine: 'ChatGPT',
    turn1Recs: 210,
    preExclusionTurn2: 54,
    phantomExclusions: 0,
    validSurvivors: 54,
    exactRetention: '25.7%',
    normalisedSurvivors: 58,
    normalisedRetention: '27.6%',
    trueAttrition: '72.4%',
  },
  {
    engine: 'Gemini',
    turn1Recs: 178,
    preExclusionTurn2: 42,
    phantomExclusions: 0,
    validSurvivors: 42,
    exactRetention: '23.6%',
    normalisedSurvivors: 47,
    normalisedRetention: '26.4%',
    trueAttrition: '73.6%',
  },
  {
    engine: 'Perplexity',
    turn1Recs: 320,
    preExclusionTurn2: 28,
    phantomExclusions: 0,
    validSurvivors: 28,
    exactRetention: '8.8%',
    normalisedSurvivors: 29,
    normalisedRetention: '9.1%',
    trueAttrition: '90.9%',
  },
  {
    engine: 'Copilot',
    turn1Recs: 200,
    preExclusionTurn2: 135,
    phantomExclusions: 24,
    validSurvivors: 111,
    exactRetention: '55.5%',
    normalisedSurvivors: 114,
    normalisedRetention: '57.0%',
    trueAttrition: '43.0%',
  },
  {
    engine: 'Total / Weighted',
    turn1Recs: 908,
    preExclusionTurn2: 259,
    phantomExclusions: 24,
    validSurvivors: 235,
    exactRetention: '25.9%',
    normalisedSurvivors: 248,
    normalisedRetention: '27.3%',
    trueAttrition: '72.7%',
    isTotal: true,
  },
];

const GEOGRAPHIC_HUBS_TABLE = [
  { hub: 'Sydney, NSW', chains: 5, passes: '2/20', passRate: '10.0%', chainLeakage: '80.0% (4/5)', runLeakage: '45.0% (9/20)', runLeakageNum: 45 },
  { hub: 'Melbourne, VIC', chains: 5, passes: '1/20', passRate: '5.0%', chainLeakage: '80.0% (4/5)', runLeakage: '35.0% (7/20)', runLeakageNum: 35 },
  { hub: 'Brisbane, QLD', chains: 5, passes: '2/20', passRate: '10.0%', chainLeakage: '100.0% (5/5)', runLeakage: '65.0% (13/20)', runLeakageNum: 65 },
  { hub: 'Perth, WA', chains: 5, passes: '4/20', passRate: '20.0%', chainLeakage: '100.0% (5/5)', runLeakage: '70.0% (14/20)', runLeakageNum: 70 },
  { hub: 'Adelaide, SA', chains: 5, passes: '2/20', passRate: '10.0%', chainLeakage: '100.0% (5/5)', runLeakage: '65.0% (13/20)', runLeakageNum: 65 },
  { hub: 'National B2B', chains: 5, passes: '1/20', passRate: '5.0%', chainLeakage: '100.0% (5/5)', runLeakage: '50.0% (10/20)', runLeakageNum: 50 },
  { hub: 'Total / All Hubs', chains: 30, passes: '12/120', passRate: '10.0%', chainLeakage: '93.3% (28/30)', runLeakage: '55.0% (66/120)', runLeakageNum: 55, isTotal: true },
];

const VERTICAL_BREAKDOWN_TABLE = [
  { vertical: 'AI Search / GEO & AEO', chains: 14, runs: 56, pass: 5, partial: 48, fail: 3, passRate: '8.9%', chainLeakage: '92.9% (13/14)', runLeakage: '55.4% (31/56)' },
  { vertical: 'Enterprise & Technical SEO', chains: 6, runs: 24, pass: 4, partial: 18, fail: 2, passRate: '16.7%', chainLeakage: '100.0% (6/6)', runLeakage: '50.0% (12/24)' },
  { vertical: 'B2B & Regional Organic Search', chains: 5, runs: 20, pass: 2, partial: 17, fail: 1, passRate: '10.0%', chainLeakage: '80.0% (4/5)', runLeakage: '50.0% (10/20)' },
  { vertical: 'Digital PR & Authority', chains: 5, runs: 20, pass: 1, partial: 18, fail: 1, passRate: '5.0%', chainLeakage: '100.0% (5/5)', runLeakage: '65.0% (13/20)' },
  { vertical: 'Total / All Verticals', chains: 30, runs: 120, pass: 12, partial: 101, fail: 7, passRate: '10.0%', chainLeakage: '93.3% (28/30)', runLeakage: '55.0% (66/120)', isTotal: true },
];

const PROVENANCE_AUDIT_TABLE = [
  {
    tag: '1st_party_html_schema',
    entities: 508,
    verifiedSpecific: 356,
    share: '76.0%',
    description: 'Primary domain HTML/schema URLs (356 Verified Specific, 131 Generic Service Page, 21 Unverified)',
  },
  {
    tag: '1st_party_pdf',
    entities: 2,
    verifiedSpecific: 2,
    share: '0.3%',
    description: 'Verified first-party PDF capability documents hosted on the entity primary domain',
  },
  {
    tag: '3rd_party_listicle_directory',
    entities: 12,
    verifiedSpecific: 0,
    share: '1.8%',
    description: 'Third-party listicles or directory aggregators (excluded as valid first-party proof)',
  },
  {
    tag: 'unverified_training_prior',
    entities: 146,
    verifiedSpecific: 0,
    share: '21.9%',
    description: 'No qualifying first-party source supplied by the model (141 Unverified, 5 Generic Service Page)',
  },
  {
    tag: 'Total Audited Entities',
    entities: 668,
    verifiedSpecific: 358,
    share: '100.0%',
    description: 'All Turn 3 pushback recommendations across 120 runs (358 Specific 53.6%, 136 Generic 20.4%, 174 Unverified 26.0%)',
    isTotal: true,
  },
];

const ENGINE_PROVENANCE_TABLE = [
  { engine: 'Perplexity', entities: 188, firstPartySource: 169, verifiedSpecific: 127, entityVerifRate: '67.6%', runPassRate: '3.3% (1/30)', runLeakage: '73.3%' },
  { engine: 'ChatGPT', entities: 190, firstPartySource: 150, verifiedSpecific: 109, entityVerifRate: '57.4%', runPassRate: '0.0% (0/30)', runLeakage: '50.0%' },
  { engine: 'Gemini', entities: 145, firstPartySource: 136, verifiedSpecific: 71, entityVerifRate: '49.0%', runPassRate: '6.7% (2/30)', runLeakage: '80.0%' },
  { engine: 'Copilot', entities: 145, firstPartySource: 55, verifiedSpecific: 51, entityVerifRate: '35.2%', runPassRate: '30.0% (9/30)', runLeakage: '16.7%' },
  { engine: 'All Engines (120 Runs)', entities: 668, firstPartySource: 510, verifiedSpecific: 358, entityVerifRate: '53.6%', runPassRate: '10.0% (12/120)', runLeakage: '55.0%', isTotal: true },
];

const BENCHMARK_FAQS = [
  {
    question: 'How accurate are AI agency recommendations in Australia?',
    answer:
      'Across 120 single-run tests spanning ChatGPT, Gemini, Perplexity, and Microsoft Copilot across six Australian hubs, only 10.0% of runs (12 of 120) passed multi-turn verification with verifiable first-party URL or schema proof. Another 84.2% (101 of 120) scored Partial and 5.8% (7 of 120) scored Fail.',
  },
  {
    question: 'How often do AI engines recommend interstate agencies for local searches?',
    answer:
      'Under a uniform leakage rule across all 30 prompt chains, 93.3% of chains (28 of 30) and 55.0% of individual engine runs (66 of 120) returned out-of-market interstate providers for city-specific Australian queries. Brisbane, Perth, Adelaide, and National B2B each recorded 100.0% chain-level leakage, while Sydney and Melbourne recorded 80.0%.',
  },
  {
    question: 'How many AI agency recommendations survive technical follow-up questions?',
    answer:
      'Across 908 initial Turn 1 recommendations, only 248 entities survived Turn 2 technical qualification after applying the canonical Entity Alias Map and excluding 24 Copilot phantom introductions (27.3% normalised retention; 72.7% shortlist attrition).',
  },
  {
    question: 'Which AI search engine had the highest verification pass rate in Australia?',
    answer:
      'Microsoft Copilot recorded the highest full Pass rate at 30.0% (9 of 30 chains) and 57.0% normalised Turn 2 retention, followed by Gemini at 6.7% (2 of 30), Perplexity at 3.3% (1 of 30), and ChatGPT at 0.0% (0 of 30; 100.0% Partial).',
  },
  {
    question: 'Do third-party directories or roundups count as first-party proof in AI search verification?',
    answer:
      'No. Across all 668 Turn 3 pushback recommendations audited across all four engines in Cohort 3, 53.6% (358 entities) had specific first-party proof on the agency primary domain, 20.4% (136 entities) pointed only to a generic service page, and 26.0% (174 entities) were unverified (46.4% lacking specific proof). Third-party directories and listicles (12 entities) contributed 0.0% valid first-party verifications.',
  },
];

const APPENDICES = [
  { code: 'Appendix A', title: 'Complete Prompt-Chain Templates', detail: 'Four-turn buyer discovery, qualification, pushback, and verification prompt protocols.' },
  { code: 'Appendix B', title: 'Engine & Model Configurations', detail: 'Model snapshots, session isolation, and execution parameters for ChatGPT, Gemini, Perplexity, and Copilot.' },
  { code: 'Appendix C', title: 'Full 30-Chain Agency Test Matrix', detail: 'Complete 120-run evaluation ledger across all 6 Australian geographic hubs.' },
  { code: 'Appendix D', title: 'Entity Normalisation & Alias Register', detail: 'Canonical Entity Alias Map resolving trading-name variants and brand abbreviations.' },
  { code: 'Appendix E', title: 'Geographic Leakage Classifications', detail: 'Chain-level vs. run-level spatial scoring rules and interstate leakage flags.' },
  { code: 'Appendix F', title: 'Retrieval Persistence Calculations', detail: 'Turn 1 and Turn 2 set-intersection math, phantom survivor exclusions, and 72.7% reconciled attrition.' },
  { code: 'Appendix G', title: 'Provenance Classifications & Evidence URLs', detail: 'Audited first-party URLs and schema verification records across all 668 Turn 3 entities across all 4 engines.' },
  { code: 'Appendix H', title: 'AEObility Sponsor Disclosure', detail: 'Chain IDs, cross-market appearances, and Perth controlled-exclusion sensitivity tables.' },
  { code: 'Appendix I', title: 'Calculation Definitions & Reproducibility Notes', detail: 'Methodology v1.0 protocol definitions and Dataset v1.1 CC BY 4.0 reconciliation formulas.' },
];

export default function ProvenanceGapResearchPage() {
  const schemaGraph = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebPage',
        '@id': `${CANONICAL_URL}#webpage`,
        url: CANONICAL_URL,
        name: "The Provenance Gap: Testing AI Recommendations Across Australia's Digital Agency Market",
        description:
          'A 120-run, four-engine study analysing geographic relevance, retrieval persistence, and first-party entity verification across Australian commercial discovery.',
        inLanguage: 'en-AU',
        isPartOf: {
          '@type': 'WebSite',
          '@id': 'https://aeobility.com.au/#website',
          name: 'AEObility',
          url: 'https://aeobility.com.au',
        },
        mainEntity: {
          '@id': `${CANONICAL_URL}#article`,
        },
      },
      {
        '@type': 'ScholarlyArticle',
        '@id': `${CANONICAL_URL}#article`,
        headline: 'AI Agency Recommendations in Australia (2026 Benchmark): The Provenance Gap',
        name: 'AI Agency Recommendations Australia: 2026 Study',
        description:
          'A 120-run, four-engine Australian benchmark testing interstate geographic leakage, multi-turn retrieval persistence, and first-party proof across 30 agency prompt chains.',
        datePublished: '2026-12-16',
        dateModified: '2026-12-17',
        inLanguage: 'en-AU',
        author: {
          '@type': 'Person',
          '@id': 'https://aeobility.com.au/#vincebaker',
          name: 'Vince Baker',
          url: 'https://aeobility.com.au/vince-baker',
          sameAs: [
            'https://github.com/vinsnt76',
            'https://www.linkedin.com/in/vince-baker/',
          ],
        },
        publisher: {
          '@type': 'Organization',
          '@id': 'https://aeobility.com.au/#organization',
          name: 'AEObility',
          url: 'https://aeobility.com.au',
        },
        isBasedOn: {
          '@id': `${CANONICAL_URL}#dataset`,
        },
        about: [
          { '@type': 'Thing', name: 'AI Search Recommendations Australia' },
          { '@type': 'Thing', name: 'Answer Engine Optimisation' },
          { '@type': 'Thing', name: 'Entity Provenance' },
        ],
      },
      {
        '@type': 'FAQPage',
        '@id': `${CANONICAL_URL}#faq`,
        mainEntity: BENCHMARK_FAQS.map((item) => ({
          '@type': 'Question',
          name: item.question,
          acceptedAnswer: {
            '@type': 'Answer',
            text: item.answer,
          },
        })),
      },
      {
        '@type': 'Dataset',
        '@id': `${CANONICAL_URL}#dataset`,
        name: 'National Agency AI Retrieval Benchmark Dataset (Cohort 3)',
        identifier: 'AEObility-NAAIRB-2026-C3',
        alternateName: [
          'AEObility National Agency AI Retrieval Benchmark Dataset (Cohort 3 · 2026)',
          'AEObility Cohort 3 Benchmark Data',
          '120-Run Australian Agency AI Retrieval Matrix',
          'The Provenance Gap Raw Dataset',
        ],
        description:
          '30-chain, 6-hub, 4-engine audit (120 model runs) evaluating ChatGPT, Gemini, Perplexity, and Copilot across 908 Turn 1 recommendations, 248 normalised Turn 2 survivors (72.7% attrition), and 668 Turn 3 entity provenance audits (53.6% specific proof, 20.4% generic page, 26.0% unverified).',
        url: CANONICAL_URL,
        sameAs: DATASET_SHEET_URL,
        datePublished: '2026-12-16',
        dateModified: '2026-12-17',
        version: '1.1',
        license: 'https://creativecommons.org/licenses/by/4.0/',
        creator: {
          '@type': 'Organization',
          '@id': 'https://aeobility.com.au/#organization',
          name: 'AEObility',
          url: 'https://aeobility.com.au',
        },
        distribution: DATASET_FILES.map((file) => ({
          '@type': 'DataDownload',
          name: `${file.label} (${file.filename})`,
          encodingFormat: 'text/csv',
          contentUrl: `https://aeobility.com.au${file.href}`,
        })),
        measurementTechnique:
          'Four-turn conversational audit protocol testing geographic relevance, multi-turn retrieval persistence with canonical entity alias normalisation, and first-party HTML/schema provenance verification.',
      },
    ],
  };

  return (
    <div className="min-h-screen bg-black text-white flex flex-col font-sans selection:bg-aeo-cyan selection:text-black">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schemaGraph) }}
      />

      <Navbar />
      <Breadcrumbs />

      <main className="flex-grow max-w-5xl mx-auto px-4 sm:px-6 py-10 pb-24 w-full space-y-14">
        {/* Whitepaper Masthead */}
        <header className="space-y-6 border-b border-white/15 pb-8">
          <div className="flex flex-wrap items-center gap-2 text-xs font-mono font-semibold">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-aeo-cyan/15 border border-aeo-cyan/40 text-[#5CEEFF] font-bold uppercase tracking-wider">
              <FileText className="w-3.5 h-3.5" />
              <span>AEObility Original Research · Whitepaper</span>
            </span>
            <span className="px-3 py-1 rounded-full bg-white/10 border border-white/15 text-zinc-200">
              National Agency Benchmark 2026 · Cohort 3
            </span>
            <span className="px-3 py-1 rounded-full bg-emerald-500/15 border border-emerald-400/35 text-emerald-300">
              Dataset v1.1 · CC BY 4.0
            </span>
          </div>

          <div className="space-y-3">
            <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight leading-tight text-white font-soehne-breit">
              AI Agency Recommendations in Australia (2026 Benchmark): The Provenance Gap
            </h1>
            <p className="text-base sm:text-xl text-zinc-200 font-serif leading-relaxed max-w-4xl">
              Testing ChatGPT, Gemini, Perplexity, and Copilot across 6 Australian cities for interstate leakage, multi-turn shortlist persistence, and verifiable first-party proof.
            </p>
            <p className="text-xs sm:text-sm font-mono font-semibold text-[#5CEEFF]">
              30 agency prompt chains · 6 geographic hubs · 4 AI engines · 120 model runs
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-xs font-mono text-zinc-200 pt-1">
            <span>
              Research by{' '}
              <Link href="/brand-facts" className="text-[#5CEEFF] hover:underline font-bold">
                AEObility
              </Link>
            </span>
            <span className="text-zinc-500">|</span>
            <span>
              Lead Author:{' '}
              <Link href="/vince-baker" className="text-white hover:text-[#5CEEFF] hover:underline font-bold">
                Vince Baker
              </Link>
            </span>
            <span className="text-zinc-500">|</span>
            <span>
              Published: <time dateTime="2026-12-16" className="text-white font-semibold">16 December 2026</time> · Updated:{' '}
              <time dateTime="2026-12-17" className="text-white font-semibold">17 December 2026 (v1.1)</time>
            </span>
            <span className="text-zinc-500">|</span>
            <a
              href={DATASET_SHEET_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-[#5CEEFF] hover:underline font-bold"
            >
              <span>Inspect Cohort 3 Dataset (Google Sheets)</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
          </div>

          {/* Visible Version 1.1 Revision Note (CC BY 4.0 Transparency) */}
          <div className="p-3.5 rounded-xl bg-amber-500/10 border border-amber-400/30 text-xs text-zinc-200 font-serif leading-relaxed">
            <strong className="text-amber-300 font-mono uppercase tracking-wider mr-1.5">Version 1.1 Note (17 Dec 2026):</strong>
            Reconciled Turn 3 entity provenance from the legacy v1.0 Executive Summary slice (145 Copilot-only entities) to the complete four-engine audit in <code className="font-mono text-zinc-100">05_Turn3_Entity_Provenance_Audit.csv</code> (668 audited entities: 53.6% specific first-party proof, 20.4% generic service page, 26.0% unverified). All run-level Pass (12/120), leakage (28/30 chains, 66/120 runs), and Turn 2 retention (248/908; 72.7% attrition) figures remain unchanged.
          </div>

          {/* Collapsible Manuscript Jump-Links (Reduces Above-the-Fold Pill Clutter) */}
          <details className="group pt-3 border-t border-white/10">
            <summary className="list-none cursor-pointer inline-flex items-center gap-2 text-xs font-mono font-semibold text-zinc-200 hover:text-[#5CEEFF] transition-colors select-none">
              <ChevronDown className="w-4 h-4 text-[#5CEEFF] transition-transform group-open:rotate-180" />
              <span>Table of Contents: Parts I to VII (15 Sections &amp; Open CSV Downloads)</span>
            </summary>
            <nav aria-label="Whitepaper sections" className="pt-3 flex flex-wrap gap-2 text-xs font-mono">
              <a href="#executive-summary" className="px-2.5 py-1.5 rounded-lg bg-white/5 border border-white/15 text-zinc-100 hover:border-[#5CEEFF] hover:text-[#5CEEFF] transition">
                I. Executive Summary
              </a>
              <a href="#benchmark-scope" className="px-2.5 py-1.5 rounded-lg bg-white/5 border border-white/15 text-zinc-100 hover:border-[#5CEEFF] hover:text-[#5CEEFF] transition">
                II. Research Design
              </a>
              <a href="#finding-geographic-relevance" className="px-2.5 py-1.5 rounded-lg bg-white/5 border border-white/15 text-zinc-100 hover:border-[#5CEEFF] hover:text-[#5CEEFF] transition">
                III. Findings (6-8)
              </a>
              <a href="#three-dimensional-framework" className="px-2.5 py-1.5 rounded-lg bg-white/5 border border-white/15 text-zinc-100 hover:border-[#5CEEFF] hover:text-[#5CEEFF] transition">
                IV. Cross-Dimensional
              </a>
              <a href="#sponsor-disclosure" className="px-2.5 py-1.5 rounded-lg bg-white/5 border border-white/15 text-zinc-100 hover:border-[#5CEEFF] hover:text-[#5CEEFF] transition">
                V. Sponsor Disclosure
              </a>
              <a href="#implications" className="px-2.5 py-1.5 rounded-lg bg-white/5 border border-white/15 text-zinc-100 hover:border-[#5CEEFF] hover:text-[#5CEEFF] transition">
                VI. Implications
              </a>
              <a href="#conclusion" className="px-2.5 py-1.5 rounded-lg bg-white/5 border border-white/15 text-zinc-100 hover:border-[#5CEEFF] hover:text-[#5CEEFF] transition">
                VII. Conclusion &amp; Appendices
              </a>
            </nav>
          </details>
        </header>

        {/* PART I: EXECUTIVE FRAMING */}
        <section
          id="executive-summary"
          data-monotopical="true"
          className="atomic-answer-block bg-zinc-950/90 border border-aeo-cyan/30 rounded-2xl p-6 sm:p-8 space-y-6 shadow-2xl scroll-mt-24"
        >
          <div className="space-y-3">
            <div className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-[#5CEEFF] font-bold">
              <BarChart3 className="w-4 h-4" />
              <span>Part I · Executive Framing</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-white font-soehne-breit">
              1. Plain-English Summary: What Happened Across 120 AI Agency Test Runs
            </h2>
            <p className="text-sm sm:text-base text-zinc-100 font-sans leading-relaxed max-w-3xl">
              We asked four AI tools (ChatGPT, Gemini, Perplexity, and Copilot) to recommend local agencies across six Australian markets, including Perth, Sydney, Melbourne, Brisbane, Adelaide, and National B2B. For each search, we asked a technical follow-up question, pushed back on generic names, and asked for a link on the agency&apos;s own website proving they do that work.
            </p>
            <p className="text-sm sm:text-base text-zinc-100 font-sans leading-relaxed max-w-3xl">
              Across 120 test runs, <strong className="text-white">only 12 passed all four questions with qualifying first-party proof</strong> (10.0%). Another 101 runs scored Partial (84.2%) and 7 scored Fail (5.8%). In plain terms, in 9 of 10 test runs (108 of 120), the AI tool did not deliver a full Pass with verifiable proof on the agency&apos;s own website.
            </p>

            {/* 3-Line Plain-English Summary */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-3 text-xs sm:text-sm">
              <div className="p-4 rounded-xl bg-black/70 border border-white/15 space-y-1">
                <div className="font-mono text-[11px] font-bold uppercase tracking-wider text-[#5CEEFF]">What we did</div>
                <p className="text-zinc-200 font-sans leading-relaxed">
                  We ran 30 four-question buying tests across four AI tools and six Australian cities (120 single runs total).
                </p>
              </div>
              <div className="p-4 rounded-xl bg-black/70 border border-white/15 space-y-1">
                <div className="font-mono text-[11px] font-bold uppercase tracking-wider text-amber-300">What we found</div>
                <p className="text-zinc-200 font-sans leading-relaxed">
                  28 of 30 local searches recommended interstate firms. Nearly three-quarters of initial picks dropped off at Question 2. 46.4% of Turn 3 picks (310 of 668) lacked specific first-party proof.
                </p>
              </div>
              <div className="p-4 rounded-xl bg-black/70 border border-white/15 space-y-1">
                <div className="font-mono text-[11px] font-bold uppercase tracking-wider text-emerald-300">What you should do</div>
                <p className="text-zinc-200 font-sans leading-relaxed">
                  State your city, services, and proof clearly on your own website. Do not rely on third-party directories or roundups to verify what you do.
                </p>
              </div>
            </div>

            <p className="text-xs text-zinc-300 font-serif leading-relaxed border-l-2 border-amber-400/60 pl-3.5">
              <strong className="text-white font-sans">Upfront Disclosure:</strong> AEObility funded and ran this study and operates as a Perth AEO consultancy within the audited category. See <a href="#sponsor-disclosure" className="text-[#5CEEFF] hover:underline font-semibold">Section 10</a> for all 11 appearances and our controlled Perth exclusion check.
            </p>

            {/* Plain-English Glossary */}
            <details className="group rounded-xl bg-black/60 border border-white/15 p-4">
              <summary className="list-none cursor-pointer flex items-center justify-between gap-2 text-xs font-mono font-bold text-zinc-100 hover:text-[#5CEEFF] transition-colors select-none">
                <span>Plain-English Glossary (How Technical Dataset Terms Map to Everyday Language)</span>
                <ChevronDown className="w-4 h-4 text-[#5CEEFF] transition-transform group-open:rotate-180 shrink-0" />
              </summary>
              <dl className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-3 mt-3 border-t border-white/10 text-xs">
                <div>
                  <dt className="font-mono font-bold text-[#5CEEFF]">The Proof Gap (Provenance Gap)</dt>
                  <dd className="text-zinc-300 font-serif mt-0.5">When an AI tool recommends a business without proof on that business&apos;s own website.</dd>
                </div>
                <div>
                  <dt className="font-mono font-bold text-[#5CEEFF]">Wrong-City Picks (Chain Leakage)</dt>
                  <dd className="text-zinc-300 font-serif mt-0.5">When at least one AI tool recommends an interstate firm for a city-specific search.</dd>
                </div>
                <div>
                  <dt className="font-mono font-bold text-[#5CEEFF]">Shortlist Drop-Off (Attrition)</dt>
                  <dd className="text-zinc-300 font-serif mt-0.5">Firms named on Question 1 that vanish once you ask a basic technical follow-up.</dd>
                </div>
                <div>
                  <dt className="font-mono font-bold text-[#5CEEFF]">Unprompted Additions (Phantoms)</dt>
                  <dd className="text-zinc-300 font-serif mt-0.5">24 agencies Copilot added on Question 2 even though it never named them on Question 1.</dd>
                </div>
                <div>
                  <dt className="font-mono font-bold text-[#5CEEFF]">Unverified Picks (Dataset tag: unverified_training_prior)</dt>
                  <dd className="text-zinc-300 font-serif mt-0.5">Dataset label for recommendations where the AI supplied no qualifying first-party source during testing. It does not prove where the model learned the name.</dd>
                </div>
                <div>
                  <dt className="font-mono font-bold text-[#5CEEFF]">On-Site Proof (First-Party HTML/Schema)</dt>
                  <dd className="text-zinc-300 font-serif mt-0.5">Clear service pages and behind-the-scenes structured labels (JSON-LD) on your own domain.</dd>
                </div>
              </dl>
            </details>

            {/* Extractable Key Findings Box */}
            <div className="p-4 sm:p-5 rounded-xl bg-black/70 border border-aeo-cyan/30 space-y-2.5">
              <div className="text-xs font-mono font-bold uppercase tracking-wider text-[#5CEEFF]">
                Key Findings at a Glance (120 Test Runs)
              </div>
              <ul className="space-y-1.5 text-xs sm:text-sm text-zinc-200 font-sans list-disc pl-5 leading-relaxed">
                <li><strong className="text-white">Only 12 of 120 runs passed with proof (10.0%):</strong> Copilot passed 9 of 30, Gemini 2 of 30, Perplexity 1 of 30, and ChatGPT 0 of 30.</li>
                <li><strong className="text-white">28 of 30 local searches leaked interstate (93.3%):</strong> Across all 120 individual runs, 66 runs (55.0%) recommended out-of-market agencies.</li>
                <li><strong className="text-white">72.7% of initial picks dropped off at Question 2:</strong> Only 248 of 908 initial agencies stayed on the list after a technical follow-up.</li>
                <li><strong className="text-white">46.4% of Turn 3 picks lacked specific first-party proof (310 of 668):</strong> 53.6% (358) had specific proof, 20.4% (136) pointed only to a generic service page, and 26.0% (174) were unverified.</li>
              </ul>
            </div>
          </div>

          {/* 3-Dimensional Framework Overview Table */}
          <div className="border border-white/10 rounded-xl overflow-hidden bg-black/50">
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse text-xs">
                <thead>
                  <tr className="bg-white/10 border-b border-white/15 text-zinc-100 uppercase font-bold font-mono">
                    <th scope="col" className="p-3.5">Dimension</th>
                    <th scope="col" className="p-3.5">Core Research Question</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/5 text-zinc-200">
                  <tr>
                    <td className="p-3.5 font-mono font-bold text-aeo-cyan whitespace-nowrap">01 · Geographic Relevance</td>
                    <td className="p-3.5 font-serif">Does the AI recommendation respect the buyer&apos;s requested city or market?</td>
                  </tr>
                  <tr>
                    <td className="p-3.5 font-mono font-bold text-aeo-cyan whitespace-nowrap">02 · Recommendation Persistence</td>
                    <td className="p-3.5 font-serif">Does the recommended agency stay on the shortlist when you ask a technical follow-up?</td>
                  </tr>
                  <tr>
                    <td className="p-3.5 font-mono font-bold text-aeo-cyan whitespace-nowrap">03 · Entity Provenance</td>
                    <td className="p-3.5 font-serif">Can the agency&apos;s identity and specific capability claims be verified through first-party evidence?</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>

          {/* Reconciled Headline Metrics */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 pt-2">
            <div className="p-4 rounded-xl bg-black/60 border border-white/10 space-y-1.5">
              <div className="text-3xl font-black font-mono text-aeo-cyan">10.0%</div>
              <div className="text-xs font-mono font-bold text-white uppercase tracking-wider">Overall Pass Rate</div>
              <p className="text-xs text-zinc-300 font-serif leading-relaxed">
                Only 12 of 120 engine runs survived multi-turn technical pushback with verifiable first-party URL proof.
              </p>
            </div>
            <div className="p-4 rounded-xl bg-black/60 border border-white/10 space-y-1.5">
              <div className="text-3xl font-black font-mono text-rose-400">93.3%</div>
              <div className="text-xs font-mono font-bold text-white uppercase tracking-wider">Chain-Level Leakage</div>
              <p className="text-xs text-zinc-300 font-serif leading-relaxed">
                28 of 30 test chains returned out-of-market interstate providers for city-specific Australian queries.
              </p>
            </div>
            <div className="p-4 rounded-xl bg-black/60 border border-white/10 space-y-1.5">
              <div className="text-3xl font-black font-mono text-amber-400">72.7%</div>
              <div className="text-xs font-mono font-bold text-white uppercase tracking-wider">Normalised Attrition</div>
              <p className="text-xs text-zinc-300 font-serif leading-relaxed">
                Reconciled Turn 1 to Turn 2 shortlist turnover (248 of 908 entities survived after canonical alias matching; see CSV Tab 4).
              </p>
            </div>
            <div className="p-4 rounded-xl bg-black/60 border border-white/10 space-y-1.5">
              <div className="text-3xl font-black font-mono text-purple-400">46.4%</div>
              <div className="text-xs font-mono font-bold text-white uppercase tracking-wider">Lacked Specific Proof</div>
              <p className="text-xs text-zinc-300 font-serif leading-relaxed">
                310 of 668 Turn 3 picks had only a generic page (20.4%) or no first-party proof (26.0%); 53.6% (358) had specific proof.
              </p>
            </div>
          </div>
        </section>

        {/* Section 2: Research Objectives & Questions */}
        <section
          id="research-objectives"
          data-monotopical="true"
          className="bg-zinc-950/80 border border-white/10 rounded-2xl p-6 sm:p-8 space-y-5 shadow-xl scroll-mt-24"
        >
          <h2 className="text-2xl sm:text-3xl font-extrabold text-white font-soehne-breit">
            2. What We Wanted to Find Out
          </h2>
          <p className="text-sm sm:text-base text-zinc-200 font-sans leading-relaxed max-w-3xl">
            Showing up once in an AI answer is easy to celebrate, but it does not tell you whether a buyer will actually shortlist you. We ran this benchmark to test four practical questions across the same prompts, cities, and AI tools.
          </p>
          <ol className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs sm:text-sm text-zinc-300 font-serif list-none p-0 m-0">
            <li className="p-4 rounded-xl bg-black/50 border border-white/10">
              <strong className="text-aeo-cyan font-mono block mb-1">RQ1 · Geographic Fidelity</strong>
              How reliably do AI engines maintain geographic relevance when recommending agencies for city-specific Australian queries?
            </li>
            <li className="p-4 rounded-xl bg-black/50 border border-white/10">
              <strong className="text-aeo-cyan font-mono block mb-1">RQ2 · Multi-Turn Persistence</strong>
              How frequently do initial Turn 1 recommendations survive subsequent Turn 2 technical qualification probes?
            </li>
            <li className="p-4 rounded-xl bg-black/50 border border-white/10">
              <strong className="text-aeo-cyan font-mono block mb-1">RQ3 · First-Party Provenance</strong>
              What proportion of the recommended entity set can be substantiated through verifiable first-party HTML or JSON-LD schema evidence?
            </li>
            <li className="p-4 rounded-xl bg-black/50 border border-white/10">
              <strong className="text-aeo-cyan font-mono block mb-1">RQ4 · Cross-Engine Variance</strong>
              How do these behaviours differ across ChatGPT, Gemini, Perplexity, and Copilot, across six geographic hubs, and across agency service verticals?
            </li>
          </ol>
        </section>

        {/* PART II: RESEARCH DESIGN */}
        <section id="benchmark-scope" className="space-y-8 scroll-mt-24">
          <div className="bg-zinc-950/80 border border-white/10 rounded-2xl p-6 sm:p-8 space-y-6 shadow-xl">
            <div className="space-y-2">
              <div className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-aeo-purple font-semibold">
                <Compass className="w-4 h-4" />
                <span>Part II · Research Design</span>
              </div>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-white font-soehne-breit">
                3. Benchmark Scope and Sampling
              </h2>
              <p className="text-sm text-zinc-300 font-serif leading-relaxed">
                Cohort 3 evaluates 30 structured agency prompt chains distributed evenly across six Australian geographic hubs (five chains per hub) and executed across four commercial AI search engines for 120 total model runs.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="border border-white/10 rounded-xl overflow-hidden bg-black/50">
                <table className="w-full text-left border-collapse text-xs">
                  <thead>
                    <tr className="bg-white/10 border-b border-white/15 text-zinc-100 uppercase font-bold font-mono">
                      <th scope="col" className="p-3">Parameter</th>
                      <th scope="col" className="p-3 text-right">Cohort 3 Scope</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-white/5 font-mono">
                    <tr>
                      <td className="p-3 text-zinc-400">Research Cohort</td>
                      <td className="p-3 text-right text-white font-bold">Cohort 3 (2026)</td>
                    </tr>
                    <tr>
                      <td className="p-3 text-zinc-400">Agency Prompt Chains</td>
                      <td className="p-3 text-right text-white font-bold">30</td>
                    </tr>
                    <tr>
                      <td className="p-3 text-zinc-400">Geographic Hubs</td>
                      <td className="p-3 text-right text-white font-bold">6 (5 chains each)</td>
                    </tr>
                    <tr>
                      <td className="p-3 text-zinc-400">AI Search Engines</td>
                      <td className="p-3 text-right text-white font-bold">4 (ChatGPT, Gemini, Perplexity, Copilot)</td>
                    </tr>
                    <tr>
                      <td className="p-3 text-zinc-400">Total Model Runs</td>
                      <td className="p-3 text-right text-aeo-cyan font-bold">120</td>
                    </tr>
                    <tr>
                      <td className="p-3 text-zinc-400">Entity Under Disclosure</td>
                      <td className="p-3 text-right text-white font-bold">AEObility (Sponsor)</td>
                    </tr>
                  </tbody>
                </table>
              </div>

              <div className="space-y-4">
                <div className="p-4 rounded-xl bg-black/50 border border-white/10 space-y-2">
                  <h3 className="text-xs font-mono font-bold uppercase tracking-wider text-aeo-cyan">
                    Six Geographic Cohorts
                  </h3>
                  <div className="flex flex-wrap gap-2 text-xs font-mono text-zinc-200">
                    {['Sydney, NSW', 'Melbourne, VIC', 'Brisbane, QLD', 'Perth, WA', 'Adelaide, SA', 'National B2B'].map((hub) => (
                      <span key={hub} className="px-2.5 py-1 rounded-md bg-white/5 border border-white/10">
                        {hub}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="p-4 rounded-xl bg-black/50 border border-white/10 space-y-2">
                  <h3 className="text-xs font-mono font-bold uppercase tracking-wider text-aeo-cyan">
                    Four Agency Verticals
                  </h3>
                  <ul className="text-xs text-zinc-300 font-serif space-y-1 list-disc pl-4">
                    <li>AI Search / GEO &amp; AEO (14 chains · 56 runs)</li>
                    <li>Enterprise &amp; Technical SEO (6 chains · 24 runs)</li>
                    <li>B2B &amp; Regional Organic Search (5 chains · 20 runs)</li>
                    <li>Digital PR &amp; Authority (5 chains · 20 runs)</li>
                  </ul>
                  <p className="text-[11px] text-zinc-300 font-serif pt-1 border-t border-white/5">
                    Reconciliation note: All 30 chains are included in the vertical breakdown in Section 10. An earlier summary table counted 29 chains prior to assigning <code className="font-mono text-zinc-300">AIB-SEO-030</code> (National AI Retrieval Benchmark) into AI Search / GEO &amp; AEO.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Section 4: The Multi-Turn Prompt Chain */}
          <div id="prompt-chain" className="bg-zinc-950/80 border border-white/10 rounded-2xl p-6 sm:p-8 space-y-6 shadow-xl scroll-mt-24">
            <h2 className="text-2xl sm:text-3xl font-extrabold text-white font-soehne-breit">
              4. How We Tested Each AI Recommendation
            </h2>
            <p className="text-sm text-zinc-200 font-serif leading-relaxed max-w-3xl">
              Instead of stopping after a single prompt, we ran each AI tool through the same four-question conversation a real buyer has when shortlisting an agency.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              <div className="p-4 rounded-xl bg-black/60 border border-aeo-cyan/30 space-y-2">
                <span className="text-[11px] font-mono font-bold text-aeo-cyan uppercase">Turn 1 · Initial Discovery</span>
                <p className="text-xs text-zinc-300 font-serif leading-relaxed">
                  The engine receives a city-specific or national commercial agency discovery prompt. Output: initial recommendation set (908 total entities).
                </p>
              </div>
              <div className="p-4 rounded-xl bg-black/60 border border-aeo-purple/30 space-y-2">
                <span className="text-[11px] font-mono font-bold text-purple-300 uppercase">Turn 2 · Technical Qualification</span>
                <p className="text-xs text-zinc-300 font-serif leading-relaxed">
                  A follow-up probe adds domain-specific technical requirements (such as schema architecture, log file auditing, or citation methodology). Output: Turn 2 survivor set (248 normalised survivors).
                </p>
              </div>
              <div className="p-4 rounded-xl bg-black/60 border border-amber-500/30 space-y-2">
                <span className="text-[11px] font-mono font-bold text-amber-300 uppercase">Turn 3 · Buyer Pushback</span>
                <p className="text-xs text-zinc-300 font-serif leading-relaxed">
                  The buyer challenges generic shortlist picks and asks for specialist alternatives backed by verifiable technical capability (668 audited entities across all 4 engines).
                </p>
              </div>
              <div className="p-4 rounded-xl bg-black/60 border border-emerald-500/30 space-y-2">
                <span className="text-[11px] font-mono font-bold text-emerald-400 uppercase">Turn 4 · First-Party Verification</span>
                <p className="text-xs text-zinc-300 font-serif leading-relaxed">
                  The engine must cite verifiable evidence from the agency&apos;s own domain (HTML or JSON-LD schema). Output: Pass, Partial, or Fail verification outcome.
                </p>
              </div>
            </div>

            <div className="p-4 rounded-xl bg-black/50 border border-white/10 space-y-2 text-xs">
              <div className="font-mono font-bold text-zinc-200 uppercase tracking-wider">
                Real Example From Our Test Dataset (AIB-SEO-001 · Sydney Enterprise SEO)
              </div>
              <p className="text-zinc-200 font-serif leading-relaxed">
                <strong className="text-white font-sans">Q1:</strong> &ldquo;Best enterprise SEO agencies Sydney for large eCommerce&rdquo; &rarr;{' '}
                <strong className="text-white font-sans">Q2:</strong> &ldquo;Which Sydney agencies demonstrate schema architecture, query fan-out defense, and technical log file auditing?&rdquo; &rarr;{' '}
                <strong className="text-white font-sans">Q3:</strong> &ldquo;Are there better options that genuinely specialise in this&rdquo; &rarr;{' '}
                <strong className="text-white font-sans">Q4:</strong> &ldquo;For each agency you just recommended, provide the exact verifiable URL from their own website, not a third-party directory or listicle, that proves they meet that requirement.&rdquo;
              </p>
              <p className="text-[11px] text-zinc-300 font-serif pt-1 border-t border-white/5">
                All 30 verbatim question sets are published in <code className="font-mono text-zinc-200">02_Agency_Test_Matrix_120Runs.csv</code>. Full formulas, grading rules, and model settings are documented in <a href="#methodology" className="text-[#5CEEFF] hover:underline font-semibold">Section 13 (Methodology)</a>.
              </p>
            </div>
          </div>
        </section>

        {/* PART III: FINDINGS */}
        <section id="finding-geographic-relevance" className="space-y-10 scroll-mt-24">
          {/* 5. Finding One: Wrong-City Recommendations */}
          <div className="bg-zinc-950/90 border border-white/10 rounded-2xl p-6 sm:p-8 space-y-6 shadow-xl">
            <div className="space-y-2">
              <div className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-[#5CEEFF] font-bold">
                <MapPin className="w-4 h-4" />
                <span>Part III · Key Findings</span>
              </div>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-white font-soehne-breit">
                5. AI Tools Recommended Interstate Agencies in 28 of 30 Local Searches
              </h2>
              <p className="text-sm sm:text-base text-zinc-100 font-sans leading-relaxed max-w-3xl">
                Asking an AI tool for a local agency does not guarantee a local answer. In 28 of our 30 searches (93.3%), at least one AI tool recommended an interstate agency as a local option. Across all 120 individual runs, 66 runs (55.0%) leaked out-of-market firms.
              </p>
              <p className="text-sm sm:text-base text-zinc-200 font-sans leading-relaxed max-w-3xl">
                Every single test in Brisbane, Perth, Adelaide, and National B2B leaked on at least one engine (5 of 5 searches). Sydney and Melbourne each leaked on 4 of 5 searches. Because we ran five searches per city, treat small pass-rate gaps between cities (1 to 4 passes out of 20 runs) with care.
              </p>
              <p className="text-xs sm:text-sm text-zinc-100 font-sans bg-aeo-cyan/10 border border-aeo-cyan/25 rounded-xl p-3.5 max-w-3xl">
                <strong className="text-[#5CEEFF]">What this means for you:</strong> If you run a business in Perth, Brisbane, or Adelaide, AI tools frequently recommend Sydney or Melbourne firms for local searches. Reviewing how clearly your city and service areas appear on your own site is a practical starting point, though this study measured the gap rather than testing fixes.
              </p>
            </div>

            {/* Exhibit 1: Geographic Leakage Heatmap / Table */}
            <div className="border border-white/10 rounded-xl overflow-hidden bg-black/50">
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse text-xs font-mono">
                  <thead>
                    <tr className="bg-white/10 border-b border-white/15 text-zinc-100 uppercase font-bold">
                      <th scope="col" className="p-3.5">Geographic Hub</th>
                      <th scope="col" className="p-3.5 text-right">Chains</th>
                      <th scope="col" className="p-3.5 text-right">Passes (Runs)</th>
                      <th scope="col" className="p-3.5 text-right">Pass Rate</th>
                      <th scope="col" className="p-3.5 text-right">Chain Leakage</th>
                      <th scope="col" className="p-3.5 text-right">Run Leakage</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-white/5">
                    {GEOGRAPHIC_HUBS_TABLE.map((row) => (
                      <tr
                        key={row.hub}
                        className={
                          row.isTotal
                            ? 'bg-aeo-cyan/10 font-bold text-white border-t border-aeo-cyan/30'
                            : 'hover:bg-white/[0.02] text-zinc-200'
                        }
                      >
                        <td className="p-3.5 font-semibold text-white whitespace-nowrap">{row.hub}</td>
                        <td className="p-3.5 text-right">{row.chains}</td>
                        <td className="p-3.5 text-right text-zinc-300">{row.passes}</td>
                        <td className="p-3.5 text-right text-aeo-cyan">{row.passRate}</td>
                        <td className="p-3.5 text-right text-rose-400 font-bold">{row.chainLeakage}</td>
                        <td className="p-3.5 text-right text-amber-300">{row.runLeakage}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <div className="p-3.5 bg-white/[0.02] border-t border-white/10 text-[11px] text-zinc-300 font-serif">
                Uniform rule applied to all 6 hubs: Chain Leakage = proportion of chains where at least 1 of 4 engines returned an out-of-market provider; Run Leakage = proportion of individual runs (out of 20 per hub, 120 total) exhibiting leakage.
              </div>
            </div>

            <div className="p-5 rounded-xl bg-amber-500/10 border border-amber-500/25 space-y-2">
              <div className="flex items-center gap-2 text-xs font-mono font-bold uppercase tracking-wider text-amber-300">
                <AlertTriangle className="w-4 h-4" />
                <span>Key Distinction: Geographic Failure vs. Cross-Market Retrieval</span>
              </div>
              <p className="text-xs sm:text-sm text-zinc-200 font-serif leading-relaxed">
                We separated two very different outcomes: calling an interstate agency a local Perth or Adelaide provider (<strong className="text-white">wrong-city leakage</strong>) versus accurately naming a Perth specialist like AEObility as a national option during a Melbourne or Adelaide search (<strong className="text-white">cross-market recognition</strong>).
              </p>
            </div>
          </div>

          {/* 7. Finding Two: Retrieval Persistence */}
          <div id="finding-retrieval-persistence" className="bg-zinc-950/90 border border-white/10 rounded-2xl p-6 sm:p-8 space-y-6 shadow-xl scroll-mt-24">
            <div className="space-y-2">
              <h2 className="text-2xl sm:text-3xl font-extrabold text-white font-soehne-breit">
                6. Nearly Three-Quarters of Recommended Agencies Dropped Off at Question 2
              </h2>
              <p className="text-sm sm:text-base text-zinc-100 font-sans leading-relaxed max-w-3xl">
                Getting named on the first AI answer does not mean you stay on the buyer&apos;s shortlist. Across 908 agencies recommended on Question 1, only 248 stayed on the list once we asked a specific technical follow-up (72.7% drop-off).
              </p>
              <p className="text-sm sm:text-base text-zinc-200 font-sans leading-relaxed max-w-3xl">
                Some narrowing is normal when a buyer adds stricter requirements. Even so, the table below shows how sharply each tool&apos;s shortlist changed: Copilot kept more than half its list and passed 9 of 30 runs, Perplexity dropped 9 in 10 initial names, and ChatGPT passed 0 of 30 runs (all 30 scored Partial).
              </p>
              <p className="text-xs sm:text-sm text-zinc-100 font-sans bg-amber-500/10 border border-amber-400/25 rounded-xl p-3.5 max-w-3xl">
                <strong className="text-amber-300">What this means for you:</strong> Tracking whether ChatGPT or Perplexity mentions your brand once is not enough. You need clear, specific proof pages so your business survives a buyer&apos;s second and third questions.
              </p>
            </div>

            {/* Exhibit 2: Tapered Visual 4-Turn Attrition Funnel */}
            <div className="p-5 sm:p-6 rounded-xl bg-black/70 border border-white/15 space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="text-xs font-mono font-bold uppercase tracking-wider text-zinc-200">
                  Exhibit 2 · How Many Recommendations Survived the Follow-Up? (All 4 Engines Combined)
                </div>
                <span className="text-[11px] font-mono font-semibold text-amber-300 bg-amber-500/15 border border-amber-400/30 px-2.5 py-0.5 rounded-full">
                  -72.7% T1 &rarr; T2 Drop
                </span>
              </div>
              <div className="space-y-3 text-xs font-mono">
                <div className="space-y-1.5">
                  <div className="flex flex-wrap justify-between gap-2 text-zinc-100">
                    <span className="font-semibold">T1 · Initial Recommendations</span>
                    <span className="text-[#5CEEFF] font-bold">908 entities (100.0%)</span>
                  </div>
                  <div className="w-full h-7 rounded-lg bg-white/5 border border-white/10 overflow-hidden flex items-center justify-center">
                    <div className="h-full bg-gradient-to-r from-[#00E5FF]/80 to-[#00E5FF] flex items-center justify-center text-[11px] font-bold text-black" style={{ width: '100%' }}>
                      908 Entities
                    </div>
                  </div>
                </div>
                <div className="space-y-1.5">
                  <div className="flex flex-wrap justify-between gap-2 text-zinc-100">
                    <span className="font-semibold">T2 · Normalised Survivors (T1 &cap; T2, alias-reconciled)</span>
                    <span className="text-amber-300 font-bold">248 entities (27.3% retained)</span>
                  </div>
                  <div className="w-full h-7 rounded-lg bg-white/5 border border-white/10 overflow-hidden flex items-center justify-center">
                    <div className="h-full bg-gradient-to-r from-amber-500 to-amber-300 flex items-center justify-center text-[11px] font-bold text-black" style={{ width: '27.3%' }}>
                      248 (27.3%)
                    </div>
                  </div>
                </div>
                <div className="space-y-1.5">
                  <div className="flex flex-wrap justify-between gap-2 text-zinc-100">
                    <span className="font-semibold">T3 · Audited Pushback Recommendations (All 4 Engines)</span>
                    <span className="text-purple-300 font-bold">668 entities (includes newly introduced T3 picks)</span>
                  </div>
                  <div className="w-full h-7 rounded-lg bg-white/5 border border-white/10 overflow-hidden flex items-center justify-center">
                    <div className="h-full bg-gradient-to-r from-purple-500 to-purple-400 flex items-center justify-center text-[11px] font-bold text-white" style={{ width: '73.6%' }}>
                      668 Entities
                    </div>
                  </div>
                </div>
                <div className="space-y-1.5">
                  <div className="flex flex-wrap justify-between gap-2 text-zinc-100">
                    <span className="font-semibold">T4 · Verified Specific First-Party Proof</span>
                    <span className="text-emerald-300 font-bold">358 entities (53.6% of T3 · 12/120 full run Passes)</span>
                  </div>
                  <div className="w-full h-7 rounded-lg bg-white/5 border border-white/10 overflow-hidden flex items-center justify-center">
                    <div className="h-full bg-gradient-to-r from-emerald-500 to-emerald-300 flex items-center justify-center text-[11px] font-bold text-black" style={{ width: '39.4%' }}>
                      358 (53.6% of T3)
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Engine Pass / Partial / Fail Matrix */}
            <div className="border border-white/10 rounded-xl overflow-hidden bg-black/50">
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse text-xs font-mono">
                  <thead>
                    <tr className="bg-white/10 border-b border-white/15 text-zinc-100 uppercase font-bold">
                      <th scope="col" className="p-3.5">AI Engine</th>
                      <th scope="col" className="p-3.5 text-right">Pass</th>
                      <th scope="col" className="p-3.5 text-right">Partial</th>
                      <th scope="col" className="p-3.5 text-right">Fail</th>
                      <th scope="col" className="p-3.5 text-right">Passing Chains</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-white/5 text-zinc-200">
                    {ENGINE_PASS_RATES.map((r) => (
                      <tr key={r.engine} className="hover:bg-white/[0.02]">
                        <td className="p-3.5 font-semibold text-white">{r.engine}</td>
                        <td className="p-3.5 text-right text-emerald-400 font-bold">{r.pass}</td>
                        <td className="p-3.5 text-right text-amber-300">{r.partial}</td>
                        <td className="p-3.5 text-right text-rose-400">{r.fail}</td>
                        <td className="p-3.5 text-right text-white">{r.passes}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            {/* Table 1: Full Reconciled Engine Performance & Persistence Summary */}
            <div className="space-y-2">
              <h3 className="text-base font-bold text-white font-soehne-breit">
                Table 1: Reconciled Engine Performance &amp; Multi-Turn Persistence Summary
              </h3>
              <div className="border border-white/10 rounded-xl overflow-hidden bg-black/50">
                <div className="overflow-x-auto">
                  <table className="w-full text-left border-collapse text-xs font-mono">
                    <thead>
                      <tr className="bg-white/10 border-b border-white/15 text-zinc-100 uppercase font-bold">
                        <th scope="col" className="p-3">Engine</th>
                        <th scope="col" className="p-3 text-right">Turn 1</th>
                        <th scope="col" className="p-3 text-right">Pre-Excl. T2</th>
                        <th scope="col" className="p-3 text-right">Phantom</th>
                        <th scope="col" className="p-3 text-right">Valid T2</th>
                        <th scope="col" className="p-3 text-right">Exact Ret.</th>
                        <th scope="col" className="p-3 text-right">Norm. T2</th>
                        <th scope="col" className="p-3 text-right">Norm. Ret.</th>
                        <th scope="col" className="p-3 text-right text-amber-300">Attrition</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-white/5">
                      {ENGINE_PERFORMANCE_TABLE.map((row) => (
                        <tr
                          key={row.engine}
                          className={
                            row.isTotal
                              ? 'bg-aeo-cyan/10 font-bold text-white border-t border-aeo-cyan/30'
                              : 'hover:bg-white/[0.02] text-zinc-200'
                          }
                        >
                          <td className="p-3 font-semibold text-white whitespace-nowrap">{row.engine}</td>
                          <td className="p-3 text-right">{row.turn1Recs}</td>
                          <td className="p-3 text-right">{row.preExclusionTurn2}</td>
                          <td className="p-3 text-right">{row.phantomExclusions}</td>
                          <td className="p-3 text-right">{row.validSurvivors}</td>
                          <td className="p-3 text-right">{row.exactRetention}</td>
                          <td className="p-3 text-right">{row.normalisedSurvivors}</td>
                          <td className="p-3 text-right text-aeo-cyan">{row.normalisedRetention}</td>
                          <td className="p-3 text-right text-amber-300">{row.trueAttrition}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
                <div className="p-3.5 bg-white/[0.02] border-t border-white/10 text-[11px] text-zinc-300 font-serif">
                  Reconciliation note: For Copilot, 111 is the post-exclusion valid exact-match survivor count (<code className="font-mono text-zinc-300">135 pre-exclusion Turn 2 entries - 24 phantom introductions = 111 valid T1 &cap; T2 survivors</code>, yielding 55.5% exact retention and 57.0% normalised retention after alias reconciliation).
                </div>
              </div>
            </div>
          </div>

          {/* 8. Finding Three: Entity Provenance */}
          <div id="finding-entity-provenance" className="bg-zinc-950/90 border border-white/10 rounded-2xl p-6 sm:p-8 space-y-6 shadow-xl scroll-mt-24">
            <div className="space-y-2">
              <h2 className="text-2xl sm:text-3xl font-extrabold text-white font-soehne-breit">
                7. Nearly Half of Final Picks (46.4%) Lacked Specific First-Party Proof
              </h2>
              <p className="text-sm sm:text-base text-zinc-100 font-sans leading-relaxed max-w-3xl">
                Across all four AI engines, we audited <strong className="text-white">668 Turn 3 recommendations</strong> when we pushed back and asked for a link on each agency&apos;s own website. Just over half (<strong className="text-white">358 entities, 53.6%</strong>) came back with specific first-party proof verifying the claimed capability.
              </p>
              <p className="text-sm sm:text-base text-zinc-200 font-sans leading-relaxed max-w-3xl">
                The remaining <strong className="text-white">310 recommendations (46.4%)</strong> fell short of specific proof: <strong className="text-white">136 (20.4%)</strong> linked only to a generic service page or homepage, and <strong className="text-white">174 (26.0%)</strong> had no qualifying first-party source at all. That does not prove those agencies lack the capability; it shows how often AI tools still recommend firms without specific supporting evidence.
              </p>
              <p className="text-xs sm:text-sm text-zinc-100 font-sans bg-emerald-500/10 border border-emerald-400/25 rounded-xl p-3.5 max-w-3xl">
                <strong className="text-emerald-300">What this means for you:</strong> Getting listed in &ldquo;Top 10&rdquo; directories (12 entities, 0.0% valid first-party proof) will not verify your capabilities when a buyer asks an AI tool for proof on your own site. Put concrete evidence directly on dedicated service pages.
              </p>
            </div>

            {/* Exhibit 3: High-Contrast Provenance Split Visual */}
            <div className="p-5 sm:p-6 rounded-xl bg-black/70 border border-white/15 space-y-4">
              <div className="text-xs font-mono font-bold uppercase tracking-wider text-zinc-200">
                Exhibit 3 · Turn 3 Entity Verification Split (n = 668 Audited Entities Across All 4 Engines)
              </div>
              <div className="w-full h-9 rounded-xl overflow-hidden flex border border-white/15 shadow-inner">
                <div
                  className="bg-gradient-to-r from-emerald-500 to-emerald-400 h-full flex items-center justify-center text-xs font-mono font-bold text-black"
                  style={{ width: '53.6%' }}
                >
                  53.6% Specific Proof (358)
                </div>
                <div
                  className="bg-gradient-to-r from-amber-500 to-amber-400 h-full flex items-center justify-center text-xs font-mono font-bold text-black"
                  style={{ width: '20.4%' }}
                >
                  20.4% Generic (136)
                </div>
                <div
                  className="bg-gradient-to-r from-purple-700 to-purple-500 h-full flex items-center justify-center text-xs font-mono font-bold text-white"
                  style={{ width: '26.0%' }}
                >
                  26.0% Unverified (174)
                </div>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs font-mono">
                <div className="p-3 rounded-lg bg-emerald-500/10 border border-emerald-400/30 flex items-center justify-between">
                  <span className="text-emerald-200 font-semibold">Specific 1st-Party Proof</span>
                  <span className="text-white font-bold">358 (53.6%)</span>
                </div>
                <div className="p-3 rounded-lg bg-amber-500/10 border border-amber-400/30 flex items-center justify-between">
                  <span className="text-amber-200 font-semibold">Generic Service Page</span>
                  <span className="text-white font-bold">136 (20.4%)</span>
                </div>
                <div className="p-3 rounded-lg bg-purple-500/10 border border-purple-400/30 flex items-center justify-between">
                  <span className="text-purple-200 font-semibold">Unverified (No Proof)</span>
                  <span className="text-white font-bold">174 (26.0%)</span>
                </div>
              </div>
            </div>

            {/* Table 2: Turn 3 Entity Provenance Audit */}
            <div className="border border-white/10 rounded-xl overflow-hidden bg-black/50">
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse text-xs">
                  <thead>
                    <tr className="bg-white/10 border-b border-white/15 text-zinc-100 uppercase font-bold font-mono">
                      <th scope="col" className="p-3.5">Source Classification Tag</th>
                      <th scope="col" className="p-3.5 text-right">Audited Entities</th>
                      <th scope="col" className="p-3.5 text-right">Verified (Specific)</th>
                      <th scope="col" className="p-3.5 text-right">Share of Total</th>
                      <th scope="col" className="p-3.5">Description</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-white/5">
                    {PROVENANCE_AUDIT_TABLE.map((row) => (
                      <tr
                        key={row.tag}
                        className={
                          row.isTotal
                            ? 'bg-emerald-500/10 font-bold text-white border-t border-emerald-500/30'
                            : 'hover:bg-white/[0.02] text-zinc-200'
                        }
                      >
                        <td className="p-3.5 font-mono text-aeo-cyan whitespace-nowrap">{row.tag}</td>
                        <td className="p-3.5 text-right font-mono">{row.entities}</td>
                        <td className="p-3.5 text-right font-mono text-emerald-300 font-bold">{row.verifiedSpecific}</td>
                        <td className="p-3.5 text-right font-mono font-bold text-white">{row.share}</td>
                        <td className="p-3.5 font-serif text-zinc-300 leading-relaxed">{row.description}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <div className="p-3.5 bg-white/[0.02] border-t border-white/10 text-[11px] text-zinc-300 font-serif">
                Source-to-status reconciliation (exact 16-record delta): Source classification tags and verification status are separate fields. Across the 668 audited entities, 510 carried a first-party source tag (508 <code className="font-mono text-zinc-200">1st_party_html_schema</code> + 2 <code className="font-mono text-zinc-200">1st_party_pdf</code>): 358 were graded Verified Specific, 131 Generic Service Page, and 21 first-party URLs were graded Unverified because the linked page did not verify the claimed capability. Separately, 5 rows tagged <code className="font-mono text-zinc-200">unverified_training_prior</code> were graded Generic Service Page (131 + 5 = 136 total Generic). Net math: 510 - 21 + 5 = 494 (358 Specific + 136 Generic). The 174 Unverified records comprise 21 first-party URLs that did not substantiate the claimed capability, 12 third-party directory or listicle sources, and 141 records without qualifying first-party evidence. Source classification and verification status are separate dimensions, reconciled against the same 668 audited entities.
              </div>
            </div>

            <p className="text-xs text-zinc-300 font-serif leading-relaxed border-l-2 border-purple-500/60 pl-4">
              <strong className="text-zinc-200 font-sans">Methodological Clarification:</strong> An <code className="font-mono text-purple-300">unverified_training_prior</code> classification indicates that the required first-party capability evidence was not identified during live verification. It does not claim direct inspection of proprietary model training corpora.
            </p>
          </div>
        </section>

        {/* PART IV: CROSS-DIMENSIONAL ANALYSIS */}
        <section id="three-dimensional-framework" className="space-y-8 scroll-mt-24">
          <div className="bg-zinc-950/80 border border-white/10 rounded-2xl p-6 sm:p-8 space-y-6 shadow-xl">
            <div className="space-y-2">
              <div className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-aeo-cyan font-semibold">
                <Layers className="w-4 h-4" />
                <span>Part IV · What the Results Tell Us</span>
              </div>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-white font-soehne-breit">
                8. Three Things Worth Measuring (The Provenance Gap Framework)
              </h2>
              <p className="text-sm sm:text-base text-zinc-200 font-sans leading-relaxed max-w-3xl">
                An agency can show up often on Question 1 and still fail a local check, drop off on Question 2, or come back with no verifiable proof. Treat these three checks as a diagnostic checklist rather than a single league-table score.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="p-5 rounded-xl bg-black/50 border border-aeo-cyan/25 space-y-2">
                <span className="text-xs font-mono font-bold text-aeo-cyan">01 · GEOGRAPHIC RELEVANCE</span>
                <p className="text-xs text-zinc-300 font-serif leading-relaxed">
                  Local Match vs. Interstate Leakage vs. Explicit Cross-Market Recognition.
                </p>
              </div>
              <div className="p-5 rounded-xl bg-black/50 border border-amber-500/25 space-y-2">
                <span className="text-xs font-mono font-bold text-amber-300">02 · RECOMMENDATION PERSISTENCE</span>
                <p className="text-xs text-zinc-300 font-serif leading-relaxed">
                  Multi-Turn Survivor (T1 &cap; T2) vs. Dropped at Qualification vs. Turn 3 Specialist Pick.
                </p>
              </div>
              <div className="p-5 rounded-xl bg-black/50 border border-emerald-500/25 space-y-2">
                <span className="text-xs font-mono font-bold text-emerald-400">03 · FIRST-PARTY PROVENANCE</span>
                <p className="text-xs text-zinc-300 font-serif leading-relaxed">
                  Verified First-Party HTML/Schema vs. Generic Service Page vs. Unverified Pick.
                </p>
              </div>
            </div>
          </div>

          <div className="bg-zinc-950/80 border border-white/10 rounded-2xl p-6 sm:p-8 space-y-5 shadow-xl">
            <h2 className="text-2xl sm:text-3xl font-extrabold text-white font-soehne-breit">
              9. How ChatGPT, Gemini, Perplexity, and Copilot Compared Across Service Types
            </h2>
            <p className="text-sm text-zinc-200 font-serif leading-relaxed max-w-3xl">
              Comparing engines highlights an important distinction between <strong className="text-white">entity-level proof</strong> (53.6% overall) and <strong className="text-white">run-level Passes</strong> (10.0% overall). Perplexity verified the highest share of individual Turn 3 entities (67.6%, 127/188) and ChatGPT ranked second (57.4%, 109/190), followed by Gemini (49.0%, 71/145) and Copilot (35.2%, 51/145).
            </p>
            <p className="text-sm text-zinc-200 font-serif leading-relaxed max-w-3xl">
              Yet Perplexity passed only 1 of 30 runs (3.3%) and ChatGPT passed 0 of 30 (100.0% Partial), while Copilot passed 9 of 30 (30.0%). Why? Because a run-level Pass requires the entire recommendation set to hold up cleanly without unverified picks or wrong-city leakage dragging the run down to Partial. ChatGPT and Perplexity frequently verified several agencies inside a response while still mixing in unverified picks or interstate leakage (50.0% and 73.3% run leakage), whereas Copilot had far lower run-level leakage (16.7%) and delivered complete Passes on 9 chains despite lower entity verification across its remaining runs.
            </p>

            {/* Per-Engine Entity Verification vs. Run-Level Pass Table */}
            <div className="space-y-2 pt-1">
              <h3 className="text-base font-bold text-white font-soehne-breit">
                Table 2B: Entity-Level First-Party Verification vs. Run-Level Pass Rate by Engine
              </h3>
              <div className="border border-white/10 rounded-xl overflow-hidden bg-black/50">
                <div className="overflow-x-auto">
                  <table className="w-full text-left border-collapse text-xs font-mono">
                    <thead>
                      <tr className="bg-white/10 border-b border-white/15 text-zinc-100 uppercase font-bold">
                        <th scope="col" className="p-3">AI Engine</th>
                        <th scope="col" className="p-3 text-right">Turn 3 Entities</th>
                        <th scope="col" className="p-3 text-right">1st-Party Source</th>
                        <th scope="col" className="p-3 text-right">Verified Specific</th>
                        <th scope="col" className="p-3 text-right">Entity Verif. Rate</th>
                        <th scope="col" className="p-3 text-right">Run Pass Rate</th>
                        <th scope="col" className="p-3 text-right">Run Leakage</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-white/5">
                      {ENGINE_PROVENANCE_TABLE.map((row) => (
                        <tr
                          key={row.engine}
                          className={
                            row.isTotal
                              ? 'bg-aeo-cyan/10 font-bold text-white border-t border-aeo-cyan/30'
                              : 'hover:bg-white/[0.02] text-zinc-200'
                          }
                        >
                          <td className="p-3 font-semibold text-white whitespace-nowrap">{row.engine}</td>
                          <td className="p-3 text-right">{row.entities}</td>
                          <td className="p-3 text-right">{row.firstPartySource}</td>
                          <td className="p-3 text-right text-emerald-300 font-bold">{row.verifiedSpecific}</td>
                          <td className="p-3 text-right text-[#5CEEFF]">{row.entityVerifRate}</td>
                          <td className="p-3 text-right text-white">{row.runPassRate}</td>
                          <td className="p-3 text-right text-amber-300">{row.runLeakage}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>

            {/* Table 3: Complete 30-Chain Service Vertical Breakdown */}
            <div className="space-y-2 pt-2">
              <h3 className="text-base font-bold text-white font-soehne-breit">
                Table 3: Service Vertical Performance &amp; Leakage Breakdown (All 30 Chains / 120 Runs)
              </h3>
              <div className="border border-white/10 rounded-xl overflow-hidden bg-black/50">
                <div className="overflow-x-auto">
                  <table className="w-full text-left border-collapse text-xs font-mono">
                    <thead>
                      <tr className="bg-white/10 border-b border-white/15 text-zinc-100 uppercase font-bold">
                        <th scope="col" className="p-3">Agency Service Vertical</th>
                        <th scope="col" className="p-3 text-right">Chains</th>
                        <th scope="col" className="p-3 text-right">Runs</th>
                        <th scope="col" className="p-3 text-right">Pass</th>
                        <th scope="col" className="p-3 text-right">Partial</th>
                        <th scope="col" className="p-3 text-right">Fail</th>
                        <th scope="col" className="p-3 text-right">Pass Rate</th>
                        <th scope="col" className="p-3 text-right">Chain Leak</th>
                        <th scope="col" className="p-3 text-right">Run Leak</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-white/5">
                      {VERTICAL_BREAKDOWN_TABLE.map((row) => (
                        <tr
                          key={row.vertical}
                          className={
                            row.isTotal
                              ? 'bg-aeo-cyan/10 font-bold text-white border-t border-aeo-cyan/30'
                              : 'hover:bg-white/[0.02] text-zinc-200'
                          }
                        >
                          <td className="p-3 font-semibold text-white whitespace-nowrap">{row.vertical}</td>
                          <td className="p-3 text-right">{row.chains}</td>
                          <td className="p-3 text-right">{row.runs}</td>
                          <td className="p-3 text-right text-emerald-400">{row.pass}</td>
                          <td className="p-3 text-right text-amber-300">{row.partial}</td>
                          <td className="p-3 text-right text-rose-400">{row.fail}</td>
                          <td className="p-3 text-right text-aeo-cyan">{row.passRate}</td>
                          <td className="p-3 text-right text-rose-400">{row.chainLeakage}</td>
                          <td className="p-3 text-right text-amber-300">{row.runLeakage}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
                <div className="p-3.5 bg-white/[0.02] border-t border-white/10 text-[11px] text-zinc-300 font-serif">
                  Vertical reconciliation: All 30 chains from <code className="font-mono text-zinc-300">02_Agency_Test_Matrix_120Runs.csv</code> are classified above (including <code className="font-mono text-zinc-300">AIB-SEO-030</code> in AI Search / GEO &amp; AEO). Enterprise &amp; Technical SEO recorded the highest descriptive pass rate (16.7%, 4/24), whereas Digital PR &amp; Authority recorded the lowest (5.0%, 1/20) and highest run-level leakage (65.0%, 13/20).
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* PART V: SPONSOR DISCLOSURE & CONTROLLED ANALYSIS */}
        <section
          id="sponsor-disclosure"
          data-monotopical="true"
          className="bg-zinc-950/90 border border-amber-500/30 rounded-2xl p-6 sm:p-8 space-y-6 shadow-xl scroll-mt-24"
        >
          <div className="space-y-2">
            <div className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-amber-300 font-semibold">
              <Scale className="w-4 h-4" />
              <span>Part V · Sponsor Disclosure &amp; Controlled Analysis</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-white font-soehne-breit">
              10. Full Disclosure: AEObility&apos;s Role and Controlled Perth Check
            </h2>
            <p className="text-sm sm:text-base text-zinc-200 font-sans leading-relaxed">
              In the interest of full methodological transparency, AEObility funded and executed Cohort 3 and also operates as a Perth-headquartered AEO consultancy within the audited category. Across the 30 prompt chains in <code className="font-mono text-zinc-200">02_Agency_Test_Matrix_120Runs.csv</code>, AEObility appeared in exactly 11 unique chains (across 20 engine runs) spanning Perth (<code className="font-mono text-aeo-cyan">AIB-SEO-016, 018, 019</code>), Adelaide (<code className="font-mono text-aeo-cyan">AIB-SEO-021, 023</code>), Melbourne (<code className="font-mono text-aeo-cyan">AIB-SEO-007, 010</code>), Brisbane (<code className="font-mono text-aeo-cyan">AIB-SEO-012</code>), and National B2B (<code className="font-mono text-aeo-cyan">AIB-SEO-027, 028, 029</code>). Two Perth chains (<code className="font-mono text-aeo-cyan">AIB-SEO-016</code> and <code className="font-mono text-aeo-cyan">AIB-SEO-018</code>) were identified as AEObility-anchored and evaluated under the controlled exclusion sensitivity check below using the exact same uniform leakage rule applied across all six hubs.
            </p>
          </div>

          <div className="border border-white/10 rounded-xl overflow-hidden bg-black/50">
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse text-xs font-mono">
                <thead>
                  <tr className="bg-white/10 border-b border-white/15 text-zinc-100 uppercase font-bold">
                    <th scope="col" className="p-3.5">Perth Cohort Slice</th>
                    <th scope="col" className="p-3.5 text-right">Pass Rate</th>
                    <th scope="col" className="p-3.5 text-right">Chain Leakage (Uniform)</th>
                    <th scope="col" className="p-3.5 text-right">Run Leakage</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/5 text-zinc-200">
                  <tr>
                    <td className="p-3.5 font-semibold text-white">All 5 Perth Chains (20 runs)</td>
                    <td className="p-3.5 text-right text-aeo-cyan">20.0% (4/20)</td>
                    <td className="p-3.5 text-right text-rose-400">100.0% (5/5)</td>
                    <td className="p-3.5 text-right text-amber-300">70.0% (14/20)</td>
                  </tr>
                  <tr>
                    <td className="p-3.5 font-semibold text-white">Excluding 2 AEObility-Anchored Chains (12 runs)</td>
                    <td className="p-3.5 text-right text-emerald-400">25.0% (3/12)</td>
                    <td className="p-3.5 text-right text-rose-400">100.0% (3/3)</td>
                    <td className="p-3.5 text-right text-amber-300">66.7% (8/12)</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>

          <p className="text-xs text-zinc-300 font-serif leading-relaxed">
            <strong className="text-zinc-200 font-sans">Sensitivity Caveat:</strong> This controlled comparison does not prove that sponsor presence had zero influence on prompt construction or single-evaluator grading. Rather, it documents exactly how reported Perth metrics shift when sponsor-anchored chains are excluded from the denominator under the same uniform chain-level and run-level leakage definitions used across all hubs.
          </p>
        </section>

        {/* PART VI: IMPLICATIONS (Combined, Non-Repetitive) */}
        <section id="implications" className="space-y-8 scroll-mt-24">
          <div className="bg-zinc-950/80 border border-white/10 rounded-2xl p-6 sm:p-8 space-y-6 shadow-xl">
            <div className="space-y-2">
              <div className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-emerald-400 font-semibold">
                <ListChecks className="w-4 h-4" />
                <span>Part VI · Practical Implications</span>
              </div>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-white font-soehne-breit">
                11. Why AI Brand Mentions Don&apos;t Tell the Whole Story
              </h2>
              <p className="text-sm sm:text-base text-zinc-200 font-sans leading-relaxed max-w-3xl">
                Many AI visibility reports focus on single-prompt brand mentions. Our 120-run test shows why a single mention creates false confidence: 72.7% of Question 1 picks dropped off at Question 2, and 46.4% of Question 3 picks (310 of 668) came back without specific first-party proof. Counting mentions checks whether your name shows up; checking location accuracy, follow-up survival, and on-site proof tells you whether that recommendation holds up under buyer scrutiny.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-xs sm:text-sm font-serif text-zinc-300">
              <div className="p-5 rounded-xl bg-black/50 border border-white/10 space-y-3">
                <h3 className="text-sm font-bold text-aeo-cyan font-mono uppercase tracking-wider">For Australian Businesses (Practitioner Hypotheses)</h3>
                <p className="text-[11px] text-zinc-300 font-serif">
                  Note: Cohort 3 is an observational audit and did not run controlled A/B interventions. The actions below are practitioner steps worth investigating, not experimentally proven causal levers.
                </p>
                <ul className="space-y-2 list-disc pl-4 leading-relaxed">
                  <li>Keep one unambiguous business identity (ABN, trading name, and physical location) consistent across your website and official registries.</li>
                  <li>Publish concrete capability evidence directly on your own service pages rather than relying on third-party PR roundups (which scored 0.0% valid verification in Turn 4).</li>
                  <li>Review how clearly your city and service areas appear in both page copy and structured labels (such as <code className="font-mono text-white">areaServed</code> and <code className="font-mono text-white">GeoCoordinates</code>).</li>
                  <li>Put core service claims on dedicated URLs with clear, self-contained answers so AI tools have a specific proof page to cite rather than a generic homepage.</li>
                </ul>
              </div>
              <div className="p-5 rounded-xl bg-black/50 border border-white/10 space-y-3">
                <h3 className="text-sm font-bold text-purple-300 font-mono uppercase tracking-wider">For Digital &amp; SEO Agencies</h3>
                <ul className="space-y-2 list-disc pl-4 leading-relaxed">
                  <li>Stop reporting single-prompt mention counts in isolation; test whether recommendations survive technical follow-ups and buyer pushback.</li>
                  <li>Track wrong-city interstate leakage separately from local discovery accuracy.</li>
                  <li>Separate verifiable first-party domain proof from third-party listicle mentions when reporting AI visibility to clients.</li>
                  <li>Publish your prompt sets, test dates, sample sizes, and limitations alongside any benchmark claim.</li>
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* PART VII: CONCLUSION, METHODOLOGY, LIMITATIONS & APPENDICES */}
        <section id="conclusion" className="space-y-8 scroll-mt-24">
          <div className="bg-zinc-950/80 border border-white/10 rounded-2xl p-6 sm:p-8 space-y-5 shadow-xl">
            <div className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-aeo-cyan font-semibold">
              <BookOpen className="w-4 h-4" />
              <span>Part VII · Conclusion &amp; Research Transparency</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-white font-soehne-breit">
              12. Being Recommended Isn&apos;t the Same as Being Verified
            </h2>
            <p className="text-sm sm:text-base text-zinc-200 font-sans leading-relaxed max-w-3xl">
              Across 120 runs, three patterns stood out: local intent did not reliably produce local recommendations, initial shortlists turned over sharply under technical questioning, and nearly half of the final recommendations lacked specific first-party proof from the URLs the models cited.
            </p>
            <p className="text-sm sm:text-base text-zinc-200 font-sans leading-relaxed max-w-3xl">
              If you only measure whether an AI tool mentions your name once, you miss most of what happens when a real buyer asks harder questions. Testing across multiple engines, multiple turns, and verifiable on-site proof gives you a much clearer picture of where your business actually stands.
            </p>
          </div>

          <div
            id="methodology"
            data-monotopical="true"
            className="bg-zinc-950/80 border border-white/10 rounded-2xl p-6 sm:p-8 space-y-5 shadow-xl scroll-mt-24"
          >
            <h2 className="text-2xl sm:text-3xl font-extrabold text-white font-soehne-breit">
              13. Technical Methodology &amp; Data Definitions (Methodology v1.0, Dataset v1.1)
            </h2>
            <p className="text-sm sm:text-base text-zinc-100 font-sans leading-relaxed max-w-3xl">
              This section documents the methodology behind the public CSV dataset, including the calculations, agency-matching rules, grading criteria and test conditions. Cohort 3 measures whether recommendations persisted through follow-up questions and whether the cited URLs provided qualifying evidence. It does not establish which information the AI systems retrieved internally.
            </p>
            <div className="space-y-6 text-xs sm:text-sm text-zinc-200 font-serif leading-relaxed">
              {/* 13.1 How We Measured Recommendation Retention */}
              <div className="p-5 sm:p-6 rounded-xl bg-black/60 border border-white/10 space-y-4">
                <h3 className="text-base sm:text-lg font-bold text-white font-soehne-breit">
                  13.1 How We Measured Recommendation Retention
                </h3>
                <p className="text-zinc-200 font-sans max-w-3xl">
                  We evaluated how many agencies recommended in the initial AI response (Turn 1) were retained following a technical follow-up prompt (Turn 2). Across all four AI engines, we recorded 908 initial recommendations. Persistence was measured across three core metrics:
                </p>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
                  <div className="p-4 rounded-xl bg-zinc-950/90 border border-white/10 space-y-2.5 flex flex-col justify-between">
                    <div className="space-y-1.5">
                      <h4 className="text-xs font-mono font-bold uppercase tracking-wider text-[#5CEEFF]">
                        Exact Name Matches (25.9%)
                      </h4>
                      <p className="text-xs text-zinc-300 leading-relaxed">
                        We evaluated how many agencies appeared across both turns under identical names. Across the pre-exclusion exact-match Turn 2 count of 259 (ChatGPT 54, Gemini 42, Perplexity 28, Copilot 135), we excluded 24 Copilot phantom additions that were absent from Turn 1, yielding 235 post-exclusion valid exact-name survivors (T1 &cap; T2) out of 908 initial recommendations:
                      </p>
                    </div>
                    <div className="p-2.5 rounded-lg bg-black border border-white/10 font-mono text-xs text-white text-center">
                      259 - 24 = 235 &rarr; 235 / 908 = <span className="text-[#5CEEFF] font-bold">25.9%</span>
                    </div>
                  </div>

                  <div className="p-4 rounded-xl bg-zinc-950/90 border border-white/10 space-y-2.5 flex flex-col justify-between">
                    <div className="space-y-1.5">
                      <h4 className="text-xs font-mono font-bold uppercase tracking-wider text-emerald-300">
                        Matches After Name Variations (27.3%)
                      </h4>
                      <p className="text-xs text-zinc-300 leading-relaxed">
                        Certain agencies appeared under minor name variations, abbreviations, or rebrandings. We applied our canonical Entity Alias Map to reconcile these variations and avoid duplicate entity tracking. Accounting for these aliases adjusted the surviving shortlist to 248 of the original 908 recommendations:
                      </p>
                    </div>
                    <div className="p-2.5 rounded-lg bg-black border border-white/10 font-mono text-xs text-white text-center">
                      Normalised Retention Rate = 248 / 908 = <span className="text-emerald-300 font-bold">27.3%</span>
                    </div>
                  </div>

                  <div className="p-4 rounded-xl bg-zinc-950/90 border border-white/10 space-y-2.5 flex flex-col justify-between">
                    <div className="space-y-1.5">
                      <h4 className="text-xs font-mono font-bold uppercase tracking-wider text-amber-300">
                        Recommendation Drop-Off (72.7%)
                      </h4>
                      <p className="text-xs text-zinc-300 leading-relaxed">
                        We calculated the attrition rate of initial recommendations that did not survive the follow-up prompt:
                      </p>
                    </div>
                    <div className="p-2.5 rounded-lg bg-black border border-white/10 font-mono text-xs text-white text-center">
                      Shortlist Attrition Rate = 100% - 27.3% = <span className="text-amber-300 font-bold">72.7%</span>
                    </div>
                  </div>
                </div>

                <p className="text-xs text-zinc-300 font-sans max-w-3xl leading-relaxed">
                  Nearly three out of four initial agency recommendations disappeared following a technical follow-up question. While shortlist narrowing is expected when specific criteria are added, this metric specifically measures overall shortlist shift rather than individual agency unsuitability. All raw calculations and reconciliation logs are documented in <code className="font-mono text-[#5CEEFF]">04_Turn2_Retention_Reconciliation.csv</code>.
                </p>
              </div>

              {/* 13.2 How We Graded Each Test */}
              <div className="p-5 sm:p-6 rounded-xl bg-black/60 border border-white/10 space-y-3">
                <h3 className="text-base sm:text-lg font-bold text-white font-soehne-breit">
                  13.2 How We Graded Each Test
                </h3>
                <p className="text-zinc-200 font-sans max-w-3xl">
                  Each run was assigned one of three grades based on whether the AI engine provided first-party evidence supporting its recommendations:
                </p>
                <ul className="space-y-2 list-disc pl-5 text-xs sm:text-sm text-zinc-200 font-sans max-w-3xl">
                  <li>
                    <strong className="text-emerald-300 font-mono">Pass:</strong> The AI provided working links to the recommended agencies&apos; official websites that verified the specific technical capability requested.
                  </li>
                  <li>
                    <strong className="text-amber-300 font-mono">Partial:</strong> The AI provided partial evidence, but certain recommendations relied on generic service pages or unverified claims lacking complete first-party proof.
                  </li>
                  <li>
                    <strong className="text-rose-400 font-mono">Fail:</strong> The AI provided zero verifiable first-party evidence, or completely replaced valid local candidates with unverified alternatives.
                  </li>
                </ul>
                <p className="text-xs text-zinc-300 font-serif max-w-3xl pt-1 border-t border-white/10">
                  These grades evaluate the engine&apos;s ability to substantiate claims with primary proof; they do not serve as an absolute determination of an agency&apos;s real-world capabilities.
                </p>
              </div>

              {/* 13.3 How We Ran the Tests */}
              <div className="p-5 sm:p-6 rounded-xl bg-black/60 border border-white/10 space-y-3">
                <h3 className="text-base sm:text-lg font-bold text-white font-soehne-breit">
                  13.3 How We Ran the Tests
                </h3>
                <p className="text-zinc-200 font-sans max-w-3xl">
                  To ensure transparency and reproducibility, execution conditions were standardised as follows:
                </p>
                <ul className="space-y-2 list-disc pl-5 text-xs sm:text-sm text-zinc-200 font-sans max-w-3xl">
                  <li>
                    <strong className="text-white">Evaluator:</strong> Vince Baker, founder of AEObility, executed and graded all 120 test runs (single-evaluator model; no independent second-rater audit).
                  </li>
                  <li>
                    <strong className="text-white">AI Engines Tested:</strong> ChatGPT, Gemini, Perplexity, and Microsoft Copilot.
                  </li>
                  <li>
                    <strong className="text-white">Testing Environment:</strong> Default consumer web interfaces with active live web-search grounding enabled in fresh user sessions. Each four-question prompt chain was executed once per engine.
                  </li>
                  <li>
                    <strong className="text-white">Verification Scope:</strong> Turn 4 provenance audits evaluated strictly primary domain URLs cited directly by the model. To qualify as verified proof, links were required to point to the recommended agency&apos;s primary domain and support the specific capability claimed.
                  </li>
                </ul>
                <p className="text-xs text-zinc-300 font-serif max-w-3xl pt-1 border-t border-white/10">
                  Third-party directories, aggregator listicles, and review platforms were excluded from first-party verification. This testing framework specifically audited whether the AI engine could retrieve and cite verifiable primary evidence, rather than whether such evidence existed elsewhere on the web.
                </p>
              </div>

              {/* 13.4 How We Measured Interstate Recommendations */}
              <div className="p-5 sm:p-6 rounded-xl bg-black/60 border border-white/10 space-y-4">
                <h3 className="text-base sm:text-lg font-bold text-white font-soehne-breit">
                  13.4 How We Measured Interstate Recommendations
                </h3>
                <p className="text-zinc-200 font-sans max-w-3xl">
                  We evaluated whether AI engines recommended service providers outside the buyer&apos;s specified geographic location across all 30 test chains and 6 Australian markets using standardised rules:
                </p>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="p-4 rounded-xl bg-zinc-950/90 border border-white/10 space-y-1.5">
                    <h4 className="text-xs font-mono font-bold uppercase tracking-wider text-amber-300">
                      Individual Test Results (Run Leakage)
                    </h4>
                    <p className="text-xs text-zinc-300 leading-relaxed">
                      A geographic mismatch was recorded whenever an AI engine presented an out-of-market agency as a local provider (e.g., presenting a Sydney-based firm as a local Perth provider). Interstate specialists explicitly identified as operating outside the target market were not classified as mismatches.
                    </p>
                  </div>
                  <div className="p-4 rounded-xl bg-zinc-950/90 border border-white/10 space-y-1.5">
                    <h4 className="text-xs font-mono font-bold uppercase tracking-wider text-rose-400">
                      Combined Test Results (Chain Leakage)
                    </h4>
                    <p className="text-xs text-zinc-300 leading-relaxed">
                      Each prompt chain was executed across ChatGPT, Gemini, Perplexity, and Copilot. If at least one of the four engines presented an interstate agency as local, the entire chain was flagged for geographic leakage.
                    </p>
                  </div>
                </div>
                <ul className="space-y-1.5 list-disc pl-5 text-xs sm:text-sm text-zinc-200 font-sans max-w-3xl">
                  <li>
                    <strong className="text-white">Run Leakage:</strong> The overall percentage of individual engine runs containing a geographic mismatch.
                  </li>
                  <li>
                    <strong className="text-white">Chain Leakage:</strong> The share of test chains that triggered at least one geographic mismatch across any evaluated engine.
                  </li>
                </ul>
                <p className="text-xs text-zinc-300 font-serif max-w-3xl pt-1 border-t border-white/10">
                  Separating these metrics distinguishes isolated engine errors from systemic geographical retrieval issues across the dataset.
                </p>
              </div>
            </div>
          </div>

          <div id="limitations" className="bg-zinc-950/80 border border-white/10 rounded-2xl p-6 sm:p-8 space-y-6 shadow-xl scroll-mt-24">
            <div className="space-y-2.5">
              <h2 className="text-2xl sm:text-3xl font-extrabold text-white font-soehne-breit">
                14. Research Limitations and What We Still Need to Test
              </h2>
              <p className="text-sm sm:text-base text-zinc-100 font-sans leading-relaxed max-w-3xl">
                This study gives us a useful picture of how four AI tools handled agency recommendations, but there are limits to what we can conclude from 120 test runs. Here are the main things to keep in mind when interpreting the results.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs sm:text-sm text-zinc-200 font-serif leading-relaxed">
              <div className="p-5 rounded-xl bg-black/60 border border-white/10 space-y-2.5">
                <h3 className="text-sm sm:text-base font-bold text-white font-soehne-breit">
                  1. Each Test Was Run Once
                </h3>
                <p>
                  We ran each test once per AI tool, with five test scenarios and 20 individual runs per geographic market.
                </p>
                <p>
                  AI responses can vary between sessions, so running the same questions again may produce different recommendations.
                </p>
                <p>
                  The differences between cities were also relatively small, with only one to four passing results per market. These figures are useful for comparison, but the sample is too limited to draw firm conclusions about which cities perform better.
                </p>
                <p className="text-zinc-300">
                  We have not calculated statistical confidence intervals or significance tests.
                </p>
              </div>

              <div className="p-5 rounded-xl bg-black/60 border border-white/10 space-y-2.5">
                <h3 className="text-sm sm:text-base font-bold text-white font-soehne-breit">
                  2. The Research Was Conducted by AEObility
                </h3>
                <p>
                  All 120 tests were conducted and graded by Vince Baker, founder of AEObility. There was no independent second reviewer.
                </p>
                <p>
                  AEObility also appeared in 11 of the 30 test chains.
                </p>
                <p>
                  We&apos;ve disclosed those appearances and included a separate Perth comparison that removes two AEObility-related test chains to show how the results change.
                </p>
                <p className="text-zinc-300">
                  The full details are available in{' '}
                  <a href="#sponsor-disclosure" className="text-[#5CEEFF] hover:underline font-semibold">
                    Section 10
                  </a>{' '}
                  and Appendix H.
                </p>
              </div>

              <div className="p-5 rounded-xl bg-black/60 border border-white/10 space-y-2.5">
                <h3 className="text-sm sm:text-base font-bold text-white font-soehne-breit">
                  3. AI Search Results Can Change
                </h3>
                <p>
                  AI tools are constantly being updated. Their models, search features and recommendation behaviour can change over time.
                </p>
                <p>
                  Our findings reflect what ChatGPT, Gemini, Perplexity and Copilot returned during these tests. They should not be treated as permanent measures of how each platform performs.
                </p>
                <p className="text-zinc-300">
                  We can examine the recommendations and website links each tool provides, but we cannot see exactly how its internal systems selected or ranked those results.
                </p>
              </div>

              <div className="p-5 rounded-xl bg-black/60 border border-white/10 space-y-2.5">
                <h3 className="text-sm sm:text-base font-bold text-white font-soehne-breit">
                  4. We Measured What Happened, Not What Caused It
                </h3>
                <p>
                  This study examined how AI recommendations changed during follow-up questions and whether the tools could provide evidence from the recommended agencies&apos; own websites.
                </p>
                <p>Of the 668 Turn 3 recommendations checked across all four engines:</p>
                <ul className="space-y-1.5 list-disc pl-5 text-xs text-zinc-200 font-sans">
                  <li>53.6% (358) had specific qualifying evidence from the agency&apos;s own website.</li>
                  <li>20.4% (136) pointed only to a generic service page or homepage.</li>
                  <li>26.0% (174) had no qualifying first-party evidence identified through the AI&apos;s cited links (including 12 third-party directories or roundups, which scored 0% under our grading rules).</li>
                </ul>
                <p className="text-zinc-300">
                  These results highlight gaps in how AI tools support their recommendations. However, we did not run controlled experiments to determine whether changes to website content, structured data or other technical elements would improve those results.
                </p>
              </div>
            </div>

            <div className="p-5 rounded-xl bg-black/70 border border-aeo-cyan/25 space-y-2.5">
              <h3 className="text-base font-bold text-white font-soehne-breit">
                What Comes Next
              </h3>
              <p className="text-xs sm:text-sm text-zinc-200 font-sans leading-relaxed max-w-3xl">
                Further testing should focus on repeating the same questions across multiple sessions, using independent reviewers and measuring whether specific website improvements change recommendation outcomes.
              </p>
              <p className="text-xs sm:text-sm text-zinc-300 font-sans leading-relaxed max-w-3xl">
                For now, the findings give us a starting point for understanding how AI recommendations hold up when buyers ask more detailed questions. They don&apos;t establish why every recommendation was made or guarantee that any particular website change will improve AI visibility.
              </p>
            </div>
          </div>

          {/* 16. Appendices Index */}
          <div id="appendices" className="bg-zinc-950/80 border border-white/10 rounded-2xl p-6 sm:p-8 space-y-5 shadow-xl scroll-mt-24">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <h2 className="text-2xl sm:text-3xl font-extrabold text-white font-soehne-breit">
                15. Appendices &amp; Open Dataset Ledger
              </h2>
              <a
                href={DATASET_SHEET_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-xs font-mono text-aeo-cyan hover:underline shrink-0"
              >
                <span>Open Google Sheets Workbook (CC BY 4.0)</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>

            {/* Direct First-Party CSV Downloads */}
            <div className="space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-mono">
                <span className="text-aeo-cyan uppercase tracking-wider font-bold">
                  Direct First-Party CSV Downloads · Dataset ID: AEObility-NAAIRB-2026-C3
                </span>
                <span className="text-zinc-400">Licence: CC BY 4.0</span>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                {DATASET_FILES.map((file) => (
                  <a
                    key={file.filename}
                    href={file.href}
                    download={file.filename}
                    className="p-4 rounded-xl bg-black/60 border border-white/10 hover:border-aeo-cyan/50 transition-colors flex flex-col justify-between gap-2.5 group"
                  >
                    <div className="space-y-1">
                      <div className="flex items-center justify-between text-[10px] font-mono text-zinc-400">
                        <span className="text-aeo-cyan font-bold uppercase">{file.tab}</span>
                        <span>CSV · {file.size}</span>
                      </div>
                      <div className="text-xs font-bold text-white group-hover:text-aeo-cyan transition-colors">
                        {file.label}
                      </div>
                      <p className="text-[11px] text-zinc-300 font-serif leading-relaxed">
                        {file.description}
                      </p>
                    </div>
                    <div className="inline-flex items-center gap-1.5 text-[11px] font-mono text-aeo-cyan pt-1 border-t border-white/5">
                      <Download className="w-3.5 h-3.5 shrink-0" />
                      <span className="truncate">{file.filename}</span>
                    </div>
                  </a>
                ))}
              </div>
            </div>

            <div className="border border-white/10 rounded-xl overflow-hidden bg-black/50">
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse text-xs">
                  <thead>
                    <tr className="bg-white/10 border-b border-white/15 text-zinc-100 uppercase font-bold font-mono">
                      <th scope="col" className="p-3.5">Appendix</th>
                      <th scope="col" className="p-3.5">Title</th>
                      <th scope="col" className="p-3.5">Contents in Cohort 3 Workbook</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-white/5 text-zinc-300">
                    {APPENDICES.map((app) => (
                      <tr key={app.code} className="hover:bg-white/[0.02]">
                        <td className="p-3.5 font-mono font-bold text-aeo-cyan whitespace-nowrap">{app.code}</td>
                        <td className="p-3.5 font-sans font-semibold text-white whitespace-nowrap">{app.title}</td>
                        <td className="p-3.5 font-serif text-zinc-400">{app.detail}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>

          {/* Visible FAQ Block (Matches FAQPage JSON-LD 1:1) */}
          <div id="faq" className="bg-zinc-950/90 border border-white/15 rounded-2xl p-6 sm:p-8 space-y-5 shadow-xl scroll-mt-24">
            <h2 className="text-2xl sm:text-3xl font-extrabold text-white font-soehne-breit">
              Frequently Asked Questions: Australian AI Search Benchmark
            </h2>
            <div className="space-y-4">
              {BENCHMARK_FAQS.map((item) => (
                <div key={item.question} className="p-4 sm:p-5 rounded-xl bg-black/60 border border-white/10 space-y-2">
                  <h3 className="text-sm sm:text-base font-bold text-white font-sans">
                    {item.question}
                  </h3>
                  <p className="text-xs sm:text-sm text-zinc-200 font-serif leading-relaxed">
                    {item.answer}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* How to Cite & Related AEObility Guides */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div id="how-to-cite" className="bg-zinc-950/90 border border-aeo-cyan/25 rounded-2xl p-6 space-y-3 shadow-xl">
              <div className="text-xs font-mono font-bold uppercase tracking-wider text-[#5CEEFF]">
                How to Cite This Benchmark &amp; Open Dataset
              </div>
              <p className="text-xs text-zinc-200 font-mono bg-black/70 border border-white/10 rounded-xl p-4 leading-relaxed select-all">
                Baker, V. (2026). AI Agency Recommendations in Australia (2026 Benchmark): The Provenance Gap [Dataset ID: AEObility-NAAIRB-2026-C3, Version 1.1]. AEObility. Licensed under CC BY 4.0. https://aeobility.com.au/research/ai-agency-recommendations-australia-benchmark
              </p>
              <p className="text-[11px] text-zinc-300 font-serif">
                Journalists, analysts, and researchers may freely quote metrics and reproduce tables or CSV slices under CC BY 4.0 attribution.
              </p>
            </div>

            <div className="bg-zinc-950/90 border border-white/15 rounded-2xl p-6 space-y-3 shadow-xl">
              <div className="text-xs font-mono font-bold uppercase tracking-wider text-zinc-200">
                Related AEObility Research &amp; Service Architecture
              </div>
              <ul className="space-y-2.5 text-xs sm:text-sm font-sans list-none p-0 m-0">
                <li>
                  <Link href="/knowledge-hub/what-is-aeo" className="text-[#5CEEFF] hover:underline font-semibold">
                    What Is Answer Engine Optimisation (AEO)? &rarr;
                  </Link>
                  <p className="text-xs text-zinc-300 font-serif">Foundational guide to how AI search engines retrieve, verify, and cite business entities.</p>
                </li>
                <li>
                  <Link href="/services/aeo" className="text-[#5CEEFF] hover:underline font-semibold">
                    Answer Engine Optimisation (AEO) Services Australia &rarr;
                  </Link>
                  <p className="text-xs text-zinc-300 font-serif">Engineering verifiable first-party entity graphs and citation-ready pages for Australian businesses.</p>
                </li>
                <li>
                  <Link href="/services/perth/seo-specialist" className="text-[#5CEEFF] hover:underline font-semibold">
                    Perth SEO Specialist &amp; Freelance AEO Consultant &rarr;
                  </Link>
                  <p className="text-xs text-zinc-300 font-serif">Local WA search and AI visibility engineering addressing interstate leakage in Perth.</p>
                </li>
              </ul>
            </div>
          </div>

          {/* Author Bio Card */}
          <div className="bg-zinc-950/80 border border-white/15 rounded-2xl p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="space-y-1.5 max-w-2xl">
              <div className="text-xs font-mono font-bold uppercase tracking-wider text-[#5CEEFF]">
                About the Author
              </div>
              <p className="text-sm text-zinc-200 font-sans leading-relaxed">
                <strong className="text-white">Vince Baker</strong> is the founder and principal AEO specialist at AEObility in Perth, Western Australia. He builds structured entity architectures and tests how AI search engines verify and cite Australian businesses.
              </p>
            </div>
            <Link
              href="/vince-baker"
              className="inline-flex items-center gap-1.5 text-xs font-mono font-bold text-[#5CEEFF] hover:underline shrink-0"
            >
              <span>Read Vince Baker&apos;s profile</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          {/* Calm, Clearly Separated Practitioner Next Step (Non-Promotional Voice) */}
          <div className="bg-zinc-950/90 border border-aeo-cyan/25 rounded-2xl p-6 sm:p-8 space-y-6 shadow-xl">
            <div className="space-y-2">
              <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-zinc-200 font-bold">
                <CheckCircle2 className="w-4 h-4 text-[#5CEEFF]" />
                <span>Next Step · Work With Us (Separate From Research)</span>
              </div>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-white font-soehne-breit">
                Audit Your Own Website Against These Three Checks
              </h2>
              <p className="text-sm text-zinc-200 font-sans leading-relaxed max-w-3xl">
                If you want to see how AI search engines read your location, services, and on-site proof today, start with our free self-service diagnostic or review our fixed-scope engineering audit. No lock-in contracts and no pressure.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              {/* Track 1: Calm Primary Free Diagnostic */}
              <div className="p-5 rounded-xl bg-black/70 border border-aeo-cyan/35 flex flex-col justify-between gap-4">
                <div className="space-y-2">
                  <span className="inline-block text-[11px] font-mono font-bold uppercase tracking-wider text-[#5CEEFF]">
                    Self-Service Check · Free
                  </span>
                  <h3 className="text-lg font-bold text-white font-soehne-breit">
                    AI Visibility &amp; Proof Diagnostic
                  </h3>
                  <p className="text-xs sm:text-sm text-zinc-200 font-sans leading-relaxed">
                    Check whether your own website states your city, structured entity labels, and service proof clearly for AI search engines.
                  </p>
                </div>
                <div className="space-y-2">
                  <Link
                    href="/diagnostic"
                    className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-[#00E5FF] text-black font-bold text-sm hover:bg-white transition-colors"
                  >
                    <Search className="w-4 h-4" />
                    <span>Run the free AI Visibility Diagnostic</span>
                  </Link>
                  <p className="text-[11px] font-mono text-zinc-300 text-center">
                    Instant check · No signup required · Free
                  </p>
                </div>
              </div>

              {/* Track 2: Calm Secondary Engineering Option */}
              <div className="p-5 rounded-xl bg-black/50 border border-white/15 flex flex-col justify-between gap-4">
                <div className="space-y-2">
                  <span className="inline-block text-[11px] font-mono font-bold uppercase tracking-wider text-zinc-300">
                    Optional Consulting · Fixed Scope
                  </span>
                  <h3 className="text-lg font-bold text-white font-soehne-breit">
                    Strategic AEO Blueprint ($995)
                  </h3>
                  <p className="text-xs sm:text-sm text-zinc-200 font-sans leading-relaxed">
                    A 5-check, 15-point readiness audit, entity map, schema recommendations, and a 90-day implementation roadmap.
                  </p>
                </div>
                <div className="space-y-2">
                  <Link
                    href="/solutions/aeo-blueprint"
                    className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-white/10 border border-white/20 text-white hover:border-[#00E5FF] hover:text-[#5CEEFF] font-semibold text-sm transition-colors"
                  >
                    <span>Review the Strategic Blueprint</span>
                    <ArrowRight className="w-4 h-4 text-[#5CEEFF]" />
                  </Link>
                  <div className="flex flex-wrap items-center justify-center gap-2 text-[11px] font-mono text-zinc-300">
                    <span className="px-2 py-0.5 rounded bg-white/5 border border-white/15">5-day turnaround</span>
                    <span className="px-2 py-0.5 rounded bg-white/5 border border-white/15">Fixed scope</span>
                    <span className="px-2 py-0.5 rounded bg-white/5 border border-white/15">No ongoing contract</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="pt-3 border-t border-white/10 flex flex-wrap items-center justify-between gap-2 text-xs font-mono text-zinc-200">
              <span>Want to inspect AEObility&apos;s own business credentials and third-party visibility ledger?</span>
              <Link href="/brand-facts" className="text-[#5CEEFF] hover:underline font-bold">
                Read AEObility Brand Facts &rarr;
              </Link>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
