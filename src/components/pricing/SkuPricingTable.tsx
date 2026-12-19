import React from 'react';
import {
  TECHNICAL_SPRINT_CATALOG,
  SprintSKU,
  formatAudCurrency,
} from '@/lib/pricing';

export const DEFAULT_MASTER_SKU_ORDER = [
  'BPMICRO',
  'BPSTRAT',
  'AEO-FND-MACRO',
  'AEO-90D-PRGM',
  'SS1MACRO',
  'SS2MACRO',
  'SS3MACRO',
  'SS4MACRO',
  'SS1MICRO1',
  'ONBOARD',
  'CL-INTAKE',
  'CL-REVIEW',
  'CL-ADV',
  'HO-ROADMAP',
  'HOURLY-DEV',
  'ADV-LATTICE',
];

interface SkuPricingTableProps {
  skuCodes?: string[];
  title?: string;
  subtitle?: string;
  showIncGst?: boolean;
  onSelectSku?: (skuCode: string) => void;
}

export function SkuPricingTable({
  skuCodes = DEFAULT_MASTER_SKU_ORDER,
  title = 'Master Technical Sprint & Service Catalogue (AUD)',
  subtitle = 'Single Source of Truth (SSOT) pricing reconciled to Australian GST and commercial governance rules. All figures in AUD.',
  showIncGst = true,
  onSelectSku,
}: SkuPricingTableProps) {
  const rows: SprintSKU[] = skuCodes
    .map((code) => TECHNICAL_SPRINT_CATALOG[code])
    .filter((sku): sku is SprintSKU => Boolean(sku));

  return (
    <div className="space-y-4">
      {(title || subtitle) && (
        <div className="space-y-1.5">
          {title && (
            <h3 className="text-xl sm:text-2xl font-bold text-white font-soehne-breit">
              {title}
            </h3>
          )}
          {subtitle && (
            <p className="text-xs sm:text-sm text-zinc-300 font-serif max-w-3xl leading-relaxed">
              {subtitle}
            </p>
          )}
        </div>
      )}

      <div className="border border-white/15 rounded-2xl overflow-hidden bg-zinc-950/90 shadow-xl">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse text-xs">
            <thead>
              <tr className="bg-white/10 border-b border-white/15 text-zinc-100 uppercase font-mono font-bold">
                <th scope="col" className="p-3.5 whitespace-nowrap">SKU</th>
                <th scope="col" className="p-3.5">Offering &amp; Inclusions</th>
                <th scope="col" className="p-3.5 whitespace-nowrap">Delivery SLA</th>
                <th scope="col" className="p-3.5 text-right whitespace-nowrap">Ex. GST</th>
                {showIncGst && (
                  <th scope="col" className="p-3.5 text-right whitespace-nowrap">Inc. GST</th>
                )}
                <th scope="col" className="p-3.5">Credit &amp; Governance Rule</th>
                {onSelectSku && (
                  <th scope="col" className="p-3.5 text-right whitespace-nowrap">Action</th>
                )}
              </tr>
            </thead>
            <tbody className="divide-y divide-white/10">
              {rows.map((sku) => {
                const isHighlight = sku.code === 'AEO-90D-PRGM' || sku.code === 'BPSTRAT';
                return (
                  <tr
                    key={sku.code}
                    className={
                      isHighlight
                        ? 'bg-[#00E5FF]/[0.05] hover:bg-[#00E5FF]/[0.08] transition-colors'
                        : 'hover:bg-white/[0.03] transition-colors'
                    }
                  >
                    <td className="p-3.5 font-mono font-bold text-[#5CEEFF] whitespace-nowrap align-top">
                      {sku.code}
                    </td>
                    <td className="p-3.5 align-top space-y-1.5 min-w-[220px]">
                      <div className="font-sans font-bold text-white text-xs sm:text-sm">
                        {sku.name}
                      </div>
                      <p className="text-[11px] text-zinc-300 font-serif leading-relaxed">
                        {sku.purpose}
                      </p>
                      <div className="flex flex-wrap gap-1.5 pt-0.5">
                        {sku.inclusionsBonusValueExGst && (
                          <span className="inline-flex items-center px-2 py-0.5 rounded-md bg-emerald-500/15 border border-emerald-400/35 text-emerald-300 font-mono text-[10px] font-bold">
                            {formatAudCurrency(sku.inclusionsBonusValueExGst, {
                              includeTaxSuffix: false,
                              includeAudCode: false,
                            })}{' '}
                            Complimentary Sessions Included ($0.00)
                          </span>
                        )}
                        {sku.appliesBlueprintCredit && sku.netPriceAfterCreditExGst !== undefined && (
                          <span className="inline-flex items-center px-2 py-0.5 rounded-md bg-[#00E5FF]/15 border border-[#00E5FF]/40 text-[#5CEEFF] font-mono text-[10px] font-bold">
                            Net {formatAudCurrency(sku.netPriceAfterCreditExGst, { includeTaxSuffix: false, includeAudCode: false })} after $995 BP Credit
                          </span>
                        )}
                      </div>
                    </td>
                    <td className="p-3.5 font-mono text-zinc-200 whitespace-nowrap align-top">
                      <div>{sku.deliverySla}</div>
                      <div className="text-[10px] text-zinc-400 mt-0.5">{sku.handsOnEffort}</div>
                    </td>
                    <td className="p-3.5 text-right font-mono font-bold text-white whitespace-nowrap align-top">
                      {sku.code === 'AEO-90D-PRGM' ? (
                        <div>
                          <div>$1,980* ex. GST</div>
                          <div className="text-[10px] font-normal text-[#5CEEFF] mt-0.5">
                            ($1,980/mo × 3 · $5,940 gross)
                          </div>
                        </div>
                      ) : (
                        formatAudCurrency(sku.priceExGst, {
                          includeTaxSuffix: false,
                          includeAudCode: false,
                        })
                      )}
                      {sku.onboardingFeeExGst ? (
                        <div className="text-[10px] font-normal text-amber-300 mt-0.5">
                          +${sku.onboardingFeeExGst} setup if standalone
                        </div>
                      ) : null}
                    </td>
                    {showIncGst && (
                      <td className="p-3.5 text-right font-mono text-zinc-300 whitespace-nowrap align-top">
                        {formatAudCurrency(sku.priceIncGst, {
                          includeTaxSuffix: false,
                          includeAudCode: false,
                          roundToZero: sku.priceIncGst % 1 === 0,
                        })}
                      </td>
                    )}
                    <td className="p-3.5 text-[11px] text-zinc-300 font-serif leading-relaxed min-w-[200px] align-top">
                      {sku.creditPolicySummary}
                    </td>
                    {onSelectSku && (
                      <td className="p-3.5 text-right align-top whitespace-nowrap">
                        <button
                          type="button"
                          onClick={() => onSelectSku(sku.code)}
                          className="px-3 py-1.5 rounded-lg bg-white/10 hover:bg-[#00E5FF] text-white hover:text-black font-mono text-[11px] font-bold transition-colors cursor-pointer"
                        >
                          Select
                        </button>
                      </td>
                    )}
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

export default SkuPricingTable;
