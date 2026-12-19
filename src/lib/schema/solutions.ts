/**
 * AEObility Master Solutions & Pricing Overview Schema.org Graph Builder
 * Path: src/lib/schema/solutions.ts
 * Dynamically generated from Single Source of Truth (SSOT) src/lib/pricing.ts
 * Locale: en-AU
 */

import {
  TECHNICAL_SPRINT_CATALOG,
  GOVERNANCE_RULES,
  formatAudCurrency,
} from '@/lib/pricing';

export interface FaqItem {
  question: string;
  answer: string;
}

export const getSolutionsSchemaGraph = (faqs?: FaqItem[]) => {
  const bpStrat = TECHNICAL_SPRINT_CATALOG['BPSTRAT'];
  const foundation90d = TECHNICAL_SPRINT_CATALOG['AEO-90D-PRGM'];
  const foundationMacro = TECHNICAL_SPRINT_CATALOG['AEO-FND-MACRO'];
  const macroSample = TECHNICAL_SPRINT_CATALOG['SS1MACRO'];
  const microSample = TECHNICAL_SPRINT_CATALOG['SS1MICRO1'];

  const graphNodes: Record<string, unknown>[] = [
    {
      "@type": "WebPage",
      "@id": "https://aeobility.com.au/solutions#webpage",
      "url": "https://aeobility.com.au/solutions",
      "name": "Transparent AEO Solutions, Sprints & Pricing | AEObility",
      "description": `Explore transparent pricing models for Australian businesses. Standalone ${formatAudCurrency(bpStrat.priceExGst)} Blueprint audit, fixed-scope micro-sprints from ${formatAudCurrency(microSample.priceExGst)}, macro sprints from ${formatAudCurrency(macroSample.priceExGst)}, AEO Foundation Macro Sprint (${formatAudCurrency(foundationMacro.priceExGst)}), and 90-Day Managed Program (${formatAudCurrency(foundation90d.priceExGst)}).`,
      "inLanguage": "en-AU",
      "isPartOf": {
        "@id": "https://aeobility.com.au/#website"
      },
      "about": {
        "@id": "https://aeobility.com.au/#organization"
      },
      "breadcrumb": {
        "@id": "https://aeobility.com.au/solutions#breadcrumb"
      },
      "mainEntity": {
        "@id": "https://aeobility.com.au/solutions#catalog"
      }
    },
    {
      "@type": "BreadcrumbList",
      "@id": "https://aeobility.com.au/solutions#breadcrumb",
      "itemListElement": [
        {
          "@type": "ListItem",
          "position": 1,
          "name": "Home",
          "item": "https://aeobility.com.au/"
        },
        {
          "@type": "ListItem",
          "position": 2,
          "name": "Solutions",
          "item": "https://aeobility.com.au/solutions"
        }
      ]
    },
    {
      "@type": "OfferCatalog",
      "@id": "https://aeobility.com.au/solutions#catalog",
      "name": "AEObility Master Service Solutions & Pricing Framework",
      "itemListElement": [
        {
          "@type": "Offer",
          "@id": "https://aeobility.com.au/solutions#offer-blueprint",
          "name": bpStrat.name,
          "url": "https://aeobility.com.au/solutions/aeo-blueprint",
          "sku": bpStrat.code,
          "price": bpStrat.priceExGst,
          "priceCurrency": "AUD",
          "priceSpecification": {
            "@type": "UnitPriceSpecification",
            "price": bpStrat.priceExGst,
            "priceCurrency": "AUD",
            "valueAddedTaxIncluded": false,
            "unitText": bpStrat.deliverySla
          },
          "availability": "https://schema.org/InStock",
          "category": "AEO Strategic Diagnostic",
          "description": `${bpStrat.purpose}`,
          "eligibleCustomerType": "Australian SMBs, Allied Health Clinics, and Home Service Trades",
          "seller": {
            "@id": "https://aeobility.com.au/#organization"
          }
        },
        {
          "@type": "Offer",
          "@id": "https://aeobility.com.au/solutions#offer-foundation-macro",
          "name": foundationMacro.name,
          "url": "https://aeobility.com.au/solutions#solutions-foundation",
          "sku": foundationMacro.code,
          "price": foundationMacro.priceExGst,
          "priceCurrency": "AUD",
          "priceSpecification": {
            "@type": "UnitPriceSpecification",
            "price": foundationMacro.priceExGst,
            "priceCurrency": "AUD",
            "valueAddedTaxIncluded": false,
            "unitText": foundationMacro.deliverySla
          },
          "availability": "https://schema.org/InStock",
          "category": "AEO Foundation",
          "description": foundationMacro.purpose,
          "eligibleCustomerType": "Australian SMBs, Allied Health Clinics, and Home Service Trades",
          "seller": {
            "@id": "https://aeobility.com.au/#organization"
          }
        },
        {
          "@type": "Offer",
          "@id": "https://aeobility.com.au/solutions#offer-foundation",
          "name": foundation90d.name,
          "url": "https://aeobility.com.au/solutions#solutions-foundation",
          "sku": foundation90d.code,
          "price": foundation90d.priceExGst,
          "priceCurrency": "AUD",
          "priceSpecification": {
            "@type": "UnitPriceSpecification",
            "price": foundation90d.priceExGst,
            "priceCurrency": "AUD",
            "valueAddedTaxIncluded": false,
            "unitText": foundation90d.deliverySla
          },
          "availability": "https://schema.org/InStock",
          "category": "AEO Foundation",
          "description": foundation90d.purpose,
          "eligibleCustomerType": "Australian SMBs, Allied Health Clinics, and Home Service Trades",
          "seller": {
            "@id": "https://aeobility.com.au/#organization"
          }
        },
        {
          "@type": "Offer",
          "@id": "https://aeobility.com.au/solutions#offer-macro-sprints",
          "name": "AEO Technical Macro Sprints (4-Pillar Bundles)",
          "url": "https://aeobility.com.au/solutions/aeo-sprint",
          "sku": "SS1-SS4-MACRO",
          "price": macroSample.priceExGst,
          "priceCurrency": "AUD",
          "priceSpecification": {
            "@type": "UnitPriceSpecification",
            "price": macroSample.priceExGst,
            "priceCurrency": "AUD",
            "valueAddedTaxIncluded": false,
            "unitText": macroSample.deliverySla
          },
          "availability": "https://schema.org/InStock",
          "category": "AEO Technical Macro-Sprint",
          "description": `Fixed-scope 10-day macro sprints (${formatAudCurrency(macroSample.priceExGst)} each) bundling 4 micro-sprints across Identity & Schema, Answer Architecture, Semantic Lattice, or Brand Facts & Trust. Includes complimentary Technical Onboarding ($250 value).`,
          "eligibleCustomerType": "Australian SMBs, Allied Health Clinics, and Home Service Trades",
          "seller": {
            "@id": "https://aeobility.com.au/#organization"
          }
        },
        {
          "@type": "Offer",
          "@id": "https://aeobility.com.au/solutions#offer-micro-sprints",
          "name": "AEO Technical Micro-Sprints",
          "url": "https://aeobility.com.au/solutions/aeo-sprint",
          "sku": "SS1-SS4-MICRO",
          "price": microSample.priceExGst,
          "priceCurrency": "AUD",
          "priceSpecification": {
            "@type": "UnitPriceSpecification",
            "price": microSample.priceExGst,
            "priceCurrency": "AUD",
            "valueAddedTaxIncluded": false,
            "unitText": microSample.deliverySla
          },
          "availability": "https://schema.org/InStock",
          "category": "AEO Technical Micro-Sprint",
          "description": `Modular half-day micro-sprints (${formatAudCurrency(microSample.priceExGst)} each) targeting a single agreed priority: schema injection, atomic page rewrites, internal link lattice, or citation standardisation.`,
          "eligibleCustomerType": "Australian SMBs, Allied Health Clinics, and Home Service Trades",
          "seller": {
            "@id": "https://aeobility.com.au/#organization"
          }
        }
      ]
    }
  ];

  if (faqs && faqs.length > 0) {
    graphNodes.push({
      "@type": "FAQPage",
      "@id": "https://aeobility.com.au/solutions#faq-solutions",
      "mainEntity": faqs.map(f => ({
        "@type": "Question",
        "name": f.question,
        "acceptedAnswer": {
          "@type": "Answer",
          "text": f.answer
        }
      }))
    });
  }

  return {
    "@context": "https://schema.org",
    "@graph": graphNodes
  };
};
