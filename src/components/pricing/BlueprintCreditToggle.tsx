'use client';

import React, { useState } from 'react';
import { ShieldCheck, Calculator } from 'lucide-react';
import {
  TECHNICAL_SPRINT_CATALOG,
  GOVERNANCE_RULES,
  calculateNetBalance,
  calculateIncGst,
  formatAudCurrency,
} from '@/lib/pricing';

export function BlueprintCreditToggle() {
  const [hasBlueprintCredit, setHasBlueprintCredit] = useState(true);
  const [hasMicroCredit, setHasMicroCredit] = useState(false);

  const bpStrat = TECHNICAL_SPRINT_CATALOG['BPSTRAT'];
  const fndMacro = TECHNICAL_SPRINT_CATALOG['AEO-FND-MACRO'];
  const prgm90d = TECHNICAL_SPRINT_CATALOG['AEO-90D-PRGM'];
  const macroSprint = TECHNICAL_SPRINT_CATALOG['SS1MACRO'];

  const prgmNetExGst = calculateNetBalance(prgm90d.priceExGst, hasBlueprintCredit);
  const prgmNetIncGst = calculateIncGst(prgmNetExGst);
  const month3NetExGst = hasBlueprintCredit ? (prgm90d.month3NetInvoiceExGst ?? 985) : 1980;
  const month3NetGst = Math.round(month3NetExGst * GOVERNANCE_RULES.gstRate * 100) / 100;

  const bpNetExGst = hasMicroCredit
    ? Math.max(0, bpStrat.priceExGst - GOVERNANCE_RULES.microUpgradeCreditAmountExGst)
    : bpStrat.priceExGst;

  return (
    <div className="p-5 sm:p-6 rounded-2xl bg-zinc-950/90 border border-[#00E5FF]/30 space-y-5 shadow-xl">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="space-y-1">
          <div className="inline-flex items-center gap-2 text-xs font-mono font-bold uppercase tracking-wider text-[#5CEEFF]">
            <Calculator className="w-4 h-4" />
            <span>Live Credit &amp; Net GST Calculator (ATO GSTR 2000/19)</span>
          </div>
          <h3 className="text-lg sm:text-xl font-bold text-white font-soehne-breit">
            See How Blueprint &amp; Micro-Blueprint Credits Apply
          </h3>
        </div>

        <div className="flex flex-wrap gap-2.5">
          <button
            type="button"
            onClick={() => setHasBlueprintCredit((prev) => !prev)}
            aria-pressed={hasBlueprintCredit}
            className={`px-3.5 py-2 rounded-xl font-mono text-xs font-bold border transition-all cursor-pointer ${
              hasBlueprintCredit
                ? 'bg-[#00E5FF] text-black border-[#00E5FF]'
                : 'bg-black/60 text-zinc-200 border-white/20 hover:border-[#00E5FF]'
            }`}
          >
            {hasBlueprintCredit ? '✓ $995 BPSTRAT Credit Active (60d)' : 'Apply $995 BPSTRAT Credit'}
          </button>

          <button
            type="button"
            onClick={() => setHasMicroCredit((prev) => !prev)}
            aria-pressed={hasMicroCredit}
            className={`px-3.5 py-2 rounded-xl font-mono text-xs font-bold border transition-all cursor-pointer ${
              hasMicroCredit
                ? 'bg-emerald-400 text-black border-emerald-400'
                : 'bg-black/60 text-zinc-200 border-white/20 hover:border-emerald-400'
            }`}
          >
            {hasMicroCredit ? '✓ $295 BPMICRO Credit Active (30d)' : 'Apply $295 BPMICRO Credit'}
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs">
        {/* Card 1: AEO-90D-PRGM (Exclusively Eligible for $995 Credit) */}
        <div className="p-4 rounded-xl bg-black/70 border border-[#00E5FF]/40 space-y-2">
          <div className="flex items-center justify-between gap-2">
            <span className="font-mono font-bold text-[#5CEEFF]">AEO-90D-PRGM</span>
            <span className="px-2 py-0.5 rounded bg-[#00E5FF]/15 text-[#5CEEFF] font-mono text-[10px] font-bold">
              Exclusive $995 Credit
            </span>
          </div>
          <div className="font-sans font-bold text-white text-sm">
            AEO Foundation: 90-Day Managed Program
          </div>
          <div className="font-mono text-2xl font-extrabold text-white">
            {formatAudCurrency(prgmNetExGst, { includeTaxSuffix: false })}{' '}
            <span className="text-[11px] font-normal text-zinc-300">ex. GST</span>
          </div>
          <p className="text-[11px] text-zinc-300 font-mono">
            Total inc. GST: {formatAudCurrency(prgmNetIncGst, { includeTaxSuffix: false, roundToZero: false })}
          </p>
          <p className="text-[11px] text-zinc-300 font-serif leading-relaxed pt-1 border-t border-white/10">
            Month 3 net invoice: <strong className="text-white">${month3NetExGst} ex. GST</strong> (+ ${month3NetGst.toFixed(2)} GST). Includes $1,105 complimentary setup &amp; advisory sessions ($0.00).
          </p>
        </div>

        {/* Card 2: AEO-FND-MACRO (Standalone) */}
        <div className="p-4 rounded-xl bg-black/60 border border-white/15 space-y-2">
          <div className="flex items-center justify-between gap-2">
            <span className="font-mono font-bold text-emerald-300">AEO-FND-MACRO</span>
            <span className="px-2 py-0.5 rounded bg-white/10 text-zinc-200 font-mono text-[10px] font-bold">
              Standalone (No BP Credit)
            </span>
          </div>
          <div className="font-sans font-bold text-white text-sm">
            AEO Foundation: Macro Sprint (4 Weeks)
          </div>
          <div className="font-mono text-2xl font-extrabold text-white">
            {formatAudCurrency(fndMacro.priceExGst, { includeTaxSuffix: false })}{' '}
            <span className="text-[11px] font-normal text-zinc-300">ex. GST</span>
          </div>
          <p className="text-[11px] text-zinc-300 font-mono">
            Total inc. GST: {formatAudCurrency(fndMacro.priceIncGst, { includeTaxSuffix: false })}
          </p>
          <p className="text-[11px] text-zinc-300 font-serif leading-relaxed pt-1 border-t border-white/10">
            One-time 4-week turnkey deployment across 10 pages. Includes $1,105 complimentary sessions ($0.00). Excluded from 60-day Blueprint credit.
          </p>
        </div>

        {/* Card 3: BPSTRAT / Macro Sprints */}
        <div className="p-4 rounded-xl bg-black/60 border border-white/15 space-y-2">
          <div className="flex items-center justify-between gap-2">
            <span className="font-mono font-bold text-amber-300">BPSTRAT / SS1-SS4</span>
            <span className="px-2 py-0.5 rounded bg-emerald-500/15 text-emerald-300 font-mono text-[10px] font-bold">
              30d $295 Upgrade Eligible
            </span>
          </div>
          <div className="font-sans font-bold text-white text-sm">
            Strategic Blueprint / Pillar Macro Sprints
          </div>
          <div className="font-mono text-2xl font-extrabold text-white">
            {formatAudCurrency(bpNetExGst, { includeTaxSuffix: false })}{' '}
            <span className="text-[11px] font-normal text-zinc-300">BPSTRAT ex. GST</span>
          </div>
          <p className="text-[11px] text-zinc-300 font-mono">
            Macro Sprints (SS1-SS4): {formatAudCurrency(macroSprint.priceExGst, { includeTaxSuffix: false })} ex. GST
          </p>
          <p className="text-[11px] text-zinc-300 font-serif leading-relaxed pt-1 border-t border-white/10">
            Macro Sprints include $885 complimentary setup &amp; sessions ($0.00; excludes CL-INTAKE) and are not eligible for the 60-day $995 Blueprint credit.
          </p>
        </div>
      </div>

      <div className="flex items-start gap-2.5 text-[11px] text-zinc-300 font-serif pt-2 border-t border-white/10">
        <ShieldCheck className="w-4 h-4 text-[#5CEEFF] shrink-0 mt-0.5" />
        <span>
          <strong className="text-white font-sans">Commercial Governance (GOV-01 to GOV-05):</strong> 100% client IP ownership on all custom code and schema. The 60-day $995 Strategic Blueprint credit applies exclusively to AEO-90D-PRGM Month 3, with 10% GST calculated strictly on the net balance due ($985 ex. GST = $98.50 GST).
        </span>
      </div>
    </div>
  );
}

export default BlueprintCreditToggle;
