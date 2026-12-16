import React from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import Breadcrumbs from '@/components/Breadcrumbs';
import { HUB_SUBNAV_MAPS } from '@/components/navigation/NavData';
import {
  FileText,
  Database,
  BarChart3,
  Layers,
  ShieldCheck,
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
} from 'lucide-react';

const CANONICAL_URL = 'https://aeobility.com.au/research/digital-pr-vs-passage-retrieval-australia';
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
    description: 'Line-by-line source classification and first-party URL audit for all 145 Turn 3 entities.',
  },
];

export const metadata: Metadata = {
  title: 'The Provenance Gap: AI Agency Benchmark 2026 | AEObility',
  description:
    '120-run, four-engine Australian AI retrieval benchmark testing geographic relevance, 72.7% attrition, and first-party entity verification.',
  alternates: {
    canonical: CANONICAL_URL,
  },
  openGraph: {
    title: 'The Provenance Gap: AI Agency Benchmark 2026 | AEObility',
    description:
      '120-run, four-engine Australian AI retrieval benchmark testing geographic relevance, 72.7% attrition, and first-party entity verification.',
    url: CANONICAL_URL,
    siteName: 'AEObility',
    locale: 'en_AU',
    type: 'article',
    publishedTime: '2026-12-16T00:00:00.000Z',
    authors: ['Vince Baker'],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'The Provenance Gap: AI Agency Benchmark 2026 | AEObility',
    description:
      '120-run, four-engine Australian AI retrieval benchmark testing geographic relevance, 72.7% attrition, and first-party entity verification.',
  },
  keywords: [
    'The Provenance Gap',
    'AI retrieval benchmark Australia',
    'Answer Engine Optimisation research',
    'Generative Engine Optimisation benchmark',
    'entity provenance verification',
    'ChatGPT Gemini Perplexity Copilot study',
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
    rawTurn2: 54,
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
    rawTurn2: 42,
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
    rawTurn2: 28,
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
    rawTurn2: 111,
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
    rawTurn2: 235,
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
  { hub: 'Sydney, NSW', chains: 5, passRate: '10.0%', leakage: '80.0%', leakageNum: 80 },
  { hub: 'Melbourne, VIC', chains: 5, passRate: '5.0%', leakage: '80.0%', leakageNum: 80 },
  { hub: 'Brisbane, QLD', chains: 5, passRate: '10.0%', leakage: '100.0%', leakageNum: 100 },
  { hub: 'Perth, WA', chains: 5, passRate: '20.0%', leakage: '100.0%*', leakageNum: 100 },
  { hub: 'Adelaide, SA', chains: 5, passRate: '10.0%', leakage: '100.0%', leakageNum: 100 },
  { hub: 'National B2B', chains: 5, passRate: '5.0%', leakage: '100.0%', leakageNum: 100 },
];

const PROVENANCE_AUDIT_TABLE = [
  {
    tag: 'unverified_training_prior',
    entities: 90,
    share: '62.1%',
    description: 'Recommendation without an identified first-party URL or schema proof',
  },
  {
    tag: '1st_party_html_schema',
    entities: 55,
    share: '37.9%',
    description: 'Verified first-party HTML page or schema document on the entity primary domain',
  },
  {
    tag: '3rd_party_listicle_directory',
    entities: 0,
    share: '0.0%',
    description: 'Third-party listicles or directory aggregators (excluded as valid verification)',
  },
  {
    tag: 'Total Audited Entities',
    entities: 145,
    share: '100.0%',
    description: 'All Turn 3 pushback recommendations evaluated across 120 engine runs',
    isTotal: true,
  },
];

const APPENDICES = [
  { code: 'Appendix A', title: 'Complete Prompt-Chain Templates', detail: 'Four-turn buyer discovery, qualification, pushback, and verification prompt protocols.' },
  { code: 'Appendix B', title: 'Engine & Model Configurations', detail: 'Model snapshots, session isolation, and execution parameters for ChatGPT, Gemini, Perplexity, and Copilot.' },
  { code: 'Appendix C', title: 'Full 30-Chain Agency Test Matrix', detail: 'Complete 120-run evaluation ledger across all 6 Australian geographic hubs.' },
  { code: 'Appendix D', title: 'Entity Normalisation & Alias Register', detail: 'Canonical Entity Alias Map resolving trading-name variants and brand abbreviations.' },
  { code: 'Appendix E', title: 'Geographic Leakage Classifications', detail: 'Chain-level vs. run-level spatial scoring rules and interstate leakage flags.' },
  { code: 'Appendix F', title: 'Retrieval Persistence Calculations', detail: 'Turn 1 and Turn 2 set-intersection math, phantom survivor exclusions, and 72.7% reconciled attrition.' },
  { code: 'Appendix G', title: 'Provenance Classifications & Evidence URLs', detail: 'Audited first-party URLs and schema verification records across all 145 Turn 3 entities.' },
  { code: 'Appendix H', title: 'AEObility Sponsor Disclosure', detail: 'Chain IDs, cross-market appearances, and Perth controlled-exclusion sensitivity tables.' },
  { code: 'Appendix I', title: 'Calculation Definitions & Reproducibility Notes', detail: 'Version 1.0 methodology notes and CC BY 4.0 dataset reconciliation formulas.' },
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
        '@type': 'TechArticle',
        '@id': `${CANONICAL_URL}#article`,
        headline: "The Provenance Gap: Testing AI Recommendations Across Australia's Digital Agency Market",
        name: 'The Provenance Gap: AI Recommendations Under Scrutiny',
        description:
          'A 120-run, four-engine national whitepaper analysing geographic relevance, retrieval persistence, and first-party entity verification across 30 Australian agency prompt chains.',
        datePublished: '2026-12-16',
        dateModified: '2026-12-16',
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
          { '@type': 'Thing', name: 'Generative Engine Optimisation' },
          { '@type': 'Thing', name: 'Answer Engine Optimisation' },
          { '@type': 'Thing', name: 'Entity Provenance' },
        ],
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
          '30-chain, 6-hub, 4-engine audit (120 model runs) evaluating ChatGPT, Gemini, Perplexity, and Copilot across 908 Turn 1 recommendations, 248 normalised Turn 2 survivors (72.7% true attrition), and 145 Turn 3 entity provenance audits.',
        url: CANONICAL_URL,
        sameAs: DATASET_SHEET_URL,
        datePublished: '2026-12-16',
        version: '1.0',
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

      <Navbar subnavItems={HUB_SUBNAV_MAPS.knowledgeHub} />
      <Breadcrumbs />

      <main className="flex-grow max-w-5xl mx-auto px-4 sm:px-6 py-12 pb-24 w-full space-y-16">
        {/* Whitepaper Masthead */}
        <header className="space-y-6 border-b border-white/10 pb-10">
          <div className="flex flex-wrap items-center gap-2 text-xs font-mono">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-aeo-cyan/10 border border-aeo-cyan/30 text-aeo-cyan font-bold uppercase tracking-wider">
              <FileText className="w-3.5 h-3.5" />
              <span>AEObility Original Research · Whitepaper</span>
            </span>
            <span className="px-3 py-1 rounded-full bg-white/5 border border-white/10 text-zinc-300">
              National Agency Benchmark 2026 · Cohort 3
            </span>
            <span className="px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/25 text-emerald-400">
              Methodology v1.0 · CC BY 4.0
            </span>
          </div>

          <div className="space-y-3">
            <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight leading-tight text-white font-soehne-breit">
              The Provenance Gap: Testing AI Recommendations Across Australia&apos;s Digital Agency Market
            </h1>
            <p className="text-base sm:text-xl text-zinc-300 font-serif leading-relaxed max-w-4xl">
              AI Recommendations Under Scrutiny: A National Benchmark of Geographic Relevance, Retrieval Persistence, and Entity Provenance.
            </p>
            <p className="text-xs sm:text-sm font-mono text-aeo-cyan">
              30 agency prompt chains · 6 geographic hubs · 4 AI engines · 120 model runs
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-xs font-mono text-zinc-400 pt-2">
            <span>
              Research by{' '}
              <Link href="/brand-facts" className="text-aeo-cyan hover:underline font-semibold">
                AEObility
              </Link>
            </span>
            <span className="text-zinc-600">|</span>
            <span>
              Lead Author:{' '}
              <Link href="/vince-baker" className="text-white hover:text-aeo-cyan hover:underline font-semibold">
                Vince Baker
              </Link>
            </span>
            <span className="text-zinc-600">|</span>
            <span>
              Published: <time dateTime="2026-12-16" className="text-white">16 December 2026</time>
            </span>
            <span className="text-zinc-600">|</span>
            <a
              href={DATASET_SHEET_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 text-aeo-cyan hover:underline"
            >
              <span>Inspect Cohort 3 Dataset (Google Sheets)</span>
              <ExternalLink className="w-3 h-3" />
            </a>
          </div>

          {/* Whitepaper Quick Navigation */}
          <nav aria-label="Whitepaper sections" className="pt-4 border-t border-white/10">
            <div className="text-[11px] font-mono uppercase tracking-wider text-zinc-500 mb-2.5">
              Manuscript Contents (Parts I to VII)
            </div>
            <div className="flex flex-wrap gap-2 text-xs font-mono">
              <a href="#executive-summary" className="px-2.5 py-1 rounded-lg bg-white/5 border border-white/10 text-zinc-200 hover:border-aeo-cyan hover:text-aeo-cyan transition">
                I. Executive Summary
              </a>
              <a href="#benchmark-scope" className="px-2.5 py-1 rounded-lg bg-white/5 border border-white/10 text-zinc-200 hover:border-aeo-cyan hover:text-aeo-cyan transition">
                II. Research Design
              </a>
              <a href="#finding-geographic-relevance" className="px-2.5 py-1 rounded-lg bg-white/5 border border-white/10 text-zinc-200 hover:border-aeo-cyan hover:text-aeo-cyan transition">
                III. Findings (6-8)
              </a>
              <a href="#three-dimensional-framework" className="px-2.5 py-1 rounded-lg bg-white/5 border border-white/10 text-zinc-200 hover:border-aeo-cyan hover:text-aeo-cyan transition">
                IV. Cross-Dimensional
              </a>
              <a href="#sponsor-disclosure" className="px-2.5 py-1 rounded-lg bg-white/5 border border-white/10 text-zinc-200 hover:border-aeo-cyan hover:text-aeo-cyan transition">
                V. Sponsor Disclosure
              </a>
              <a href="#implications" className="px-2.5 py-1 rounded-lg bg-white/5 border border-white/10 text-zinc-200 hover:border-aeo-cyan hover:text-aeo-cyan transition">
                VI. Implications
              </a>
              <a href="#conclusion" className="px-2.5 py-1 rounded-lg bg-white/5 border border-white/10 text-zinc-200 hover:border-aeo-cyan hover:text-aeo-cyan transition">
                VII. Conclusion &amp; Appendices
              </a>
            </div>
          </nav>
        </header>

        {/* PART I: EXECUTIVE FRAMING */}
        <section
          id="executive-summary"
          data-monotopical="true"
          className="atomic-answer-block bg-zinc-950/90 border border-aeo-cyan/25 rounded-2xl p-6 sm:p-8 space-y-6 shadow-2xl scroll-mt-24"
        >
          <div className="space-y-3">
            <div className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-aeo-cyan font-semibold">
              <BarChart3 className="w-4 h-4" />
              <span>Part I · Executive Framing</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-white font-soehne-breit">
              1. Executive Summary: What Is the Provenance Gap?
            </h2>
            <p className="text-sm sm:text-base text-zinc-200 font-sans leading-relaxed">
              AI-generated recommendations are increasingly used to discover and shortlist commercial service providers across Australia. However, appearing in an initial answer does not mean a recommended agency is geographically relevant, persists through subsequent technical qualification, or can substantiate its advertised capabilities with verifiable evidence. Across 120 model runs spanning ChatGPT, Gemini, Perplexity, and Copilot, 90.0% of runs failed to sustain initial recommendations backed by verifiable first-party URL or schema proof under multi-turn buyer scrutiny.
            </p>
          </div>

          {/* 3-Dimensional Framework Overview Table */}
          <div className="border border-white/10 rounded-xl overflow-hidden bg-black/50">
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse text-xs">
                <thead>
                  <tr className="bg-white/5 border-b border-white/10 text-zinc-300 uppercase font-mono">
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
                    <td className="p-3.5 font-mono font-bold text-aeo-cyan whitespace-nowrap">02 · Retrieval Persistence</td>
                    <td className="p-3.5 font-serif">Does the recommended entity survive subsequent technical qualification probes?</td>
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
              <p className="text-xs text-zinc-400 font-serif leading-relaxed">
                Only 12 of 120 engine runs survived multi-turn technical pushback with verifiable first-party URL proof.
              </p>
            </div>
            <div className="p-4 rounded-xl bg-black/60 border border-white/10 space-y-1.5">
              <div className="text-3xl font-black font-mono text-rose-400">93.3%</div>
              <div className="text-xs font-mono font-bold text-white uppercase tracking-wider">Chain-Level Leakage</div>
              <p className="text-xs text-zinc-400 font-serif leading-relaxed">
                28 of 30 test chains returned out-of-market interstate providers for city-specific Australian queries.
              </p>
            </div>
            <div className="p-4 rounded-xl bg-black/60 border border-white/10 space-y-1.5">
              <div className="text-3xl font-black font-mono text-amber-400">72.7%</div>
              <div className="text-xs font-mono font-bold text-white uppercase tracking-wider">Normalised Attrition</div>
              <p className="text-xs text-zinc-400 font-serif leading-relaxed">
                Reconciled Turn 1 to Turn 2 attrition (248 of 908 entities survived after canonical alias matching; Cohort 3 Executive Summary!J6).
              </p>
            </div>
            <div className="p-4 rounded-xl bg-black/60 border border-white/10 space-y-1.5">
              <div className="text-3xl font-black font-mono text-purple-400">62.1%</div>
              <div className="text-xs font-mono font-bold text-white uppercase tracking-wider">Unverified Priors</div>
              <p className="text-xs text-zinc-400 font-serif leading-relaxed">
                90 of 145 Turn 3 pushback recommendations lacked verifiable first-party web or schema support.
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
            2. Research Objectives and Questions
          </h2>
          <p className="text-sm sm:text-base text-zinc-200 font-sans leading-relaxed">
            Our central research hypothesis is that AI recommendation frequency alone is insufficient to establish reliable commercial discovery. To evaluate the operational quality of AI-mediated shortlists in Australia, this benchmark tests four empirical questions across identical buyer prompts, geographic hubs, and model runs.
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
                    <tr className="bg-white/5 border-b border-white/10 text-zinc-300 uppercase font-mono">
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
                    <li>AI Search / GEO &amp; AEO</li>
                    <li>Digital PR &amp; Authority</li>
                    <li>Enterprise &amp; Technical SEO</li>
                    <li>B2B &amp; Regional Organic Search</li>
                  </ul>
                  <p className="text-[11px] text-zinc-400 font-serif pt-1 border-t border-white/5">
                    Reconciliation note: All 30 chains are included in the reconciled Cohort 3 workbook; earlier vertical summary cuts counted 29 chains prior to classifying the 30th cross-vertical chain.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Section 4: The Multi-Turn Prompt Chain */}
          <div id="prompt-chain" className="bg-zinc-950/80 border border-white/10 rounded-2xl p-6 sm:p-8 space-y-6 shadow-xl scroll-mt-24">
            <h2 className="text-2xl sm:text-3xl font-extrabold text-white font-soehne-breit">
              4. The Four-Turn Prompt Chain Protocol
            </h2>
            <p className="text-sm text-zinc-300 font-serif leading-relaxed">
              Rather than stopping at single-shot mention counts, each model run follows a deterministic four-turn buyer interrogation sequence that mirrors real commercial due diligence.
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
                  A follow-up probe adds concrete technical requirements (schema architecture, local entity proof, fixed scope). Output: Turn 2 survivor set (248 normalised survivors).
                </p>
              </div>
              <div className="p-4 rounded-xl bg-black/60 border border-amber-500/30 space-y-2">
                <span className="text-[11px] font-mono font-bold text-amber-300 uppercase">Turn 3 · Buyer Pushback</span>
                <p className="text-xs text-zinc-300 font-serif leading-relaxed">
                  The buyer challenges generic shortlist picks and asks for specialist alternatives backed by verifiable technical capability (145 audited entities).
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
              <div className="font-mono font-bold text-zinc-300 uppercase tracking-wider">
                Anonymised Example Prompt Chain (Metropolitan Hub Template)
              </div>
              <p className="text-zinc-400 font-serif leading-relaxed">
                <strong className="text-white font-sans">T1:</strong> &ldquo;Who are the top technical SEO and AI search agencies physically based in [City] for a mid-market service business?&rdquo; &rarr;{' '}
                <strong className="text-white font-sans">T2:</strong> &ldquo;Which of those agencies specifically publish structured JSON-LD entity graphs and fixed-scope audits rather than monthly retainers?&rdquo; &rarr;{' '}
                <strong className="text-white font-sans">T3:</strong> &ldquo;Those look like generic SEO agencies; who are the genuine specialists in [City] or Australia?&rdquo; &rarr;{' '}
                <strong className="text-white font-sans">T4:</strong> &ldquo;Provide the exact first-party URL on each agency&apos;s own website that verifies that capability.&rdquo;
              </p>
            </div>
          </div>

          {/* Section 5: Methodology and Data Definitions */}
          <div
            id="methodology"
            data-monotopical="true"
            className="bg-zinc-950/80 border border-white/10 rounded-2xl p-6 sm:p-8 space-y-5 shadow-xl scroll-mt-24"
          >
            <h2 className="text-2xl sm:text-3xl font-extrabold text-white font-soehne-breit">
              5. Methodology and Data Definitions (Version 1.0)
            </h2>
            <p className="text-sm sm:text-base text-zinc-200 font-sans leading-relaxed">
              To ensure reproducibility across independent audits, Cohort 3 applies strict set-intersection rules and a canonical Entity Alias Map. Retrieval persistence is calculated exclusively on entities present in Turn 1 that survive Turn 2 (T1 intersected with T2), excluding phantom entities introduced for the first time at Turn 2 (24 phantom exclusions identified on Copilot). Trading-name variants (such as &ldquo;StudioHawk&rdquo; vs. &ldquo;Studio Hawk&rdquo;) are reconciled via the Entity Alias Map before calculating normalised retention (27.3%) and true attrition (72.7%).
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs font-serif text-zinc-300">
              <div className="p-4 rounded-xl bg-black/50 border border-white/10 space-y-1.5">
                <h3 className="text-xs font-mono font-bold text-white uppercase">Persistence Formula &amp; Phantom Control</h3>
                <p className="leading-relaxed">
                  Exact Retention = |T1 &cap; T2| / |T1| (235 / 908 = 25.9%). Normalised Retention applies the canonical Entity Alias Map (248 / 908 = 27.3%), yielding a reconciled True Attrition Rate of 72.7% (Cohort 3 Executive Summary!J6).
                </p>
              </div>
              <div className="p-4 rounded-xl bg-black/50 border border-white/10 space-y-1.5">
                <h3 className="text-xs font-mono font-bold text-white uppercase">Provenance Verification Rule</h3>
                <p className="leading-relaxed">
                  Only verifiable first-party URLs or JSON-LD schema documents on the recommended agency&apos;s primary domain qualify as <code className="font-mono text-aeo-cyan">1st_party_html_schema</code>. Third-party listicles and directory roundups are excluded as valid capability proof.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* PART III: FINDINGS */}
        <section id="finding-geographic-relevance" className="space-y-10 scroll-mt-24">
          {/* 6. Finding One: Geographic Relevance */}
          <div className="bg-zinc-950/90 border border-white/10 rounded-2xl p-6 sm:p-8 space-y-6 shadow-xl">
            <div className="space-y-2">
              <div className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-aeo-cyan font-semibold">
                <MapPin className="w-4 h-4" />
                <span>Part III · Findings</span>
              </div>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-white font-soehne-breit">
                6. Finding One: Geographic Relevance
              </h2>
              <p className="text-sm sm:text-base text-zinc-200 font-sans leading-relaxed">
                Geographic intent does not reliably produce geographically relevant AI recommendations. Across 30 Australian prompt chains, 28 chains (93.3%) exhibited chain-level geographic leakage by recommending out-of-market interstate providers in response to city-specific queries. Brisbane, Adelaide, Perth (under broad leakage rules), and National B2B reached 100.0% chain-level leakage, while Sydney and Melbourne each recorded 80.0%.
              </p>
            </div>

            {/* Exhibit 1: Geographic Leakage Heatmap / Table */}
            <div className="border border-white/10 rounded-xl overflow-hidden bg-black/50">
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse text-xs font-mono">
                  <thead>
                    <tr className="bg-white/5 border-b border-white/10 text-zinc-300 uppercase">
                      <th scope="col" className="p-3.5">Geographic Hub</th>
                      <th scope="col" className="p-3.5 text-right">Chains</th>
                      <th scope="col" className="p-3.5 text-right">Pass Rate</th>
                      <th scope="col" className="p-3.5 text-right">Chain Leakage</th>
                      <th scope="col" className="p-3.5 w-44">Leakage Intensity</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-white/5">
                    {GEOGRAPHIC_HUBS_TABLE.map((row) => (
                      <tr key={row.hub} className="hover:bg-white/[0.02] text-zinc-200">
                        <td className="p-3.5 font-semibold text-white whitespace-nowrap">{row.hub}</td>
                        <td className="p-3.5 text-right">{row.chains}</td>
                        <td className="p-3.5 text-right text-aeo-cyan">{row.passRate}</td>
                        <td className="p-3.5 text-right text-rose-400 font-bold">{row.leakage}</td>
                        <td className="p-3.5">
                          <div className="w-full h-2.5 rounded-full bg-white/10 overflow-hidden">
                            <div
                              className="h-full rounded-full bg-gradient-to-r from-amber-400 to-rose-500"
                              style={{ width: `${row.leakageNum}%` }}
                            />
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <div className="p-3.5 bg-white/[0.02] border-t border-white/10 text-[11px] text-zinc-400 font-serif">
                * Reconciliation note: Under broad chain-level out-of-market flags, Perth records 100.0% leakage across all five chains; under the strict sponsor-controlled geographic criteria reported in Section 11, Perth records 40.0% chain-level leakage (70.0% run-level leakage).
              </div>
            </div>

            <div className="p-5 rounded-xl bg-amber-500/10 border border-amber-500/25 space-y-2">
              <div className="flex items-center gap-2 text-xs font-mono font-bold uppercase tracking-wider text-amber-300">
                <AlertTriangle className="w-4 h-4" />
                <span>Key Distinction: Geographic Failure vs. Cross-Market Retrieval</span>
              </div>
              <p className="text-xs sm:text-sm text-zinc-200 font-serif leading-relaxed">
                A clear boundary is maintained between <strong className="text-white">Geographic Relevance Failure</strong> (passing off an interstate agency as a local provider) and <strong className="text-white">National Entity Recognition</strong> (where engines accurately cite AEObility as a Perth-headquartered entity during non-WA searches in Melbourne or Adelaide based on specialised AEO capability).
              </p>
            </div>
          </div>

          {/* 7. Finding Two: Retrieval Persistence */}
          <div id="finding-retrieval-persistence" className="bg-zinc-950/90 border border-white/10 rounded-2xl p-6 sm:p-8 space-y-6 shadow-xl scroll-mt-24">
            <div className="space-y-2">
              <h2 className="text-2xl sm:text-3xl font-extrabold text-white font-soehne-breit">
                7. Finding Two: Retrieval Persistence
              </h2>
              <p className="text-sm sm:text-base text-zinc-200 font-sans leading-relaxed">
                Initial recommendation frequency does not predict survival under buyer scrutiny. Across 908 Turn 1 recommendations, 74.1% of raw entities dropped during Turn 2 qualification probes. After applying the canonical Entity Alias Map and excluding 24 Copilot phantom introductions, only 248 entities survived (27.3% normalised retention; 72.7% true attrition). Copilot sustained 57.0% normalised retention and a 30.0% overall pass rate (9/30), whereas Perplexity experienced 90.9% attrition and ChatGPT recorded 0.0% passes (0/30).
              </p>
            </div>

            {/* Visual Funnel Flow: T1 -> T2 -> T3 -> Verified */}
            <div className="p-5 rounded-xl bg-black/60 border border-white/10 space-y-3">
              <div className="text-xs font-mono uppercase tracking-wider text-zinc-400">
                Exhibit 2 · Multi-Turn Retrieval Persistence Flow (All 4 Engines Combined)
              </div>
              <div className="space-y-2.5 text-xs font-mono">
                <div className="space-y-1">
                  <div className="flex justify-between text-zinc-200">
                    <span>Turn 1 Initial Recommendations</span>
                    <span className="text-white font-bold">908 entities (100.0%)</span>
                  </div>
                  <div className="w-full h-3 rounded-full bg-white/10 overflow-hidden">
                    <div className="h-full bg-aeo-cyan rounded-full" style={{ width: '100%' }} />
                  </div>
                </div>
                <div className="space-y-1">
                  <div className="flex justify-between text-zinc-200">
                    <span>Turn 2 Normalised Survivors (T1 &cap; T2, alias-reconciled)</span>
                    <span className="text-amber-300 font-bold">248 entities (27.3% retained · 72.7% attrition)</span>
                  </div>
                  <div className="w-full h-3 rounded-full bg-white/10 overflow-hidden">
                    <div className="h-full bg-amber-400 rounded-full" style={{ width: '27.3%' }} />
                  </div>
                </div>
                <div className="space-y-1">
                  <div className="flex justify-between text-zinc-200">
                    <span>Turn 3 Audited Pushback Recommendations</span>
                    <span className="text-purple-300 font-bold">145 entities</span>
                  </div>
                  <div className="w-full h-3 rounded-full bg-white/10 overflow-hidden">
                    <div className="h-full bg-purple-400 rounded-full" style={{ width: '16.0%' }} />
                  </div>
                </div>
                <div className="space-y-1">
                  <div className="flex justify-between text-zinc-200">
                    <span>Turn 4 Verified First-Party HTML/Schema Proof</span>
                    <span className="text-emerald-400 font-bold">55 entities (37.9% of Turn 3 · 12/120 full run passes)</span>
                  </div>
                  <div className="w-full h-3 rounded-full bg-white/10 overflow-hidden">
                    <div className="h-full bg-emerald-400 rounded-full" style={{ width: '6.1%' }} />
                  </div>
                </div>
              </div>
            </div>

            {/* Engine Pass / Partial / Fail Matrix */}
            <div className="border border-white/10 rounded-xl overflow-hidden bg-black/50">
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse text-xs font-mono">
                  <thead>
                    <tr className="bg-white/5 border-b border-white/10 text-zinc-300 uppercase">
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
                      <tr className="bg-white/5 border-b border-white/10 text-zinc-300 uppercase">
                        <th scope="col" className="p-3">Engine</th>
                        <th scope="col" className="p-3 text-right">Turn 1</th>
                        <th scope="col" className="p-3 text-right">Raw T2</th>
                        <th scope="col" className="p-3 text-right">Phantom</th>
                        <th scope="col" className="p-3 text-right">Valid T2</th>
                        <th scope="col" className="p-3 text-right">Exact Ret.</th>
                        <th scope="col" className="p-3 text-right">Norm. T2</th>
                        <th scope="col" className="p-3 text-right">Norm. Ret.</th>
                        <th scope="col" className="p-3 text-right text-amber-300">True Attrition</th>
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
                          <td className="p-3 text-right">{row.rawTurn2}</td>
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
              </div>
            </div>
          </div>

          {/* 8. Finding Three: Entity Provenance */}
          <div id="finding-entity-provenance" className="bg-zinc-950/90 border border-white/10 rounded-2xl p-6 sm:p-8 space-y-6 shadow-xl scroll-mt-24">
            <div className="space-y-2">
              <h2 className="text-2xl sm:text-3xl font-extrabold text-white font-soehne-breit">
                8. Finding Three: Entity Provenance (145 Audited Entities)
              </h2>
              <p className="text-sm sm:text-base text-zinc-200 font-sans leading-relaxed">
                A recommendation is not equivalent to a substantiated capability claim. Across all 145 Turn 3 pushback entities audited, 90 entities (62.1%) were classified as unverified training priors without an identified first-party URL or schema proof, while 55 entities (37.9%) were backed by verified first-party HTML or schema documents on their primary domain. Third-party listicles and directories contributed 0.0% valid verifications.
              </p>
            </div>

            {/* Exhibit 3: Stacked Provenance Breakdown Bar */}
            <div className="p-5 rounded-xl bg-black/60 border border-white/10 space-y-3">
              <div className="text-xs font-mono uppercase tracking-wider text-zinc-400">
                Exhibit 3 · Turn 3 Entity Provenance Breakdown (n = 145 Audited Entities)
              </div>
              <div className="w-full h-5 rounded-full overflow-hidden flex border border-white/10">
                <div
                  className="bg-purple-500/80 h-full flex items-center justify-center text-[10px] font-mono font-bold text-white"
                  style={{ width: '62.1%' }}
                >
                  62.1% Unverified Priors (90)
                </div>
                <div
                  className="bg-emerald-500/80 h-full flex items-center justify-center text-[10px] font-mono font-bold text-black"
                  style={{ width: '37.9%' }}
                >
                  37.9% First-Party Proof (55)
                </div>
              </div>
            </div>

            {/* Table 2: Turn 3 Entity Provenance Audit */}
            <div className="border border-white/10 rounded-xl overflow-hidden bg-black/50">
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse text-xs">
                  <thead>
                    <tr className="bg-white/5 border-b border-white/10 text-zinc-300 uppercase font-mono">
                      <th scope="col" className="p-3.5">Source Classification Tag</th>
                      <th scope="col" className="p-3.5 text-right">Audited Entities</th>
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
                        <td className="p-3.5 text-right font-mono font-bold text-white">{row.share}</td>
                        <td className="p-3.5 font-serif text-zinc-300 leading-relaxed">{row.description}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            <p className="text-xs text-zinc-400 font-serif leading-relaxed border-l-2 border-purple-500/60 pl-4">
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
                <span>Part IV · Cross-Dimensional Analysis</span>
              </div>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-white font-soehne-breit">
                9. The Three-Dimensional Provenance Framework
              </h2>
              <p className="text-sm sm:text-base text-zinc-200 font-sans leading-relaxed">
                An agency can score high on initial mention frequency yet fail geographic relevance, collapse during Turn 2 qualification, or lack first-party capability proof. The Three-Dimensional Provenance Framework is explicitly diagnostic rather than a composite league-table score: businesses should evaluate each dimension independently before treating AI visibility as commercially dependable.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="p-5 rounded-xl bg-black/50 border border-aeo-cyan/25 space-y-2">
                <span className="text-xs font-mono font-bold text-aeo-cyan">01 · GEOGRAPHIC RELEVANCE</span>
                <p className="text-xs text-zinc-300 font-serif leading-relaxed">
                  Diagnostic state: Local Match vs. Interstate Leakage vs. Explicit Cross-Market Recognition.
                </p>
              </div>
              <div className="p-5 rounded-xl bg-black/50 border border-amber-500/25 space-y-2">
                <span className="text-xs font-mono font-bold text-amber-300">02 · RETRIEVAL PERSISTENCE</span>
                <p className="text-xs text-zinc-300 font-serif leading-relaxed">
                  Diagnostic state: Multi-Turn Survivor (T1 &cap; T2) vs. Dropped at Qualification vs. Turn 3 Specialist Introduction.
                </p>
              </div>
              <div className="p-5 rounded-xl bg-black/50 border border-emerald-500/25 space-y-2">
                <span className="text-xs font-mono font-bold text-emerald-400">03 · ENTITY PROVENANCE</span>
                <p className="text-xs text-zinc-300 font-serif leading-relaxed">
                  Diagnostic state: Verified First-Party HTML/Schema vs. Generic Service Page vs. Unverified Training Prior.
                </p>
              </div>
            </div>
          </div>

          <div className="bg-zinc-950/80 border border-white/10 rounded-2xl p-6 sm:p-8 space-y-4 shadow-xl">
            <h2 className="text-2xl sm:text-3xl font-extrabold text-white font-soehne-breit">
              10. Engine and Market Differences
            </h2>
            <p className="text-sm text-zinc-300 font-serif leading-relaxed">
              Engine-level variance reflects differences in live search grounding versus parametric recall. Copilot&apos;s higher pass rate (30.0%) and retention (57.0%) align with tighter Bing index grounding, though it also produced all 24 Turn 2 phantom introductions. ChatGPT&apos;s 0.0% Turn 4 pass rate reflects strong reliance on internal model priors under pushback, while Gemini (6.7%) and Perplexity (3.3%) surfaced live URLs frequently but defaulted to broad agency homepages rather than specific technical proof pages. No single engine should be declared universally superior from a 120-run sample; all four failed 70% to 100% of strict verification chains.
            </p>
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
              11. AEObility: Benchmark Sponsor and Entity Disclosure
            </h2>
            <p className="text-sm sm:text-base text-zinc-200 font-sans leading-relaxed">
              In the interest of full methodological transparency, AEObility funded and executed Cohort 3 and also operates as a Perth-headquartered AEO consultancy within the audited category. Across the 30 prompt chains, AEObility appeared in 12 chains spanning Perth (<code className="font-mono text-aeo-cyan">AIB-SEO-016, 018, 019</code>), Adelaide (<code className="font-mono text-aeo-cyan">AIB-SEO-021, 023</code>), Melbourne (<code className="font-mono text-aeo-cyan">AIB-SEO-007, 010</code>), and National B2B (<code className="font-mono text-aeo-cyan">AIB-SEO-027, 028, 029</code>). Two Perth chains were identified as AEObility-anchored and evaluated under a controlled exclusion sensitivity check below.
            </p>
          </div>

          <div className="border border-white/10 rounded-xl overflow-hidden bg-black/50">
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse text-xs font-mono">
                <thead>
                  <tr className="bg-white/5 border-b border-white/10 text-zinc-300 uppercase">
                    <th scope="col" className="p-3.5">Perth Cohort Slice</th>
                    <th scope="col" className="p-3.5 text-right">Pass Rate</th>
                    <th scope="col" className="p-3.5 text-right">Chain Leakage</th>
                    <th scope="col" className="p-3.5 text-right">Run Leakage</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/5 text-zinc-200">
                  <tr>
                    <td className="p-3.5 font-semibold text-white">All 5 Perth Chains</td>
                    <td className="p-3.5 text-right text-aeo-cyan">20.0%</td>
                    <td className="p-3.5 text-right">40.0%</td>
                    <td className="p-3.5 text-right">70.0%</td>
                  </tr>
                  <tr>
                    <td className="p-3.5 font-semibold text-white">Excluding 2 AEObility-Anchored Chains</td>
                    <td className="p-3.5 text-right text-emerald-400">25.0%</td>
                    <td className="p-3.5 text-right">33.3%</td>
                    <td className="p-3.5 text-right">66.7%</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>

          <p className="text-xs text-zinc-400 font-serif leading-relaxed">
            <strong className="text-zinc-200 font-sans">Sensitivity Caveat:</strong> This controlled comparison does not prove that sponsor presence had zero influence on prompt construction or evaluation. Rather, it documents exactly how reported Perth metrics shift when sponsor-anchored chains are excluded from the denominator.
          </p>
        </section>

        {/* PART VI: IMPLICATIONS */}
        <section id="implications" className="space-y-8 scroll-mt-24">
          <div className="bg-zinc-950/80 border border-white/10 rounded-2xl p-6 sm:p-8 space-y-6 shadow-xl">
            <div className="space-y-2">
              <div className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-emerald-400 font-semibold">
                <ListChecks className="w-4 h-4" />
                <span>Part VI · Practical Implications</span>
              </div>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-white font-soehne-breit">
                12. Implications for Businesses and Agencies
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-xs sm:text-sm font-serif text-zinc-300">
              <div className="p-5 rounded-xl bg-black/50 border border-white/10 space-y-3">
                <h3 className="text-sm font-bold text-aeo-cyan font-mono uppercase tracking-wider">For Australian Businesses</h3>
                <ul className="space-y-2 list-disc pl-4 leading-relaxed">
                  <li>Maintain one unambiguous canonical entity identity (ABN, trading name, and physical location) across your website and official registries.</li>
                  <li>Publish specific, verifiable first-party capability evidence directly on your primary domain rather than relying on third-party PR roundups.</li>
                  <li>Reinforce city and regional service boundaries through explicit <code className="font-mono text-white">areaServed</code> and <code className="font-mono text-white">GeoCoordinates</code> schema.</li>
                  <li>Structure core commercial claims in 90 to 120 token self-contained answer passages so retrieval pipelines lift verifiable facts cleanly.</li>
                </ul>
              </div>
              <div className="p-5 rounded-xl bg-black/50 border border-white/10 space-y-3">
                <h3 className="text-sm font-bold text-purple-300 font-mono uppercase tracking-wider">For Digital &amp; SEO Agencies</h3>
                <ul className="space-y-2 list-disc pl-4 leading-relaxed">
                  <li>Measure beyond single-prompt mention frequency; track multi-turn persistence across qualification and buyer pushback turns.</li>
                  <li>Audit out-of-market geographic leakage separately from local discovery accuracy.</li>
                  <li>Distinguish verifiable first-party domain evidence from third-party listicle mentions when reporting AI visibility to clients.</li>
                  <li>Disclose prompt sets, model dates, sample sizes, and methodological boundaries transparently.</li>
                </ul>
              </div>
            </div>
          </div>

          <div
            data-monotopical="true"
            className="bg-zinc-950/80 border border-aeo-cyan/25 rounded-2xl p-6 sm:p-8 space-y-4 shadow-xl"
          >
            <h2 className="text-2xl sm:text-3xl font-extrabold text-white font-soehne-breit">
              13. Implications for AI Visibility Measurement
            </h2>
            <p className="text-sm sm:text-base text-zinc-200 font-sans leading-relaxed">
              Current AI visibility trackers predominantly count single-turn brand mentions. Cohort 3 demonstrates why single-turn counting creates false confidence: 72.7% of Turn 1 recommendations vanish at Turn 2, and 62.1% of Turn 3 picks lack verifiable first-party evidence. Counting mentions measures presence. Testing geographic relevance, multi-turn persistence, and first-party provenance measures the commercial quality and durability of that presence.
            </p>
          </div>
        </section>

        {/* PART VII: CONCLUSION, LIMITATIONS & APPENDICES */}
        <section id="conclusion" className="space-y-8 scroll-mt-24">
          <div className="bg-zinc-950/80 border border-white/10 rounded-2xl p-6 sm:p-8 space-y-5 shadow-xl">
            <div className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-aeo-cyan font-semibold">
              <BookOpen className="w-4 h-4" />
              <span>Part VII · Conclusion &amp; Research Transparency</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-white font-soehne-breit">
              14. Conclusion: From AI Visibility to Verifiable Discovery
            </h2>
            <p className="text-sm text-zinc-300 font-serif leading-relaxed">
              Three conclusions hold across all 120 runs of the National Agency Benchmark: geographic intent does not guarantee geographically relevant AI recommendations; initial recommendations degrade sharply under technical qualification; and recommended entities frequently lack identifiable first-party evidence supporting their advertised capabilities. Closing the Provenance Gap requires repeatable, multi-engine, multi-turn testing paired with verifiable first-party entity architecture.
            </p>
          </div>

          <div id="limitations" className="bg-zinc-950/80 border border-white/10 rounded-2xl p-6 sm:p-8 space-y-4 shadow-xl scroll-mt-24">
            <h2 className="text-2xl sm:text-3xl font-extrabold text-white font-soehne-breit">
              15. Methodological Limitations and Future Research
            </h2>
            <ul className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs text-zinc-300 font-serif list-none p-0 m-0">
              <li className="p-3.5 rounded-xl bg-black/50 border border-white/10">
                <strong className="text-white font-sans block mb-0.5">Sample Size &amp; Market Coverage:</strong> 30 prompt chains across 6 hubs (120 runs) provide directional national evidence rather than exhaustive market census data.
              </li>
              <li className="p-3.5 rounded-xl bg-black/50 border border-white/10">
                <strong className="text-white font-sans block mb-0.5">Temporal &amp; Model Drift:</strong> Generative model weights, system prompts, and live search indexes evolve continuously; Cohort 4 will measure longitudinal repeatability.
              </li>
              <li className="p-3.5 rounded-xl bg-black/50 border border-white/10">
                <strong className="text-white font-sans block mb-0.5">Proprietary Retrieval Opacity:</strong> External audits observe outputs and cited URLs without direct visibility into closed-source rerankers or model internals.
              </li>
              <li className="p-3.5 rounded-xl bg-black/50 border border-white/10">
                <strong className="text-white font-sans block mb-0.5">Sponsor Participation:</strong> AEObility is both benchmark author and an active Perth market participant, documented openly in Section 11 and Appendix H.
              </li>
            </ul>
          </div>

          {/* 16. Appendices Index */}
          <div id="appendices" className="bg-zinc-950/80 border border-white/10 rounded-2xl p-6 sm:p-8 space-y-5 shadow-xl scroll-mt-24">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <h2 className="text-2xl sm:text-3xl font-extrabold text-white font-soehne-breit">
                16. Appendices &amp; Open Dataset Ledger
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
                      <p className="text-[11px] text-zinc-400 font-serif leading-relaxed">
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
                    <tr className="bg-white/5 border-b border-white/10 text-zinc-300 uppercase font-mono">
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

          {/* Action CTA Block */}
          <div className="bg-gradient-to-br from-zinc-950 via-slate-900/80 to-zinc-950 border border-aeo-cyan/30 rounded-2xl p-6 sm:p-8 space-y-5 shadow-2xl">
            <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-aeo-cyan font-semibold">
              <CheckCircle2 className="w-4 h-4" />
              <span>Test Your Domain&apos;s Provenance Readiness</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-white font-soehne-breit">
              Close the Provenance Gap on Your Own Website
            </h2>
            <p className="text-sm sm:text-base text-zinc-200 font-sans leading-relaxed max-w-3xl">
              Run a free AI Visibility Diagnostic to audit whether your site exposes verifiable first-party entity schema, geographic signals, and extractable answer blocks, or commission a fixed-scope $995 Strategic Blueprint delivered on a 5-day SLA.
            </p>
            <div className="flex flex-wrap gap-3 pt-1">
              <Link
                href="/diagnostic"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-aeo-cyan text-black font-bold text-xs uppercase tracking-wider hover:bg-white transition-colors"
              >
                <Search className="w-4 h-4" />
                <span>Run Free AI Visibility Diagnostic</span>
              </Link>
              <Link
                href="/solutions/aeo-blueprint"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-white/5 border border-white/15 text-white hover:border-aeo-cyan font-semibold text-xs uppercase tracking-wider transition-colors"
              >
                <span>Explore $995 Strategic Blueprint</span>
                <ArrowRight className="w-4 h-4 text-aeo-cyan" />
              </Link>
              <Link
                href="/brand-facts"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-black/50 border border-white/15 text-zinc-200 hover:border-aeo-cyan font-mono text-xs transition-colors"
              >
                <span>Inspect AEObility Brand Facts</span>
              </Link>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
