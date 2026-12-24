import React from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import Image from 'next/image';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import Breadcrumbs from '@/components/Breadcrumbs';
import SubNavPills from '@/components/navigation/SubNavPills';
import { HUB_SUBNAV_MAPS } from '@/components/navigation/NavData';
import { BRAND_FACTS } from '@/lib/brandFacts';
import { 
  MapPin, 
  Search, 
  ArrowRight, 
  Phone, 
  HelpCircle
} from 'lucide-react';

export const metadata: Metadata = {
  title: "Perth Technical AEO & Local-Entity Implementation | AEObility",
  description: "Technical Answer Engine Optimisation (AEO) and local-entity schema implementation for Perth and Western Australian businesses. Fixed-scope sprints, zero lock-in.",
  alternates: {
    canonical: "https://aeobility.com.au/services/perth/seo-specialist",
  },
  openGraph: {
    title: "Perth Technical AEO & Local-Entity Implementation | AEObility",
    description: "Technical Answer Engine Optimisation (AEO) and local-entity schema implementation for Perth and Western Australian businesses. Fixed-scope sprints, zero lock-in.",
    url: "https://aeobility.com.au/services/perth/seo-specialist",
    siteName: "AEObility",
    locale: "en_AU",
    type: "website",
    images: [
      {
        url: "https://aeobility.com.au/images/about/Profile-Picture-Vinnie.png",
        width: 1200,
        height: 800,
        alt: "Vince Baker - Perth Technical AEO and Local-Entity Implementation Specialist at AEObility.",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Perth Technical AEO & Local-Entity Implementation | AEObility",
    description: "Technical Answer Engine Optimisation (AEO) and local-entity schema implementation for Perth and Western Australian businesses.",
    images: ["https://aeobility.com.au/images/about/Profile-Picture-Vinnie.png"],
  },
  keywords: [
    "technical aeo perth",
    "local entity implementation perth",
    "perth schema markup implementation",
    "generative engine optimisation perth",
    "aeo implementation wa",
    "local entity architecture perth"
  ]
};

export default function PerthSeoSpecialistPage() {
  const suburbs = ["Perth, WA", "Joondalup", "Fremantle", "Mandurah", "Subiaco", "Osborne Park", "Balcatta", "Cannington"];

  const faqs = [
    {
      question: "Why hire a Perth-based freelance SEO specialist instead of an agency?",
      answer: "Working directly with a Perth freelance SEO specialist means direct access to senior technical talent without account manager overhead, bloated monthly retainers, or junior handoffs. You receive transparent fixed-scope deliverables and direct contact with Vince Baker."
    },
    {
      question: "What is the difference between local SEO and Generative Engine Optimisation (GEO)?",
      answer: "Local SEO focuses on ranking your business website and Google Business Profile in local search engine result lists and Google Maps packs. GEO extends local SEO by ensuring AI assistants (ChatGPT, Google AI Overviews, Perplexity) verify your business details and cite your brand when answering local buyer queries."
    },
    {
      question: "What is your 'If I can fix it straight away, no charge' guarantee?",
      answer: "If during our initial diagnostic call or site review we discover a quick technical bug or minor schema error that can be fixed immediately within 15 minutes, Vince will resolve it for free on the spot."
    }
  ];

  const schemaGraph = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": ["LocalBusiness", "ProfessionalService"],
        "@id": "https://aeobility.com.au/services/perth/seo-specialist#hub",
        "name": "AEObility Perth SEO & AEO Specialist Hub",
        "url": "https://aeobility.com.au/services/perth/seo-specialist",
        "telephone": "+61480286282",
        "priceRange": "$$$",
        "address": {
          "@type": "PostalAddress",
          "addressLocality": BRAND_FACTS.principalPlaceOfBusiness.locality,
          "addressRegion": "WA",
          "postalCode": BRAND_FACTS.principalPlaceOfBusiness.postalCode,
          "addressCountry": BRAND_FACTS.principalPlaceOfBusiness.country
        },
        "geo": {
          "@type": "GeoCoordinates",
          "latitude": BRAND_FACTS.principalPlaceOfBusiness.geo.latitude,
          "longitude": BRAND_FACTS.principalPlaceOfBusiness.geo.longitude
        },
        "areaServed": [
          { "@type": "City", "name": "Perth, WA" },
          { "@type": "AdministrativeArea", "name": "Western Australia" },
          { "@type": "City", "name": "Joondalup" },
          { "@type": "City", "name": "Fremantle" },
          { "@type": "City", "name": "Mandurah" },
          { "@type": "City", "name": "Subiaco" }
        ],
        "employee": {
          "@type": "Person",
          "@id": "https://aeobility.com.au/vince-baker#person",
          "name": "Vince Baker",
          "alternateName": ["Vincent Anthony Baker", "Vinnie Baker"],
          "jobTitle": "Lead SEO Specialist & Founder",
          "homeLocation": {
            "@type": "City",
            "@id": "https://www.wikidata.org/wiki/Q3183",
            "name": "Perth, Western Australia",
            "sameAs": "https://en.wikipedia.org/wiki/Perth"
          },
          "workLocation": {
            "@id": "https://aeobility.com.au/services/perth/seo-specialist#hub"
          },
          "worksFor": {
            "@id": "https://aeobility.com.au/#organization"
          },
          "url": "https://aeobility.com.au/vince-baker",
          "sameAs": [
            "https://www.linkedin.com/in/vince-baker/",
            "https://github.com/vinsnt76",
            "https://app.qwoted.com/sources/vince-baker",
            "https://vinniebakeraeoinsights.substack.com/",
            "https://aeobility.com.au/vince-baker",
            "https://aeobility.com.au/about/freelance-seo-consultant-perth"
          ]
        }
      },
      {
        "@type": "FAQPage",
        "@id": "https://aeobility.com.au/services/perth/seo-specialist#faq",
        "mainEntity": faqs.map(f => ({
          "@type": "Question",
          "name": f.question,
          "acceptedAnswer": {
            "@type": "Answer",
            "text": f.answer
          }
        }))
      }
    ]
  };

  return (
    <div className="min-h-screen bg-black text-white flex flex-col font-sans selection:bg-aeo-cyan selection:text-black">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schemaGraph) }}
      />
      
      <Navbar subnavItems={HUB_SUBNAV_MAPS.services} />
      <Breadcrumbs />

      <main className="flex-grow w-full py-12">
        <div className="max-w-[1280px] mx-auto px-5 sm:px-8 lg:px-[80px] space-y-16">
          
          {/* Hero Section */}
          <section className="text-center max-w-4xl mx-auto space-y-6">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/5 border border-white/10 text-xs text-aeo-cyan font-mono font-medium">
              <MapPin className="w-4 h-4 text-aeo-cyan" />
              <span>Perth Technical AEO &amp; Local-Entity Architecture</span>
            </div>

            <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-extrabold tracking-tight leading-tight font-soehne-breit">
              Perth Technical AEO &amp; <span className="text-gradient-aeo">Local-Entity Implementation</span>
            </h1>

            <p className="text-lg sm:text-xl text-cyan-300 font-semibold max-w-3xl mx-auto font-soehne-breit">
              Engineering local entity graphs, JSON-LD schema architecture, and verified citation signals for Western Australian businesses.
            </p>

            <p className="text-base text-zinc-300 font-serif leading-relaxed max-w-3xl mx-auto">
              This implementation hub covers hands-on Schema.org microdata, suburb entity nodes, and Generative Engine Optimisation (GEO) deployments across Perth and WA. Looking for direct 1-on-1 advisory? Work with our <Link href="/about/freelance-seo-consultant-perth" className="text-aeo-cyan hover:underline">Perth freelance SEO consultant</Link>.
            </p>

            {/* Suburb Cluster Badges */}
            <div className="flex flex-wrap items-center justify-center gap-2 pt-2">
              <span className="text-xs font-mono text-zinc-400 mr-2">Coverage Areas:</span>
              {suburbs.map((s, idx) => (
                <span key={idx} className="px-2.5 py-1 rounded-full bg-white/5 border border-white/10 text-[11px] text-zinc-300 font-mono">
                  {s}
                </span>
              ))}
            </div>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
              <Link
                href="/diagnostic"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-gradient-to-r from-aeo-cyan to-aeo-purple text-black font-bold text-sm transition-transform hover:scale-[1.02] shadow-[0_0_20px_rgba(0,205,216,0.4)]"
              >
                <Search className="w-4 h-4 text-black" />
                <span>Run Free Perth SEO Audit</span>
              </Link>
              <a
                href="tel:0480286282"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-zinc-900 border border-white/20 hover:border-cyan-400 text-white font-semibold text-sm transition-all hover:bg-zinc-800"
              >
                <Phone className="w-4 h-4 text-cyan-400" />
                <span>Call 0480 286 282</span>
              </a>
            </div>
          </section>

          {/* Specialist Profile Spotlight */}
          <section className="bg-zinc-950/80 border border-white/10 rounded-2xl p-6 sm:p-8 space-y-6 shadow-2xl">
            <div className="flex flex-col md:flex-row items-start md:items-center gap-6">
              <div className="relative w-24 h-24 rounded-2xl overflow-hidden border-2 border-cyan-500/40 shrink-0">
                <Image
                  src="/images/about/Profile-Picture-Vinnie.png"
                  alt="Vince Baker - Perth SEO Specialist & Founder at AEObility"
                  fill
                  className="object-cover"
                />
              </div>

              <div className="space-y-2 flex-grow">
                <div className="flex flex-wrap items-center gap-2">
                  <h2 className="text-xl sm:text-2xl font-bold text-white font-soehne-breit">Vince Baker</h2>
                  <span className="text-xs text-cyan-400 font-mono bg-cyan-950/60 border border-cyan-500/30 px-2.5 py-0.5 rounded-full">
                    Lead Specialist &amp; Founder
                  </span>
                </div>
                <p className="text-xs sm:text-sm text-zinc-300 font-serif leading-relaxed">
                  Over 15 years of technical marketing experience across digital agencies, automation consulting, and AEO search systems in Perth. Direct, unhedged communication with zero agency fluff.
                </p>
                <div className="pt-2 flex flex-wrap gap-4 text-xs font-mono text-cyan-300">
                  <Link href="/vince-baker" className="hover:underline flex items-center gap-1">
                    <span>View Vince Baker Profile</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                  <Link href="/about/freelance-seo-consultant-perth" className="hover:underline flex items-center gap-1 text-purple-300">
                    <span>View Freelance Consultant Details</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                  <Link href="/services/aeo/local-business" className="hover:underline flex items-center gap-1 text-cyan-300">
                    <span>Local Business AEO System</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                  <Link href="/knowledge-hub/geo" className="hover:underline flex items-center gap-1 text-purple-300">
                    <span>GEO Knowledge Hub</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </div>
            </div>
          </section>

          {/* Core Services Section */}
          <section className="space-y-6 border-t border-white/10 pt-12">
            <div className="space-y-2">
              <h2 className="text-2xl sm:text-3xl font-bold text-white font-soehne-breit">Perth Technical AEO &amp; Local-Entity Deliverables</h2>
              <p className="text-xs sm:text-sm text-zinc-400 font-serif">Fixed-scope schema, entity-graph, and citation-readiness implementations for WA businesses.</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="p-6 bg-zinc-950/80 border border-white/10 rounded-2xl space-y-3">
                <h3 className="text-lg font-bold text-white font-soehne-breit">1. Technical &amp; Local SEO Audits</h3>
                <p className="text-xs text-zinc-300 font-serif leading-relaxed">
                  Identify crawl errors, indexation bottlenecks, slow page load speeds, and missing canonical references holding back your Perth website rankings.
                </p>
              </div>

              <div className="p-6 bg-zinc-950/80 border border-white/10 rounded-2xl space-y-3">
                <h3 className="text-lg font-bold text-white font-soehne-breit">2. Google Maps &amp; Citation Clean-Up</h3>
                <p className="text-xs text-zinc-300 font-serif leading-relaxed">
                  Resolve conflicting business names, addresses, and phone numbers (NAP) across major Australian directories to clear ambiguity for search scrapers.
                </p>
              </div>

              <div className="p-6 bg-zinc-950/80 border border-white/10 rounded-2xl space-y-3">
                <h3 className="text-lg font-bold text-white font-soehne-breit">3. Local Entity Schema Deployment</h3>
                <p className="text-xs text-zinc-300 font-serif leading-relaxed">
                  Deploy valid JSON-LD LocalBusiness, ProfessionalService, and areaServed schemas connecting your physical location to target WA suburbs.
                </p>
              </div>
            </div>
          </section>

          {/* FAQ Section */}
          <section className="border-t border-white/10 pt-12 space-y-6">
            <div className="space-y-2">
              <div className="inline-flex items-center gap-2 text-xs font-mono text-cyan-400 font-bold uppercase">
                <HelpCircle className="w-4 h-4" />
                <span>Frequently Asked Questions</span>
              </div>
              <h2 className="text-2xl sm:text-3xl font-bold text-white font-soehne-breit">Perth SEO FAQ</h2>
            </div>

            <div className="space-y-4 max-w-3xl">
              {faqs.map((faq, idx) => (
                <div key={idx} className="p-5 bg-zinc-950/80 border border-white/10 rounded-xl space-y-2">
                  <h3 className="text-base font-bold text-white font-soehne-breit">{faq.question}</h3>
                  <p className="text-xs sm:text-sm text-zinc-300 font-serif leading-relaxed">{faq.answer}</p>
                </div>
              ))}
            </div>
          </section>

          {/* National Service Endpoints Cross-Link Block */}
          <section className="border-t border-white/10 pt-12 space-y-6">
            <div className="space-y-2">
              <span className="text-xs font-mono text-cyan-400 font-bold uppercase tracking-wider block">
                National &amp; Regional Service Alignment
              </span>
              <h2 className="text-2xl sm:text-3xl font-bold text-white font-soehne-breit">
                Scaling Beyond Perth? Explore National AEO &amp; GEO Services
              </h2>
              <p className="text-xs sm:text-sm text-zinc-300 font-serif leading-relaxed max-w-3xl">
                Whether you are expanding from Western Australia into interstate markets or need multi-location schema engineering, connect directly with our national service hubs.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <Link
                href="/services/ai-search-agency"
                className="group p-6 rounded-2xl bg-zinc-950/80 border border-white/10 hover:border-cyan-400/50 transition-all space-y-2 flex flex-col justify-between"
              >
                <div className="space-y-2">
                  <span className="text-[11px] font-mono uppercase tracking-wider text-cyan-400 font-semibold">
                    National AEO Consultancy
                  </span>
                  <h3 className="text-lg font-bold text-white group-hover:text-cyan-300 transition-colors font-soehne-breit">
                    Dedicated AI Search Agency &amp; AEO Consultancy
                  </h3>
                  <p className="text-xs sm:text-sm text-zinc-300 font-serif leading-relaxed">
                    Fixed-scope AEO architecture, multi-engine citation tracking, and entity graph engineering for Australian businesses nationwide.
                  </p>
                </div>
                <span className="inline-flex items-center gap-1.5 text-xs font-mono font-bold text-aeo-cyan pt-3">
                  <span>Explore AI Search Agency Services</span>
                  <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                </span>
              </Link>

              <Link
                href="/services/geo-marketing"
                className="group p-6 rounded-2xl bg-zinc-950/80 border border-white/10 hover:border-cyan-400/50 transition-all space-y-2 flex flex-col justify-between"
              >
                <div className="space-y-2">
                  <span className="text-[11px] font-mono uppercase tracking-wider text-purple-300 font-semibold">
                    Generative &amp; Local Entity Signals
                  </span>
                  <h3 className="text-lg font-bold text-white group-hover:text-cyan-300 transition-colors font-soehne-breit">
                    Generative Engine Optimisation (GEO) Services
                  </h3>
                  <p className="text-xs sm:text-sm text-zinc-300 font-serif leading-relaxed">
                    Align Google Business Profile facts, GeoCoordinates, and areaServed schema so AI search engines recommend your brand across Australian cities.
                  </p>
                </div>
                <span className="inline-flex items-center gap-1.5 text-xs font-mono font-bold text-aeo-cyan pt-3">
                  <span>Explore GEO Marketing Services</span>
                  <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                </span>
              </Link>

              <Link
                href="/research/ai-agency-recommendations-australia-benchmark"
                className="group p-6 rounded-2xl bg-zinc-950/80 border border-white/10 hover:border-cyan-400/50 transition-all space-y-2 flex flex-col justify-between"
              >
                <div className="space-y-2">
                  <span className="text-[11px] font-mono uppercase tracking-wider text-emerald-400 font-semibold">
                    Original Research · Perth &amp; National Data
                  </span>
                  <h3 className="text-lg font-bold text-white group-hover:text-cyan-300 transition-colors font-soehne-breit">
                    AI Agency Recommendations Australia: 2026 Benchmark
                  </h3>
                  <p className="text-xs sm:text-sm text-zinc-300 font-serif leading-relaxed">
                    120-run study measuring interstate leakage in Perth (70.0% of runs) and across six Australian cities on ChatGPT, Gemini, Perplexity, and Copilot.
                  </p>
                </div>
                <span className="inline-flex items-center gap-1.5 text-xs font-mono font-bold text-aeo-cyan pt-3">
                  <span>Read the 2026 AI Search Benchmark</span>
                  <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                </span>
              </Link>
            </div>
          </section>

        </div>
      </main>

      <Footer />
    </div>
  );
}
