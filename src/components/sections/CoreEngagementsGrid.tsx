import React from 'react';
import Link from 'next/link';
import { ArrowRight, ShieldCheck } from 'lucide-react';
import { PackageSelectLink } from '@/components/sections/PackageSelectLink';
import { PRICING_TIERS, TECHNICAL_SPRINT_CATALOG, formatAudCurrency } from '@/lib/pricing';

function CheckBadge({ color = 'cyan' }: { color?: 'cyan' | 'slate' }) {
  const isCyan = color === 'cyan';
  return (
    <span
      className={`w-4 h-4 rounded-full ${
        isCyan
          ? 'bg-[#00E5FF]/15 border-[#00E5FF]/60 text-[#00E5FF]'
          : 'bg-slate-800/80 border-slate-600/60 text-slate-300'
      } border inline-flex items-center justify-center text-[10px] font-bold shrink-0 mt-0.5 select-none`}
      aria-hidden="true"
    >
      ✓
    </span>
  );
}

export function CoreEngagementsGrid() {
  const bpSku = TECHNICAL_SPRINT_CATALOG['BPSTRAT'];
  const foundation90d = TECHNICAL_SPRINT_CATALOG['AEO-90D-PRGM'];
  const foundationMacro = TECHNICAL_SPRINT_CATALOG['AEO-FND-MACRO'];
  const macroSku = TECHNICAL_SPRINT_CATALOG['SS1MACRO'];

  const tier1 = PRICING_TIERS.find((t) => t.id === 'blueprint') || PRICING_TIERS[0];
  const tier2 = PRICING_TIERS.find((t) => t.id === 'foundation') || PRICING_TIERS[2];
  const tier3 = PRICING_TIERS.find((t) => t.id === 'macro-sprints') || PRICING_TIERS[3];

  return (
    <section aria-labelledby="packages-title" className="w-full bg-[#08090C] py-16 md:py-20 border-t border-[#1E293B]">
      <div className="max-w-7xl mx-auto px-6">
        {/* Section Header */}
        <header className="text-left mb-12 space-y-3">
          <p className="inline-block px-3.5 py-1 rounded-full bg-[#111622] border border-[#1E293B] font-mono text-xs uppercase tracking-wider text-[#00E5FF] font-medium">
            Zero Retainer Lock-In
          </p>
          <h2 id="packages-title" className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-white leading-tight">
            Fixed-Scope Sprints.
          </h2>
          <p className="text-base sm:text-lg text-slate-300 leading-relaxed max-w-[56ch]">
            Work directly with a{' '}
            <Link href="/services/perth/seo-specialist" className="text-[#00E5FF] underline hover:text-cyan-300 font-medium">
              Perth SEO specialist &amp; local AEO consultant
            </Link>{' '}
            to improve your visibility across Google, Maps, and AI search. Every sprint has a clear scope and fixed price.
          </p>
        </header>

        {/* Asymmetric 12-Column Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start pt-4">
          {/* Left Column (lg:col-span-7): Featured Primary Card - Strategic Blueprint (Unified Directional Glassmorphic Edge Refraction) */}
          <div className="lg:col-span-7 p-[1px] rounded-2xl bg-gradient-to-br from-[#00E5FF]/80 via-[#A080FE]/60 to-[#1E293B] shadow-[0_0_32px_rgba(0,229,255,0.08)] transition-all duration-300">
            <article className="flex flex-col justify-between bg-[#111622] rounded-[15px] p-7 sm:p-9 shadow-[inset_0_1px_0_0_rgba(255,255,255,0.08)]">
              <div className="space-y-6">
                {/* Card Header: Eyebrow + 5-DAY SLA Badge, Title & Pricing Block */}
                <header className="space-y-4">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="px-3 py-1 rounded-full bg-[#00E5FF]/10 border border-[#00E5FF]/30 text-[11px] font-mono font-bold text-[#00E5FF] uppercase tracking-wider">
                      DIAGNOSTIC &amp; PLANNING
                    </span>
                    <span className="px-3 py-1 rounded-full bg-[#08090C] border border-[#00E5FF]/40 text-[11px] font-mono font-bold text-[#00E5FF] uppercase tracking-wider">
                      5-DAY SLA
                    </span>
                  </div>

                  <div>
                    <h3 className="text-xl sm:text-2xl font-bold text-white leading-snug tracking-tight">{tier1.name}</h3>
                    <p className="flex items-baseline gap-2 mt-2">
                      <span className="text-3xl sm:text-4xl font-extrabold text-white font-mono">
                        {formatAudCurrency(bpSku.priceExGst, { includeTaxSuffix: false })}
                      </span>
                      <span className="font-mono text-xs text-slate-400 uppercase tracking-wider">EX. GST</span>
                    </p>
                  </div>
                </header>

                {/* Concise Description */}
                <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
                  Uncover the data gaps and code errors stopping Search, Maps, and AI search from recommending you.
                </p>

                {/* 4 Core Deliverables Checklist */}
                <div className="pt-5 border-t border-[#1E293B]">
                  <ul className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs font-sans list-none p-0 m-0">
                    <li className="flex items-start gap-3 p-3.5 rounded-xl bg-[#08090C]/70 border border-[#1E293B]">
                      <CheckBadge color="cyan" />
                      <p className="space-y-1">
                        <strong className="block font-bold text-white text-xs sm:text-sm">Search &amp; AI Visibility Audit</strong>
                        <span className="block text-xs text-slate-400 font-serif leading-snug">Checks how Google, Apple Maps, and AI search systems extract your business details.</span>
                      </p>
                    </li>
                    <li className="flex items-start gap-3 p-3.5 rounded-xl bg-[#08090C]/70 border border-[#1E293B]">
                      <CheckBadge color="cyan" />
                      <p className="space-y-1">
                        <strong className="block font-bold text-white text-xs sm:text-sm">Code &amp; Schema Review</strong>
                        <span className="block text-xs text-slate-400 font-serif leading-snug">Identifies broken structured data, incorrect tags, and indexing errors.</span>
                      </p>
                    </li>
                    <li className="flex items-start gap-3 p-3.5 rounded-xl bg-[#08090C]/70 border border-[#1E293B]">
                      <CheckBadge color="cyan" />
                      <p className="space-y-1">
                        <strong className="block font-bold text-white text-xs sm:text-sm">Prioritised 90-Day Plan</strong>
                        <span className="block text-xs text-slate-400 font-serif leading-snug">An ordered checklist of required technical fixes and page updates.</span>
                      </p>
                    </li>
                    <li className="flex items-start gap-3 p-3.5 rounded-xl bg-[#08090C]/70 border border-[#1E293B]">
                      <CheckBadge color="cyan" />
                      <p className="space-y-1">
                        <strong className="block font-bold text-white text-xs sm:text-sm">45-Minute Review Call</strong>
                        <span className="block text-xs text-slate-400 font-serif leading-snug">A direct walkthrough of findings and next steps with your team.</span>
                      </p>
                    </li>
                  </ul>
                </div>
              </div>

              <div className="pt-6 mt-6 border-t border-[#1E293B]">
                {/* Law of Proximity Risk-Reversal Callout */}
                <div className="bg-[#08090C]/90 border border-[#00E5FF]/30 rounded-xl p-4 mb-6 flex items-start gap-3">
                  <ShieldCheck className="w-5 h-5 text-[#00E5FF] shrink-0 mt-0.5" />
                  <p className="text-xs sm:text-sm text-slate-200 leading-relaxed">
                    <strong className="font-bold text-white">100% Credit Guarantee:</strong> 100% ($995 ex. GST) credited exclusively toward the AEO Foundation 90-Day Managed Program (AEO-90D-PRGM) within 60 calendar days (excludes standalone Macro Sprints).
                  </p>
                </div>

                {/* Unified Dominant Primary CTA (Directional Glassmorphic Gradient Border + Top Specular Highlight) */}
                <div className="p-[1px] rounded-full bg-gradient-to-br from-[#A080FE] via-[#fd799f] to-[#1E293B] shadow-[0_8px_24px_rgba(160,128,254,0.18)]">
                  <PackageSelectLink
                    href={tier1.ctaHref}
                    packageId={bpSku.code}
                    packageName={tier1.name}
                    priceExGst={bpSku.priceExGst}
                    className="group bg-[#141927]/95 hover:bg-[#1B2236] backdrop-blur-md text-white font-semibold text-sm tracking-wide rounded-full w-full py-3.5 px-6 transition-all flex items-center justify-center gap-2 shadow-[inset_0_1px_0_0_rgba(255,255,255,0.12)] cursor-pointer"
                  >
                    <span>Commission Strategic Blueprint</span>
                    <ArrowRight className="w-4 h-4 text-[#A080FE] group-hover:translate-x-1 transition-transform" />
                  </PackageSelectLink>
                </div>
              </div>
            </article>
          </div>

          {/* Right Column (lg:col-span-5): Secondary Stacked Sidebar */}
          <div className="lg:col-span-5 flex flex-col gap-6">
            {/* Secondary Card 1: AEO Foundation: 90-Day Managed Program */}
            <article className="bg-[#0D1117] border border-[#1E293B] rounded-2xl p-6 transition-all duration-300 space-y-4">
              <header className="space-y-2.5">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="px-2.5 py-0.5 rounded-full bg-slate-800/80 border border-slate-700 text-[11px] font-mono font-semibold text-slate-300 uppercase tracking-wider">
                    90-Day Managed Program
                  </span>
                  <span className="font-mono text-xs text-emerald-300 font-semibold uppercase tracking-wider">
                    $1,105 SESSIONS INCLUDED ($0.00)
                  </span>
                </div>

                <div>
                  <h3 className="text-xl sm:text-2xl font-bold text-white leading-snug tracking-tight">{tier2.name}</h3>
                  <p className="flex flex-wrap items-baseline gap-x-2 gap-y-1 mt-1">
                    <span className="text-2xl font-extrabold text-white font-mono">
                      $1,980* ex. GST
                    </span>
                    <span className="font-mono text-xs text-slate-400 uppercase tracking-wider">($1,980/MO × 3) • 90 DAY COMMITMENT • ($4,945 NET AFTER -$995 BP CREDIT)</span>
                  </p>
                </div>
              </header>

              <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
                Governed 3-month rollout across up to 10 pages with 8 priority fixes, 30/60-day retrieval checks, and handover roadmap. Or deploy the standalone 4-week Foundation Macro Sprint ({formatAudCurrency(foundationMacro.priceExGst)}).
              </p>

              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-3 border-t border-[#1E293B] text-xs font-sans list-none p-0 m-0">
                <li className="flex items-center gap-2 text-slate-200">
                  <CheckBadge color="slate" />
                  <span>Structured Data &amp; Schema Graph</span>
                </li>
                <li className="flex items-center gap-2 text-slate-200">
                  <CheckBadge color="slate" />
                  <span>Direct-Answer Content (10 Pages)</span>
                </li>
                <li className="flex items-center gap-2 text-slate-200">
                  <CheckBadge color="slate" />
                  <span>Internal Page Linking Lattice</span>
                </li>
                <li className="flex items-center gap-2 text-slate-200">
                  <CheckBadge color="slate" />
                  <span>Exclusive $995 BP Credit (M3 $985)</span>
                </li>
              </ul>

              <div className="pt-2">
                <PackageSelectLink
                  href={tier2.ctaHref}
                  packageId={foundation90d.code}
                  packageName={tier2.name}
                  priceExGst={foundation90d.priceExGst}
                  className="w-full inline-flex items-center justify-center border border-[#1E293B] hover:border-slate-500 bg-transparent text-slate-200 hover:text-white font-medium py-3 px-5 rounded-xl transition-colors text-xs sm:text-sm cursor-pointer"
                >
                  <span>Start 90-Day Managed Program →</span>
                </PackageSelectLink>
              </div>
            </article>

            {/* Secondary Card 2: AEO Sprints */}
            <article className="bg-[#0D1117] border border-[#1E293B] rounded-2xl p-6 transition-all duration-300 space-y-4">
              <header className="space-y-2.5">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="px-2.5 py-0.5 rounded-full bg-slate-800/80 border border-slate-700 text-[11px] font-mono font-semibold text-slate-300 uppercase tracking-wider">
                    Modular Execution
                  </span>
                  <span className="bg-[#F59E0B]/10 text-[#F59E0B] border border-[#F59E0B]/30 text-xs font-semibold px-2.5 py-0.5 rounded-full font-mono uppercase tracking-wider">
                    $885 SESSIONS INCLUDED ON MACRO
                  </span>
                </div>

                <div>
                  <h3 className="text-xl sm:text-2xl font-bold text-white leading-snug tracking-tight">{tier3.name}</h3>
                  <p className="flex items-baseline gap-1.5 mt-1">
                    <span className="text-2xl font-extrabold text-white font-mono">
                      From $495 AUD
                    </span>
                    <span className="font-mono text-xs text-slate-400">ex. GST</span>
                  </p>
                </div>
              </header>

              <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
                Focused technical work blocks to clear site bottlenecks, expand service pages, and adapt to search updates with zero long-term contracts.
              </p>

              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-3 border-t border-[#1E293B] text-xs font-sans list-none p-0 m-0">
                <li className="flex items-center gap-2 text-slate-200">
                  <CheckBadge color="slate" />
                  <span>Dedicated Monthly Work Focus</span>
                </li>
                <li className="flex items-center gap-2 text-slate-200">
                  <CheckBadge color="slate" />
                  <span>Flexible 30-Day Cycles</span>
                </li>
                <li className="flex items-center gap-2 text-slate-200">
                  <CheckBadge color="slate" />
                  <span>Indexing &amp; Data Verification</span>
                </li>
                <li className="flex items-center gap-2 text-slate-200">
                  <CheckBadge color="slate" />
                  <span>Documentation &amp; Handoff</span>
                </li>
              </ul>

              <div className="pt-2">
                <PackageSelectLink
                  href={tier3.ctaHref}
                  packageId={macroSku.code}
                  packageName={tier3.name}
                  priceExGst={macroSku.priceExGst}
                  className="w-full inline-flex items-center justify-center border border-[#1E293B] hover:border-slate-500 bg-transparent text-slate-200 hover:text-white font-medium py-3 px-5 rounded-xl transition-colors text-xs sm:text-sm cursor-pointer"
                >
                  <span>Explore AEO Sprints →</span>
                </PackageSelectLink>
              </div>
            </article>
          </div>
        </div>
      </div>
    </section>
  );
}

export default CoreEngagementsGrid;

