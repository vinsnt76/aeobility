import { MetadataRoute } from 'next';
import { execSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';

type ChangeFreq = NonNullable<MetadataRoute.Sitemap[number]['changeFrequency']>;

interface SitemapRouteConfig {
  route: string;
  changeFrequency: ChangeFreq;
  priority: number;
  extraFiles?: string[];
}

const FALLBACK_LAST_MOD = '2026-12-16T00:00:00.000Z';

function getRouteLastModified(route: string, extraFiles: string[] = []): string {
  const candidates: string[] = [];

  if (route === '') {
    candidates.push('src/app/page.tsx', 'src/components/Hero.tsx', 'src/components/Footer.tsx');
  } else if (route.startsWith('/about/freelance-')) {
    candidates.push('src/app/about/[slug]/page.tsx', 'src/app/about/[slug]/layout.tsx');
  } else {
    const clean = route.replace(/^\//, '');
    candidates.push(`src/app/${clean}/page.tsx`, `src/app/${clean}/layout.tsx`);
  }

  candidates.push(...extraFiles);

  const existing = candidates.filter((rel) => fs.existsSync(path.join(process.cwd(), rel)));
  if (existing.length === 0) {
    return FALLBACK_LAST_MOD;
  }

  try {
    const quoted = existing.map((f) => `"${f}"`).join(' ');
    const iso = execSync(`git log -1 --format=%cI -- ${quoted}`, {
      encoding: 'utf8',
      stdio: ['ignore', 'pipe', 'ignore'],
    }).trim();
    if (iso && !Number.isNaN(Date.parse(iso))) {
      return new Date(iso).toISOString();
    }
  } catch {
    // Graceful fallback when .git history is unavailable in shallow build environments
  }

  return FALLBACK_LAST_MOD;
}

const ROUTES: SitemapRouteConfig[] = [
  { route: '', changeFrequency: 'weekly', priority: 1.0 },
  { route: '/diagnostic', changeFrequency: 'weekly', priority: 0.9 },
  { route: '/brand-facts', changeFrequency: 'weekly', priority: 0.85, extraFiles: ['src/lib/brandFacts.ts'] },
  { route: '/services', changeFrequency: 'weekly', priority: 0.9 },
  { route: '/services/aeo', changeFrequency: 'weekly', priority: 0.8 },
  { route: '/services/ai-search-marketing', changeFrequency: 'weekly', priority: 0.8 },
  { route: '/services/ai-search-marketing/perth', changeFrequency: 'weekly', priority: 0.7, extraFiles: ['src/lib/schema/localMetroAeo.ts'] },
  { route: '/services/ai-search-marketing/melbourne', changeFrequency: 'weekly', priority: 0.7, extraFiles: ['src/lib/schema/localMetroAeo.ts'] },
  { route: '/services/ai-search-marketing/sydney', changeFrequency: 'weekly', priority: 0.7, extraFiles: ['src/lib/schema/localMetroAeo.ts'] },
  { route: '/services/ai-search-marketing/adelaide', changeFrequency: 'weekly', priority: 0.7, extraFiles: ['src/lib/schema/localMetroAeo.ts'] },
  { route: '/services/ai-search-marketing/brisbane', changeFrequency: 'weekly', priority: 0.7, extraFiles: ['src/lib/schema/localMetroAeo.ts'] },
  { route: '/services/geo-marketing', changeFrequency: 'weekly', priority: 0.8, extraFiles: ['src/lib/schema/geoMarketing.ts'] },
  { route: '/services/perth/seo-specialist', changeFrequency: 'weekly', priority: 0.85 },
  { route: '/services/ai-search-agency', changeFrequency: 'weekly', priority: 0.85 },
  { route: '/knowledge-hub/ai-seo-tools', changeFrequency: 'weekly', priority: 0.85 },
  { route: '/knowledge-hub/what-is-aeo', changeFrequency: 'weekly', priority: 0.85 },
  { route: '/services/aeo/definition', changeFrequency: 'weekly', priority: 0.85 },
  { route: '/services/aeo/comparison', changeFrequency: 'weekly', priority: 0.7 },
  { route: '/services/aeo/procedures', changeFrequency: 'weekly', priority: 0.7 },
  { route: '/services/aeo/constraints', changeFrequency: 'weekly', priority: 0.7 },
  { route: '/services/aeo/costs-timing', changeFrequency: 'weekly', priority: 0.7 },
  { route: '/services/aeo/shopify', changeFrequency: 'weekly', priority: 0.7 },
  { route: '/services/aeo/local-business', changeFrequency: 'weekly', priority: 0.7 },
  { route: '/solutions', changeFrequency: 'weekly', priority: 0.8 },
  { route: '/solutions/aeo-blueprint', changeFrequency: 'weekly', priority: 0.8, extraFiles: ['src/lib/schema/aeoBlueprint.ts'] },
  { route: '/solutions/aeo-sprint', changeFrequency: 'weekly', priority: 0.8 },
  { route: '/knowledge-hub', changeFrequency: 'weekly', priority: 0.8 },
  { route: '/knowledge-hub/semantic-seo', changeFrequency: 'weekly', priority: 0.7 },
  { route: '/knowledge-hub/what-is-seo-optimisation', changeFrequency: 'weekly', priority: 0.8 },
  { route: '/knowledge-hub/geo', changeFrequency: 'weekly', priority: 0.7 },
  { route: '/knowledge-hub/aeo', changeFrequency: 'weekly', priority: 0.8 },
  { route: '/knowledge-hub/articles', changeFrequency: 'weekly', priority: 0.8 },
  { route: '/knowledge-hub/guides', changeFrequency: 'weekly', priority: 0.8 },
  { route: '/knowledge-hub/guides/aeo', changeFrequency: 'weekly', priority: 0.7 },
  { route: '/knowledge-hub/tutorials', changeFrequency: 'weekly', priority: 0.8 },
  { route: '/knowledge-hub/tutorials/how-to-audit-and-build-entity-density-for-aeo', changeFrequency: 'weekly', priority: 0.85 },
  { route: '/knowledge-hub/articles/optimising-for-different-ai-search-engines', changeFrequency: 'weekly', priority: 0.85 },
  { route: '/knowledge-hub/articles/competitor-overlap-semantic-dominance-framework', changeFrequency: 'weekly', priority: 0.8 },
  { route: '/knowledge-hub/articles/positional-bias-in-retrieval', changeFrequency: 'weekly', priority: 0.8 },
  { route: '/knowledge-hub/articles/entity-authority-building', changeFrequency: 'weekly', priority: 0.8 },
  { route: '/knowledge-hub/articles/aeo-vs-seo', changeFrequency: 'weekly', priority: 0.7 },
  { route: '/knowledge-hub/articles/retrieval-augmented-generation', changeFrequency: 'weekly', priority: 0.8 },
  { route: '/knowledge-hub/articles/structured-data-query-fan-out', changeFrequency: 'weekly', priority: 0.8 },
  { route: '/knowledge-hub/articles/telemetry-diagnostic-architecture', changeFrequency: 'weekly', priority: 0.8 },
  { route: '/knowledge-hub/articles/how-to-fix-ai-brand-hallucinations-and-evidence-gaps', changeFrequency: 'weekly', priority: 0.85 },
  { route: '/knowledge-hub/articles/machine-legibility-data-provenance', changeFrequency: 'weekly', priority: 0.85 },
  { route: '/knowledge-hub/articles/seo-vs-geo-red-flags', changeFrequency: 'weekly', priority: 0.85 },
  { route: '/knowledge-hub/articles/google-ai-search', changeFrequency: 'weekly', priority: 0.85 },
  { route: '/research/ai-agency-recommendations-australia-benchmark', changeFrequency: 'monthly', priority: 0.9 },
  { route: '/knowledge-hub/case-studies', changeFrequency: 'weekly', priority: 0.8 },
  { route: '/knowledge-hub/case-studies/baby-bento', changeFrequency: 'weekly', priority: 0.8 },
  { route: '/knowledge-hub/case-studies/aeo-geo-blueprint-90-days', changeFrequency: 'weekly', priority: 0.8 },
  { route: '/about', changeFrequency: 'monthly', priority: 0.6 },
  { route: '/about/freelance-digital-specialist-perth', changeFrequency: 'monthly', priority: 0.8 },
  { route: '/about/freelance-seo-consultant-perth', changeFrequency: 'monthly', priority: 0.8 },
  { route: '/about/freelance-google-ads-consultant-perth', changeFrequency: 'monthly', priority: 0.8 },
  { route: '/about/freelance-ai-consultant-perth', changeFrequency: 'monthly', priority: 0.8 },
  { route: '/contact', changeFrequency: 'monthly', priority: 0.5 },
  { route: '/book', changeFrequency: 'monthly', priority: 0.6 },
  { route: '/vince-baker', changeFrequency: 'monthly', priority: 0.6 },
  { route: '/privacy', changeFrequency: 'yearly', priority: 0.3 },
  { route: '/terms', changeFrequency: 'yearly', priority: 0.3 },
  { route: '/docs/api', changeFrequency: 'monthly', priority: 0.7 },
];

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://aeobility.com.au';

  return ROUTES.map(({ route, changeFrequency, priority, extraFiles }) => ({
    url: `${baseUrl}${route}`,
    lastModified: getRouteLastModified(route, extraFiles),
    changeFrequency,
    priority,
  }));
}
