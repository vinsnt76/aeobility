'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import Breadcrumbs from '@/components/Breadcrumbs';
import SubNavPills from '@/components/navigation/SubNavPills';
import { HUB_SUBNAV_MAPS } from '@/components/navigation/NavData';
import { trackGaEvent } from '@/lib/gtag';
import { 
  CheckCircle2, 
  ArrowRight, 
  Rocket, 
  FileCode, 
  FileText, 
  Layers, 
  ShieldCheck, 
  Calendar, 
  Clock, 
  Code, 
  Info, 
  HelpCircle, 
  ChevronDown, 
  Users,
  Cpu,
  Boxes,
  FileCheck
} from 'lucide-react';
import { TECHNICAL_SPRINT_CATALOG, PRICING_TIERS, GOVERNANCE_RULES, formatAudCurrency } from '@/lib/pricing';

import { getAeoSprintSchemaGraph } from '@/lib/schema/aeoSprint';

export const TECHNICAL_SPRINT_INTERNAL_LINKS = [
  {
    targetSlug: "/services/geo-marketing",
    anchorText: "local business information",
    entityRelation: "http://schema.org/isRelatedTo"
  },
  {
    targetSlug: "/solutions",
    anchorText: "current service pricing",
    entityRelation: "http://schema.org/isRelatedTo"
  },
  {
    targetSlug: "/solutions/aeo-blueprint",
    anchorText: "website visibility audit and 90-day strategic roadmap",
    entityRelation: "http://schema.org/isRelatedTo"
  }
];

export default function AEOSprintPage() {
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);
  const [contactSubmitted, setContactSubmitted] = useState(false);
  const [contactData, setContactData] = useState({
    name: '',
    email: '',
    website: '',
    serviceType: 'schema',
    message: ''
  });

  const bpSku = TECHNICAL_SPRINT_CATALOG['BPSTRAT'];
  const foundationCore = TECHNICAL_SPRINT_CATALOG['AEO-90D-PRGM'];
  const macroSku = TECHNICAL_SPRINT_CATALOG['SS1MACRO'];
  const microSku = TECHNICAL_SPRINT_CATALOG['SS1MICRO1'];

  const toggleFaq = (index: number) => {
    setOpenFaqIndex(openFaqIndex === index ? null : index);
  };

  const selectSprintForForm = (typeKey: string) => {
    setContactData(prev => ({ ...prev, serviceType: typeKey }));
    const formElement = document.getElementById('sprint-contact-form');
    if (formElement) {
      formElement.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleContactSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    trackGaEvent('generate_lead', {
      event_category: 'lead_generation',
      form_id: 'sprint_page_contact_form',
      lead_type: 'sprint_enquiry',
      service_selected: contactData.serviceType,
      value: 1,
    });
    setContactSubmitted(true);
    setTimeout(() => {
      setContactSubmitted(false);
      setContactData({ name: '', email: '', website: '', serviceType: 'schema', message: '' });
    }, 6000);
  };

  const faqs = [
    {
      question: `What is included in a ${formatAudCurrency(microSku.priceExGst, { includeTaxSuffix: false })} Micro-Sprint?`,
      answer: "Each Micro-Sprint addresses one defined page, schema or content priority in a focused half-day unit. Before work begins, we confirm the scope, deliverables and access required for implementation."
    },
    {
      question: "What is the turnaround time for a Technical Sprint?",
      answer: "Most Micro-Sprints are delivered within 3-5 business days once the scope, required access and source information have been confirmed. AEO Foundation is delivered across a four-week period with staged milestones."
    },
    {
      question: "Can my in-house team or developer implement the code?",
      answer: "Yes. Where relevant, we provide the completed schema, content recommendations, implementation notes and handover documentation for your internal team or developer. If preferred, AEObility can implement the agreed work directly."
    },
    {
      question: "How does the Blueprint fee credit apply to AEO Foundation?",
      answer: `If you have completed the Strategic Blueprint and start AEO Foundation: 90-Day Managed Program (AEO-90D-PRGM) within ${GOVERNANCE_RULES.creditWindowDays} calendar days, we apply the full ${formatAudCurrency(bpSku.priceExGst, { includeTaxSuffix: false })} Blueprint fee to your Month 3 invoice (Month 3 net balance: $985 ex. GST). The credit does not apply to standalone Micro-Sprints, Macro Sprints 1-4, or AEO-FND-MACRO.`
    },
    {
      question: "Are there any ongoing retainers or lock-in contracts?",
      answer: "No. Micro-Sprints and AEO Foundation are scoped as individual engagements. Our AEO Sprints operate on 30-day cycles with zero contract lock-in. You receive the agreed deliverables and handover documentation, with any further work discussed separately."
    },
    {
      question: "What access is required to start a sprint?",
      answer: "Depending on the sprint type, we may need temporary CMS or staging access, access to current page content, or business details for schema markup. All access requirements are confirmed before work begins."
    },
    {
      question: "Can I do GEO myself or do I need to hire someone, and what does a good GEO engagement actually include?",
      answer: "You can execute foundational GEO steps in-house by claiming directory profiles, aligning business NAP data, and writing concise answers to customer questions. For technical schema deployment, semantic entity graphs, and passage chunking, specialist sprints offer faster and more reliable implementation. A high-value GEO sprint delivers a multi-platform AI visibility audit, validated JSON-LD schema, atomic content restructuring, directory reconciliation, and 100% client IP ownership with zero ongoing contracts."
    },
    {
      question: "How do I evaluate a GEO agency?",
      answer: "Evaluate prospective agencies based on technical proofs and transparent delivery models. Check if the agency scores highly on objective benchmarks like isitagentready.com and provides machine-readable schema on their own site. Avoid long-term retainers with vague deliverables, and beware of guarantees regarding ChatGPT rankings. Choose partners providing fixed-scope sprints, transparent audit baselines, and complete code handovers."
    },
    {
      question: "What are the top indicators or red flags that a business needs GEO help instead of just SEO?",
      answer: "Warning signs that indicate you need GEO rather than standard SEO include: organic traffic and inquiries dropping despite high search engine rankings due to zero-click AI Overviews; competitors appearing in ChatGPT and Perplexity recommendations while your business is omitted; generative engines outputting inaccurate pricing or outdated contact information; and buyers submitting conversational, constraint-rich prompts that bypass traditional keyword match filters."
    }
  ];

  const microSprints = [
    {
      key: "schema",
      anchorId: "ss1-schema",
      icon: <FileCode className="w-6 h-6 text-aeo-cyan" />,
      title: "Service or Location Schema Sprint",
      code: "SS1",
      price: formatAudCurrency(TECHNICAL_SPRINT_CATALOG['SS1MICRO1'].priceExGst, { includeTaxSuffix: false }),
      priceSub: "ex. GST",
      scope: "One key service or location page",
      description: "Add or improve structured data for one important service or location page, helping search engines and other search tools read your business details with zero ambiguity.",
      techNote: "For technical teams: JSON-LD implementation may include Service, LocalBusiness or FAQPage markup where appropriate.",
      whenToChoose: "Choose this when you need structured data added to a key service or location page."
    },
    {
      key: "content",
      anchorId: "ss2-content",
      icon: <FileText className="w-6 h-6 text-aeo-purple" />,
      title: "Single-Page Content Sprint",
      code: "SS2",
      price: formatAudCurrency(TECHNICAL_SPRINT_CATALOG['SS2MICRO1'].priceExGst, { includeTaxSuffix: false }),
      priceSub: "ex. GST",
      scope: "One priority client-facing page",
      description: "Rewrite one priority page into 90-120 token atomic answer blocks so its services, answers and proof points are readily extracted by LLM scrapers.",
      techNote: "For technical teams: Refactors page copy into clear answer blocks formatted to match customer search questions.",
      whenToChoose: "Choose this when the page content is unclear, incomplete or not answering customer questions well."
    },
    {
      key: "structure",
      anchorId: "ss3-structure",
      icon: <Layers className="w-6 h-6 text-aeo-cyan" />,
      title: "Page Structure & Search Intent Sprint",
      code: "SS3",
      price: formatAudCurrency(TECHNICAL_SPRINT_CATALOG['SS3MICRO1'].priceExGst, { includeTaxSuffix: false }),
      priceSub: "ex. GST",
      scope: "One critical landing page or hub",
      description: "Structure headings, sub-headers and content sections around customer search intent and connect pages with structured internal link lattices.",
      techNote: "For technical teams: Passage structure, semantic relationships, and search-intent mapping.",
      whenToChoose: "Choose this when the page has useful content, but its headings, sections and information hierarchy need restructuring."
    },
    {
      key: "authority",
      anchorId: "ss4-authority",
      icon: <ShieldCheck className="w-6 h-6 text-aeo-purple" />,
      title: "Brand Facts & Citation Clean-Up",
      code: "SS4",
      price: formatAudCurrency(TECHNICAL_SPRINT_CATALOG['SS4MICRO1'].priceExGst, { includeTaxSuffix: false }),
      priceSub: "ex. GST",
      scope: "Core NAP & Brand Facts architecture",
      description: "Review and correct core NAP details across priority local directories, website footers, and deploy machine-readable Brand Facts.",
      techNote: "For technical teams: Citation parity audit, registry verification, and Brand Facts markdown deployment.",
      whenToChoose: "Choose this when search engines have conflicting address, contact, or licensing details for your business."
    }
  ];

  const jsonLdGraph = getAeoSprintSchemaGraph(faqs);

  return (
    <div className="min-h-screen bg-black text-white flex flex-col font-sans selection:bg-aeo-cyan selection:text-black">
      {/* Unified JSON-LD Connected Graph in HTML Head Context */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLdGraph) }}
      />

      <Navbar />
      <SubNavPills items={HUB_SUBNAV_MAPS.solutions} />
      <Breadcrumbs />

      <main className="flex-grow w-full py-12">
        <div className="max-w-5xl mx-auto px-6 space-y-16">

          {/* 1. Hero Block with Clean Featured WebP Image Backdrop & Overlaid CTAs */}
          <section id="hero" className="text-center max-w-4xl mx-auto space-y-6 scroll-mt-24">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/5 border border-white/10 text-xs text-aeo-cyan font-medium">
              <Rocket className="w-4 h-4 text-aeo-cyan" />
              <span>Focused Implementation Sprints</span>
            </div>
            <h1 className="text-4xl sm:text-5xl md:text-6xl font-extrabold tracking-tight leading-tight font-soehne-breit">
              AEO Technical <span className="text-gradient-aeo">Sprints</span>
            </h1>
            <div className="space-y-3 max-w-2xl mx-auto">
              <p className="text-base sm:text-lg text-white/90 font-medium leading-relaxed font-soehne-breit">
                Focused improvements for your website, structured data and priority service pages. Fix one defined issue without committing to a long-term retainer.
              </p>
              <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-3 text-xs sm:text-sm font-mono text-cyan-300 pt-1">
                <span>Micro-Sprints from {formatAudCurrency(microSku.priceExGst)}</span>
                <span className="text-zinc-600">|</span>
                <span>Macro Sprints at {formatAudCurrency(macroSku.priceExGst)} / mo</span>
                <span className="text-zinc-600">|</span>
                <span>AEO Foundation: 90-Day Managed Program ($1,980* ex. GST/mo × 3)</span>
              </div>
            </div>

            {/* Featured 1200x800 WebP Image Hero Banner with Overlaid CTAs */}
            <div className="relative w-full max-w-3xl mx-auto rounded-2xl overflow-hidden border border-cyan-500/30 shadow-[0_0_30px_rgba(6,182,212,0.2)] my-8 group min-h-[360px] sm:min-h-[420px]">
              <Image
                src="/images/solutions/aeo-seo-technical-sprints_AEObilty.webp"
                alt="AEO Technical Sprints and Schema Deployments by AEObility"
                width={1200}
                height={800}
                className="w-full h-[360px] sm:h-[420px] object-cover opacity-80 transition-opacity duration-300 group-hover:opacity-90"
                priority
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black via-zinc-950/60 to-transparent" />

              {/* Overlaid Hero CTAs */}
              <div className="absolute bottom-4 sm:bottom-6 inset-x-4 sm:inset-x-6 z-20 p-4 sm:p-6 rounded-2xl bg-zinc-950/85 border border-white/15 backdrop-blur-md flex flex-col sm:flex-row items-center justify-between gap-4 shadow-2xl">
                <div className="text-left space-y-1">
                  <span className="text-xs font-mono text-cyan-300 font-bold block uppercase tracking-wider">Fix a Single Priority or Build a Foundation</span>
                  <span className="text-xs text-zinc-300 font-serif block">Typical delivery: 3-5 business days from confirmed scope and access.</span>
                </div>
                <div className="flex flex-col sm:flex-row items-center gap-3 w-full sm:w-auto">
                  <button
                    type="button"
                    onClick={() => selectSprintForForm('schema')}
                    className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-gradient-to-r from-aeo-cyan to-aeo-purple text-black font-bold text-xs transition-transform hover:scale-[1.02] shadow-[0_0_15px_rgba(0,205,216,0.4)] cursor-pointer shrink-0"
                  >
                    <Calendar className="w-4 h-4 text-black" />
                    <span>Discuss a Technical Sprint</span>
                  </button>
                  <Link
                    href="/diagnostic"
                    className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-zinc-900/90 border border-white/20 hover:border-cyan-400 text-white font-semibold text-xs transition-all duration-300 hover:bg-zinc-800 cursor-pointer shrink-0"
                  >
                    <span>Run a free visibility scan</span>
                    <ArrowRight className="w-4 h-4 text-cyan-400" />
                  </Link>
                </div>
              </div>
            </div>

            <p className="text-xs text-zinc-400 font-serif">
              For physical service locations and regional trades, view our dedicated <Link href="/services/aeo/local-business" className="text-cyan-400 hover:underline font-medium">Local Business Visibility</Link> sprint guide. Not sure whether you need a single micro-sprint or AEO Foundation? We will help you choose the right starting point.
            </p>
          </section>

          {/* 2. Recommended Decision Strip (Positioned ABOVE Micro-Sprint Catalogue) */}
          <section id="decision-strip" className="bg-zinc-950/80 border border-white/10 rounded-2xl p-6 space-y-3 scroll-mt-24">
            <div className="flex items-center gap-2">
              <HelpCircle className="w-5 h-5 text-cyan-400" />
              <h2 className="text-base font-bold text-white font-soehne-breit">Which option fits your priority?</h2>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs font-serif pt-1">
              <div className="p-4 bg-black/60 border border-white/10 rounded-xl space-y-1">
                <span className="text-cyan-300 font-bold block font-mono">Know exactly what needs fixing?</span>
                <span className="text-zinc-300 block">Choose a Micro-Sprint from {formatAudCurrency(microSku.priceExGst)}.</span>
              </div>
              <div className="p-4 bg-black/60 border border-white/10 rounded-xl space-y-1">
                <span className="text-purple-300 font-bold block font-mono">Need several connected fixes?</span>
                <span className="text-zinc-300 block">
                  Discuss <Link href="/solutions" className="text-purple-400 hover:underline font-medium">AEO Foundation ({formatAudCurrency(foundationCore.priceExGst)})</Link>.
                </span>
              </div>
              <div className="p-4 bg-black/60 border border-white/10 rounded-xl space-y-1">
                <span className="text-cyan-300 font-bold block font-mono">Unsure what is limiting visibility?</span>
                <span className="text-zinc-300 block">
                  <Link href="/solutions/aeo-blueprint" className="text-cyan-400 hover:underline font-medium">Start with a comprehensive website visibility audit and 90-day strategic roadmap</Link> ({formatAudCurrency(bpSku.priceExGst, { includeTaxSuffix: false })} AUD).
                </span>
              </div>
            </div>
          </section>

          {/* 3. Micro-Sprints Catalog Grid (Clean Cards with Individual Contextual CTAs) */}
          <section id="micro-sprints" className="border-t border-white/10 pt-16 space-y-8 scroll-mt-24">
            <div className="text-center max-w-2xl mx-auto space-y-2">
              <h2 className="text-2xl sm:text-3xl font-bold text-white font-soehne-breit">Micro-Sprint Catalogue</h2>
              <p className="text-xs sm:text-sm text-white/60 font-serif">Choose one defined improvement for a priority page, structured data or <Link href="/services/geo-marketing" className="text-cyan-400 hover:underline font-medium">local business information</Link>.</p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {microSprints.map((sprint, idx) => (
                <div id={sprint.anchorId} key={idx} className="bg-zinc-950/80 border border-white/10 p-5 rounded-2xl flex flex-col justify-between space-y-4 hover:border-cyan-500/40 transition-all duration-300 group scroll-mt-24">
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <div className="p-2 bg-black border border-white/10 rounded-xl shrink-0">
                        {sprint.icon}
                      </div>
                      <span className="text-xs font-mono font-bold text-cyan-400 bg-cyan-950/60 border border-cyan-500/30 px-2 py-0.5 rounded">
                        {sprint.code}
                      </span>
                    </div>

                    <div>
                      <h3 className="text-sm font-bold text-white font-soehne-breit leading-snug">{sprint.title}</h3>
                      <div className="text-sm font-bold text-cyan-300 font-mono mt-1">
                        {sprint.price} <span className="text-[10px] text-zinc-400 font-normal">{sprint.priceSub}</span>
                      </div>
                      <span className="text-[10px] text-zinc-400 font-mono block mt-1">Scope: {sprint.scope}</span>
                    </div>

                    <p className="text-xs text-zinc-300 font-serif leading-relaxed pt-1">
                      {sprint.description}
                    </p>

                    <div className="bg-black/50 border border-white/5 p-2 rounded-lg text-[10px] text-zinc-400 font-serif leading-relaxed">
                      <strong className="text-white block mb-0.5">When to choose:</strong>
                      <span>{sprint.whenToChoose}</span>
                    </div>
                  </div>

                  <div className="space-y-2 pt-2 border-t border-white/5">
                    <p className="text-[9px] text-zinc-500 font-mono leading-tight">{sprint.techNote}</p>
                    <button
                      type="button"
                      onClick={() => selectSprintForForm(sprint.key)}
                      className="w-full inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-xl bg-zinc-900 border border-white/15 hover:border-cyan-400 text-white font-bold text-xs transition-all duration-300 hover:bg-zinc-800 cursor-pointer"
                    >
                      <span>Discuss Sprint</span>
                      <ArrowRight className="w-3.5 h-3.5 text-cyan-400" />
                    </button>
                  </div>
                </div>
              ))}
            </div>

            {/* Micro-Sprint Scope & Exclusion Qualification Box */}
            <div className="bg-cyan-950/20 border border-cyan-500/30 rounded-xl p-5 text-xs text-zinc-300 font-serif leading-relaxed space-y-2 shadow-sm">
              <div className="flex items-center gap-2 font-bold text-white text-sm">
                <FileCheck className="w-4 h-4 text-cyan-400" />
                <span>Every Micro-Sprint includes:</span>
              </div>
              <p>
                One agreed priority page or asset, implementation or rewrite work, validation checks, a summary of completed updates, and handover notes. Additional pages, substantial revision cycles or unrelated technical issues are scoped separately. Markup is selected according to the content and entity being described; we do not add schema types that are unsupported by visible page content. Typical delivery: 3-5 business days from confirmed scope and access.
              </p>
            </div>
          </section>

          {/* 4. AEO Foundation Upgrade Block */}
          <section id="foundation" className="bg-gradient-to-r from-zinc-950 via-zinc-900 to-zinc-950 border border-purple-500/30 rounded-2xl p-8 space-y-6 shadow-[0_0_30px_rgba(168,85,247,0.15)] scroll-mt-24">
            <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
              <div className="space-y-4 max-w-2xl">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-purple-950/60 border border-purple-500/30 text-purple-300 text-xs font-mono font-bold">
                  <Boxes className="w-4 h-4 text-purple-400" />
                  <span>Multi-Page Implementation Tier</span>
                </div>
                <h2 className="text-2xl sm:text-3xl font-bold text-white tracking-tight font-soehne-breit">
                  AEO Foundation: 90-Day Managed Program
                </h2>
                <p className="text-xs sm:text-sm text-zinc-300 leading-relaxed font-serif">
                  For businesses that need connected multi-page improvements. Includes full 4-pillar deployment across structured data, atomic page rewrites, internal linking, and Brand Facts directory citation parity across up to {GOVERNANCE_RULES.turnkeyPageLimit} core pages. Complimentary Technical Onboarding and Setup ({formatAudCurrency(TECHNICAL_SPRINT_CATALOG['ONBOARD'].priceExGst, { includeTaxSuffix: false })} value) included.
                </p>

                {/* Prominently Elevated Blueprint Credit Callout Box */}
                <div className="p-4.5 bg-black/70 border border-cyan-500/30 rounded-xl text-xs text-zinc-300 font-serif leading-relaxed space-y-1 shadow-md">
                  <strong className="text-cyan-300 font-mono text-sm block font-bold">Completed the Blueprint?</strong>
                  <p>
                    If you have completed the Strategic Blueprint and book AEO Foundation within {GOVERNANCE_RULES.creditWindowDays} days of handover, we will apply the full {formatAudCurrency(bpSku.priceExGst, { includeTaxSuffix: false })} Blueprint fee to the Foundation work. The credit does not apply to standalone Micro-Sprints and cannot be exchanged for cash. View <Link href="/solutions" className="text-cyan-400 hover:underline font-medium">current service pricing</Link>.
                  </p>
                </div>
              </div>

              <div className="flex flex-col items-start md:items-end justify-between space-y-4 shrink-0 w-full md:w-auto">
                <div className="text-left md:text-right">
                  <span className="text-[11px] font-mono text-purple-300 uppercase tracking-wider block mb-1">
                    Code: AEO-90D-PRGM
                  </span>
                  <span className="text-2xl font-extrabold text-cyan-300 font-mono block">
                    $1,980* ex. GST
                  </span>
                  <span className="text-xs text-zinc-300 font-mono block">
                    ($1,980/mo × 3) | 90 day Commitment
                  </span>
                  <span className="text-[11px] text-cyan-400 font-mono block mt-0.5">
                    ($4,945 Net after -$995 BP Credit)
                  </span>
                </div>
                <button
                  type="button"
                  onClick={() => selectSprintForForm('foundation')}
                  className="w-full md:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-purple-500 hover:bg-purple-400 text-black font-bold text-xs transition-transform hover:scale-[1.02] shadow-[0_0_15px_rgba(168,85,247,0.3)] cursor-pointer"
                >
                  <Calendar className="w-4 h-4 text-black" />
                  <span>Discuss AEO Foundation</span>
                </button>
              </div>
            </div>
          </section>

          {/* 5. "How Sprints Are Deployed" 3-Step Process */}
          <section id="deployment-process" className="border-t border-white/10 pt-16 space-y-8 scroll-mt-24">
            <div className="text-center max-w-2xl mx-auto space-y-2">
              <h2 className="text-2xl sm:text-3xl font-bold text-white font-soehne-breit">Three-Step Deployment Process</h2>
              <p className="text-xs sm:text-sm text-white/60 font-serif">A clear, transparent execution workflow designed for speed and quality.</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="bg-zinc-950/80 border border-white/10 p-6 rounded-2xl space-y-3 text-left relative">
                <span className="text-2xl font-extrabold text-cyan-400 font-mono block">01</span>
                <h3 className="text-base font-bold text-white font-soehne-breit">Scope selection</h3>
                <p className="text-xs text-zinc-400 leading-relaxed font-serif">We clarify and agree on the exact page, schema or content priority before work begins.</p>
              </div>

              <div className="bg-zinc-950/80 border border-white/10 p-6 rounded-2xl space-y-3 text-left relative">
                <span className="text-2xl font-extrabold text-purple-400 font-mono block">02</span>
                <h3 className="text-base font-bold text-white font-soehne-breit">Active implementation</h3>
                <p className="text-xs text-zinc-400 leading-relaxed font-serif">We make the agreed changes to your page or structured data during the scheduled delivery window.</p>
              </div>

              <div className="bg-zinc-950/80 border border-white/10 p-6 rounded-2xl space-y-3 text-left relative">
                <span className="text-2xl font-extrabold text-cyan-400 font-mono block">03</span>
                <h3 className="text-base font-bold text-white font-soehne-breit">Validation and handover</h3>
                <p className="text-xs text-zinc-400 leading-relaxed font-serif">We check the changes, explain what was completed and provide the files or notes your team needs next.</p>
              </div>
            </div>

            {/* Ownership & Handover Statement */}
            <div className="bg-zinc-900/80 border border-white/10 rounded-xl p-5 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-zinc-300 font-serif leading-relaxed">
              <div className="flex items-start gap-3">
                <Code className="w-5 h-5 text-cyan-400 shrink-0 mt-0.5" />
                <div>
                  <strong className="text-white font-semibold block mb-0.5">You own the agreed deliverables</strong>
                  <span>Use the completed work and handover notes with your internal team or developer, or ask AEObility to implement the agreed changes.</span>
                </div>
              </div>
            </div>

            {/* Quality Standards & Reassurance */}
            <div className="bg-zinc-900/80 border border-white/10 rounded-xl p-5 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-zinc-300 font-serif leading-relaxed">
              <div className="flex items-start gap-3">
                <Cpu className="w-5 h-5 text-purple-400 shrink-0 mt-0.5" />
                <div>
                  <strong className="text-white font-semibold block mb-0.5">Built on Core Quality Standards</strong>
                  <span>These sprints follow AEObility’s standards for clear page structure, useful answers and consistent business information. Learn more about our <Link href="/services/aeo/procedures" className="text-cyan-400 hover:underline font-medium">AEO Services & Procedures</Link>.</span>
                </div>
              </div>
            </div>
          </section>

          {/* 6. Full FAQ Accordion Block (All 6 Answers Rendered directly in DOM) */}
          <section id="faq" className="border-t border-white/10 pt-16 space-y-8 scroll-mt-24">
            <div className="text-center max-w-2xl mx-auto space-y-2">
              <h2 className="text-2xl sm:text-3xl font-bold text-white font-soehne-breit">Frequently asked questions</h2>
              <p className="text-xs text-white/60 font-serif">Everything you need to know about AEObility Technical Sprints.</p>
            </div>

            <div className="max-w-3xl mx-auto space-y-3">
              {faqs.map((faq, idx) => {
                const isOpen = openFaqIndex === idx;
                return (
                  <div
                    key={idx}
                    className="bg-zinc-950/80 border border-white/10 rounded-xl overflow-hidden transition-all duration-300"
                  >
                    <button
                      type="button"
                      onClick={() => toggleFaq(idx)}
                      className="w-full p-5 text-left flex items-center justify-between gap-4 cursor-pointer hover:bg-white/[0.02] transition"
                      aria-expanded={isOpen}
                    >
                      <span className="text-sm font-bold text-white">{faq.question}</span>
                      <ChevronDown
                        className={`w-4 h-4 text-cyan-400 transition-transform duration-300 shrink-0 ${
                          isOpen ? 'rotate-180' : ''
                        }`}
                      />
                    </button>
                    <div
                      className={`px-5 pb-5 text-xs text-zinc-300 leading-relaxed border-t border-white/5 pt-3 font-serif transition-all duration-200 ${
                        isOpen ? 'block' : 'hidden'
                      }`}
                    >
                      {faq.answer}
                    </div>
                  </div>
                );
              })}
            </div>
          </section>

          {/* 7. Scalable Team Conversion Block & Direct Contact Form */}
          <section id="sprint-contact-form" className="border-t border-white/10 pt-16 text-center space-y-8 scroll-mt-24">
            <div className="max-w-md mx-auto space-y-4">
              <h2 className="text-3xl font-bold text-white font-soehne-breit">Send Sprint Enquiry</h2>
              <p className="text-sm text-zinc-400 leading-relaxed font-serif">
                Tell us about the specific issue or priority page you want to fix. We will confirm the scope and price before you commit.
              </p>
              <div className="flex items-center justify-center gap-2 text-xs text-zinc-400 font-mono pt-1">
                <Users className="w-4 h-4 text-cyan-400 shrink-0" />
                <span>You will speak with an AEObility specialist. Vince Baker, AEObility’s founder, is available for more complex scopes or strategic questions.</span>
              </div>
            </div>

            {/* Inline Sprint Direct Contact Form */}
            <div className="max-w-xl mx-auto bg-zinc-950/90 border border-white/10 p-6 sm:p-8 rounded-2xl text-left shadow-2xl relative overflow-hidden backdrop-blur-md">
              <div className="absolute top-0 right-0 w-32 h-32 bg-purple-500/5 rounded-full filter blur-2xl -z-10" />
              <div className="flex items-center justify-between gap-4 mb-1.5">
                <h3 className="text-xl font-bold text-white font-soehne-breit">Discuss a Technical Sprint</h3>
                <span className="text-[11px] font-mono text-cyan-300 bg-cyan-950/60 border border-cyan-500/30 px-2.5 py-0.5 rounded">
                  Fixed-Scope Sprint
                </span>
              </div>
              <p className="text-xs text-zinc-400 font-serif mb-6 leading-relaxed">
                Select the option you are considering, or choose &quot;Not sure yet - Help me decide&quot; if you would like help deciding.
              </p>

              {contactSubmitted ? (
                <div className="p-6 bg-cyan-950/40 border border-cyan-500/30 rounded-xl text-center space-y-3 animate-fade-in">
                  <CheckCircle2 className="w-10 h-10 text-cyan-400 mx-auto" />
                  <h4 className="font-bold text-white text-base">Sprint Enquiry Received</h4>
                  <p className="text-xs text-zinc-300 font-serif leading-relaxed">
                    Thank you for reaching out. Our AEObility technical team will review your details and get in touch within 24 business hours.
                  </p>
                </div>
              ) : (
                <form onSubmit={handleContactSubmit} className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-semibold text-zinc-400 mb-1.5" htmlFor="sprint-name">
                        Full Name
                      </label>
                      <input
                        type="text"
                        id="sprint-name"
                        required
                        value={contactData.name}
                        onChange={(e) => setContactData({ ...contactData, name: e.target.value })}
                        className="w-full bg-black/60 border border-white/15 rounded-xl px-4 py-3 text-sm text-white placeholder-zinc-500 focus:outline-none focus:border-cyan-400 transition-colors"
                        placeholder="e.g. Vince Baker"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-zinc-400 mb-1.5" htmlFor="sprint-email">
                        Email Address
                      </label>
                      <input
                        type="email"
                        id="sprint-email"
                        required
                        value={contactData.email}
                        onChange={(e) => setContactData({ ...contactData, email: e.target.value })}
                        className="w-full bg-black/60 border border-white/15 rounded-xl px-4 py-3 text-sm text-white placeholder-zinc-500 focus:outline-none focus:border-cyan-400 transition-colors"
                        placeholder="vince@example.com.au"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-zinc-400 mb-1.5" htmlFor="sprint-service-type">
                      What would you like to discuss?
                    </label>
                    <select
                      id="sprint-service-type"
                      value={contactData.serviceType}
                      onChange={(e) => setContactData({ ...contactData, serviceType: e.target.value })}
                      className="w-full bg-black/60 border border-white/15 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-cyan-400 transition-colors font-medium"
                    >
                      <option value="schema">SS1: Schema Injection ({formatAudCurrency(microSku.priceExGst)})</option>
                      <option value="content">SS2: Atomic Content Rewrite ({formatAudCurrency(microSku.priceExGst)})</option>
                      <option value="structure">SS3: Semantic Lattice ({formatAudCurrency(microSku.priceExGst)})</option>
                      <option value="authority">SS4: Brand Facts & Citations ({formatAudCurrency(microSku.priceExGst)})</option>
                      <option value="macro-sprints">Governed Macro Sprints ({formatAudCurrency(macroSku.priceExGst)} / mo)</option>
                      <option value="foundation">AEO Foundation: 90-Day Managed Program ($1,980* ex. GST/mo × 3 | $4,945 Net after -$995 BP Credit)</option>
                      <option value="unsure">Not sure yet - Help me decide</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-zinc-400 mb-1.5" htmlFor="sprint-website">
                      Website URL (Optional)
                    </label>
                    <input
                      type="text"
                      id="sprint-website"
                      value={contactData.website}
                      onChange={(e) => setContactData({ ...contactData, website: e.target.value })}
                      className="w-full bg-black/60 border border-white/15 rounded-xl px-4 py-3 text-sm text-white placeholder-zinc-500 focus:outline-none focus:border-cyan-400 transition-colors"
                      placeholder="example.com.au"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-zinc-400 mb-1.5" htmlFor="sprint-message">
                      Priority Page or Issue to Address
                    </label>
                    <textarea
                      id="sprint-message"
                      required
                      rows={3}
                      value={contactData.message}
                      onChange={(e) => setContactData({ ...contactData, message: e.target.value })}
                      className="w-full bg-black/60 border border-white/15 rounded-xl px-4 py-3 text-sm text-white placeholder-zinc-500 focus:outline-none focus:border-cyan-400 transition-colors resize-none"
                      placeholder="Tell us about the priority page or issue you want to address..."
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full group flex items-center justify-center gap-2 py-4 px-6 rounded-xl bg-gradient-to-r from-aeo-cyan to-aeo-purple text-black font-bold text-sm hover:opacity-95 transition-all shadow-[0_0_20px_rgba(0,205,216,0.25)] cursor-pointer"
                  >
                    <span>Send Sprint Enquiry</span>
                    <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                  </button>

                  <p className="text-[11px] text-zinc-500 text-center font-serif">
                    Clear scope. Fixed pricing. No lock-in contracts. Your privacy is protected.
                  </p>

                  {/* Direct Consultation Link */}
                  <div className="pt-2 text-center text-xs text-zinc-400 font-serif">
                    <span>Have custom requirements or questions? </span>
                    <Link href="/contact" className="text-cyan-400 hover:underline font-semibold font-sans">
                      Contact us directly &rarr;
                    </Link>
                    <span className="mx-2 text-zinc-600">|</span>
                    <Link href="/book" className="text-purple-300 hover:underline font-semibold font-sans">
                      Book a clarity call &rarr;
                    </Link>
                  </div>
                </form>
              )}
            </div>
          </section>

        </div>
      </main>

      <Footer />
    </div>
  );
}
