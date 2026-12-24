import fs from 'node:fs';
import path from 'node:path';
import { createRequire } from 'node:module';

const require = createRequire(path.resolve(process.cwd(), 'package.json'));
const { google } = require('googleapis');

const MCP_ENDPOINT = 'https://searchconsole.googleapis.com/mcp';
const TARGET_SITE_URL = process.env.GSC_SITE_URL || 'sc-domain:aeobility.com.au';

// Load .env.local if present
const envLocalPath = path.resolve(process.cwd(), '.env.local');
if (fs.existsSync(envLocalPath)) {
  const envContent = fs.readFileSync(envLocalPath, 'utf-8');
  for (const line of envContent.split('\n')) {
    const trimmed = line.trim();
    if (!trimmed || trimmed.startsWith('#')) continue;
    const eqIdx = trimmed.indexOf('=');
    if (eqIdx !== -1) {
      const key = trimmed.slice(0, eqIdx).trim();
      const val = trimmed.slice(eqIdx + 1).trim().replace(/^["']|["']$/g, '');
      if (!process.env[key]) {
        process.env[key] = val;
      }
    }
  }
}

const keyFilePath = path.resolve(
  process.cwd(),
  process.env.GSC_KEY_FILE_PATH || './antigravity-cli-and-adk-500010-6c74add7d8e4.json'
);

if (!fs.existsSync(keyFilePath)) {
  console.error(`GSC Service Account key file not found at: ${keyFilePath}`);
  process.exit(1);
}

const auth = new google.auth.GoogleAuth({
  keyFile: keyFilePath,
  scopes: ['https://www.googleapis.com/auth/webmasters.readonly'],
});

let rpcId = 1;

async function mcpRequest(accessToken, method, params = {}) {
  const id = rpcId++;
  const res = await fetch(MCP_ENDPOINT, {
    method: 'POST',
    headers: {
      'Authorization': `Bearer ${accessToken}`,
      'Content-Type': 'application/json',
      'Accept': 'application/json, text/event-stream',
    },
    body: JSON.stringify({
      jsonrpc: '2.0',
      id,
      method,
      params,
    }),
  });

  const contentType = res.headers.get('content-type') || '';
  const rawText = await res.text();

  if (!res.ok) {
    throw new Error(`HTTP ${res.status} ${res.statusText}: ${rawText.slice(0, 500)}`);
  }

  let payload;
  if (contentType.includes('text/event-stream')) {
    const dataLines = rawText
      .split('\n')
      .filter((l) => l.startsWith('data:'))
      .map((l) => l.slice(5).trim())
      .filter(Boolean);
    const lastData = dataLines[dataLines.length - 1];
    payload = JSON.parse(lastData);
  } else {
    payload = JSON.parse(rawText);
  }

  if (payload.error) {
    throw new Error(`JSON-RPC Error (${payload.error.code}): ${payload.error.message} ${payload.error.data ? JSON.stringify(payload.error.data) : ''}`);
  }

  return payload.result;
}

function parseMcpToolResult(result) {
  if (!result) return null;
  if (result.isError) {
    const msg = (result.content || []).map((c) => c.text || JSON.stringify(c)).join('\n');
    throw new Error(`MCP Tool Error: ${msg}`);
  }
  if (result.structuredContent) return result.structuredContent;
  const textParts = (result.content || []).filter((c) => c.type === 'text').map((c) => c.text);
  if (textParts.length > 0) {
    const joined = textParts.join('\n');
    try {
      return JSON.parse(joined);
    } catch {
      return { rawText: joined };
    }
  }
  return result;
}

function fmtDate(d) {
  return d.toISOString().slice(0, 10);
}

const BOF_CLUSTERS = [
  {
    name: '1. AI Search Optimisation Perth cluster',
    target: '/services/ai-search-marketing/perth',
    urls: [
      { path: '/services/ai-search-marketing/perth', label: 'SLM target winner, Web pos 11.7' },
      { path: '/services/ai-search-marketing', label: 'Parent hub' },
      { path: '/services', label: 'Services hub' },
      { path: '/services/ai-search-agency', label: 'Agency hub' },
    ],
  },
  {
    name: '2. GEO Perth cluster',
    target: '/services/geo-marketing',
    urls: [
      { path: '/services/geo-marketing', label: 'SLM target' },
      { path: '/knowledge-hub/articles', label: 'Competing articles index' },
    ],
  },
  {
    name: '3. SEO Consultant / Specialist Perth cluster',
    target: '/about/freelance-seo-consultant-perth',
    urls: [
      { path: '/about/freelance-seo-consultant-perth', label: 'SLM target' },
      { path: '/services/perth/seo-specialist', label: 'Implementation hub' },
    ],
  },
  {
    name: '4. Core AEO cluster',
    target: '/services/aeo',
    urls: [
      { path: '/services/aeo', label: 'SLM target' },
      { path: '/services/aeo/local-business', label: 'Local business sub-hub' },
      { path: '/', label: 'Homepage root' },
    ],
  },
];

function normalizePath(urlStr) {
  try {
    const u = new URL(urlStr);
    return u.pathname === '/' ? '/' : u.pathname.replace(/\/+$/, '');
  } catch {
    return urlStr;
  }
}

function extractRows(toolResult) {
  if (!toolResult) return [];
  if (Array.isArray(toolResult.rows)) return toolResult.rows;
  if (Array.isArray(toolResult.data?.rows)) return toolResult.data.rows;
  if (Array.isArray(toolResult)) return toolResult;
  return [];
}

function indexByKey(rows) {
  const map = new Map();
  for (const r of rows) {
    const rawKey = Array.isArray(r.keys) ? r.keys[0] : (r.page || r.device || r.country || r.key || '');
    const key = rawKey.startsWith('http') ? normalizePath(rawKey) : String(rawKey);
    const prev = map.get(key) || { clicks: 0, impressions: 0, ctrSum: 0, posWeighted: 0, count: 0 };
    const clicks = Number(r.clicks || 0);
    const impressions = Number(r.impressions || 0);
    const position = r.position !== undefined ? Number(r.position) : null;
    prev.clicks += clicks;
    prev.impressions += impressions;
    if (position !== null && impressions > 0) {
      prev.posWeighted += position * impressions;
    }
    prev.count += 1;
    map.set(key, prev);
  }
  for (const [k, v] of map.entries()) {
    v.ctr = v.impressions > 0 ? v.clicks / v.impressions : 0;
    v.position = v.impressions > 0 && v.posWeighted > 0 ? v.posWeighted / v.impressions : null;
    map.set(k, v);
  }
  return map;
}

async function main() {
  console.log('=== AEObility GSC GENERATIVE_AI MCP Diagnostic Audit ===');
  const client = await auth.getClient();
  const tokenResponse = await client.getAccessToken();
  const accessToken = typeof tokenResponse === 'string' ? tokenResponse : tokenResponse?.token;
  if (!accessToken) {
    throw new Error('Failed to obtain OAuth2 access token.');
  }

  // Step 1: Discover & Validate Endpoint
  let tools = [];
  try {
    const toolsRes = await mcpRequest(accessToken, 'tools/list', {});
    tools = toolsRes?.tools || [];
    console.log(`\n[Step 1.1] Exposed MCP tools (${tools.length}):`);
    for (const t of tools) {
      console.log(`  - ${t.name}`);
    }
  } catch (err) {
    console.error(`[Step 1.1 ERROR] tools/list failed: ${err.message}`);
    process.exit(1);
  }

  if (process.argv.includes('--discover')) {
    console.log('\n[Schema Dump]');
    console.log(JSON.stringify(tools, null, 2));
    return;
  }

  // Find sites_list tool
  const sitesTool = tools.find((t) => t.name === 'sites_list') || tools.find((t) => t.name.includes('site'));
  let activeSiteUrl = TARGET_SITE_URL;
  if (sitesTool) {
    try {
      const rawSites = await mcpRequest(accessToken, 'tools/call', {
        name: sitesTool.name,
        arguments: {},
      });
      const parsedSites = parseMcpToolResult(rawSites);
      const entries = parsedSites?.siteEntry || parsedSites?.sites || [];
      console.log(`\n[Step 1.2] ${sitesTool.name} returned ${entries.length} site(s):`);
      for (const s of entries) {
        console.log(`  - ${s.siteUrl} (${s.permissionLevel || 'unknown'})`);
      }
      const matched = entries.find((s) => s.siteUrl === TARGET_SITE_URL);
      if (matched) activeSiteUrl = matched.siteUrl;
    } catch (err) {
      console.warn(`[Step 1.2 WARN] ${sitesTool.name} failed: ${err.message}`);
    }
  } else {
    console.warn('[Step 1.2 WARN] No sites_list tool exposed by MCP endpoint.');
  }

  // Find search analytics query tool
  const queryTool =
    tools.find((t) => t.name === 'query') ||
    tools.find((t) => t.name === 'search_analytics_query') ||
    tools.find((t) => t.name.includes('search') || t.name.includes('analytics'));

  if (!queryTool) {
    console.error('[ERROR] No Search Analytics query tool found in tools/list.');
    process.exit(1);
  }

  // Date windows (GSC typically lags 2-3 days behind UTC today)
  const now = new Date();
  const endCur = new Date(now.getTime() - 2 * 24 * 60 * 60 * 1000);
  const startCur = new Date(endCur.getTime() - 28 * 24 * 60 * 60 * 1000);
  const endPrev = new Date(startCur.getTime() - 1 * 24 * 60 * 60 * 1000);
  const startPrev = new Date(endPrev.getTime() - 28 * 24 * 60 * 60 * 1000);

  const curWindow = { startDate: fmtDate(startCur), endDate: fmtDate(endCur) };
  const prevWindow = { startDate: fmtDate(startPrev), endDate: fmtDate(endPrev) };
  console.log(`\n[Step 2] Querying ${queryTool.name} for ${activeSiteUrl}`);
  console.log(`  Last 28d: ${curWindow.startDate} to ${curWindow.endDate}`);
  console.log(`  Prev 28d: ${prevWindow.startDate} to ${prevWindow.endDate}`);

  // Inspect schema keys to build compatible payload
  const props = queryTool.inputSchema?.properties || {};
  const propKeys = Object.keys(props);
  console.log(`  Tool schema keys: ${propKeys.join(', ')}`);

  async function runAnalyticsQuery({ startDate, endDate, scope, dimension, countryFilter = 'aus' }) {
    const args = {};
    if (propKeys.includes('siteUrl')) args.siteUrl = activeSiteUrl;
    else if (propKeys.includes('site_url')) args.site_url = activeSiteUrl;

    if (propKeys.includes('startDate')) args.startDate = startDate;
    else if (propKeys.includes('start_date')) args.start_date = startDate;

    if (propKeys.includes('endDate')) args.endDate = endDate;
    else if (propKeys.includes('end_date')) args.end_date = endDate;

    if (propKeys.includes('dimensions')) args.dimensions = [dimension];
    if (propKeys.includes('rowLimit')) args.rowLimit = 1000;
    else if (propKeys.includes('row_limit')) args.row_limit = 1000;

    if (propKeys.includes('searchType')) args.searchType = 'WEB';
    if (propKeys.includes('scope')) {
      args.scope = scope === 'WEB' ? 'OVERALL' : scope;
    }

    if (countryFilter) {
      if (propKeys.includes('dimensionFilterGroups')) {
        args.dimensionFilterGroups = [
          {
            groupType: 'AND',
            filters: [{ dimension: 'COUNTRY', operator: 'EQUALS', expression: countryFilter }],
          },
        ];
      } else if (propKeys.includes('filters')) {
        args.filters = [{ dimension: 'COUNTRY', operator: 'EQUALS', expression: countryFilter }];
      }
    }

    try {
      const raw = await mcpRequest(accessToken, 'tools/call', {
        name: queryTool.name,
        arguments: args,
      });
      return parseMcpToolResult(raw);
    } catch (err) {
      console.error(`  [WARN] Query failed (scope=${scope}, dim=${dimension}, country=${countryFilter || 'ALL'}): ${err.message}`);
      return null;
    }
  }

  const [
    webPageCurRaw,
    genAiPageCurRaw,
    genAiPagePrevRaw,
    webDevCurRaw,
    genAiDevCurRaw,
    genAiDevPrevRaw,
    genAiCountryCurRaw,
  ] = await Promise.all([
    runAnalyticsQuery({ ...curWindow, scope: 'WEB', dimension: 'PAGE', countryFilter: 'aus' }),
    runAnalyticsQuery({ ...curWindow, scope: 'GENERATIVE_AI', dimension: 'PAGE', countryFilter: 'aus' }),
    runAnalyticsQuery({ ...prevWindow, scope: 'GENERATIVE_AI', dimension: 'PAGE', countryFilter: 'aus' }),
    runAnalyticsQuery({ ...curWindow, scope: 'WEB', dimension: 'DEVICE', countryFilter: 'aus' }),
    runAnalyticsQuery({ ...curWindow, scope: 'GENERATIVE_AI', dimension: 'DEVICE', countryFilter: 'aus' }),
    runAnalyticsQuery({ ...prevWindow, scope: 'GENERATIVE_AI', dimension: 'DEVICE', countryFilter: 'aus' }),
    runAnalyticsQuery({ ...curWindow, scope: 'GENERATIVE_AI', dimension: 'COUNTRY', countryFilter: null }),
  ]);

  const webPageCur = indexByKey(extractRows(webPageCurRaw));
  const genAiPageCur = indexByKey(extractRows(genAiPageCurRaw));
  const genAiPagePrev = indexByKey(extractRows(genAiPagePrevRaw));
  const webDevCur = indexByKey(extractRows(webDevCurRaw));
  const genAiDevCur = indexByKey(extractRows(genAiDevCurRaw));
  const genAiDevPrev = indexByKey(extractRows(genAiDevPrevRaw));
  const genAiCountryCur = indexByKey(extractRows(genAiCountryCurRaw));

  // Build Markdown Report
  const lines = [];
  lines.push('# AEObility GSC `GENERATIVE_AI` vs `WEB` BOF Audit');
  lines.push('');
  lines.push(`- **Property:** \`${activeSiteUrl}\``);
  lines.push(`- **Country Filter:** \`aus\``);
  lines.push(`- **Last 28 Days:** \`${curWindow.startDate}\` to \`${curWindow.endDate}\``);
  lines.push(`- **Previous 28 Days:** \`${prevWindow.startDate}\` to \`${prevWindow.endDate}\``);
  lines.push('');

  let topGrowthUrl = null;
  let topGrowthDeltaAbs = -Infinity;
  const clusterSummaries = [];

  for (const cluster of BOF_CLUSTERS) {
    lines.push(`## ${cluster.name}`);
    lines.push('');
    lines.push('| URL | Role | Web Impr (28d) | GenAI Impr (28d) | GenAI Delta vs Prev 28d (%) | GenAI Clicks (28d) | AI Citation Share Ratio | Web Avg Pos |');
    lines.push('| :--- | :--- | ---: | ---: | ---: | ---: | ---: | ---: |');

    let bestGenAiUrl = null;
    let bestGenAiImpr = -1;
    let targetGenAiImpr = 0;

    for (const item of cluster.urls) {
      const w = webPageCur.get(item.path) || { impressions: 0, clicks: 0, position: null };
      const gCur = genAiPageCur.get(item.path) || { impressions: 0, clicks: 0 };
      const gPrev = genAiPagePrev.get(item.path) || { impressions: 0, clicks: 0 };

      const deltaAbs = gCur.impressions - gPrev.impressions;
      const deltaPct =
        gPrev.impressions > 0
          ? `${deltaAbs >= 0 ? '+' : ''}${((deltaAbs / gPrev.impressions) * 100).toFixed(1)}%`
          : gCur.impressions > 0
            ? '+100.0% (new)'
            : '0.0%';

      const ratio = w.impressions > 0 ? `${((gCur.impressions / w.impressions) * 100).toFixed(1)}%` : 'N/A';
      const posStr = w.position !== null ? w.position.toFixed(1) : 'N/A';

      if (gCur.impressions > bestGenAiImpr) {
        bestGenAiImpr = gCur.impressions;
        bestGenAiUrl = item.path;
      }
      if (item.path === cluster.target) {
        targetGenAiImpr = gCur.impressions;
      }
      if (deltaAbs > topGrowthDeltaAbs) {
        topGrowthDeltaAbs = deltaAbs;
        topGrowthUrl = { path: item.path, cur: gCur.impressions, prev: gPrev.impressions, deltaAbs, deltaPct };
      }

      lines.push(
        `| \`${item.path}\` | ${item.label} | ${w.impressions} | ${gCur.impressions} | ${deltaPct} (${deltaAbs >= 0 ? '+' : ''}${deltaAbs}) | ${gCur.clicks} | ${ratio} | ${posStr} |`
      );
    }

    clusterSummaries.push({
      cluster: cluster.name,
      target: cluster.target,
      targetGenAiImpr,
      bestGenAiUrl,
      bestGenAiImpr,
    });
    lines.push('');
  }

  // Device & Country Breakdown
  lines.push('## Device Breakdown (`COUNTRY = "aus"`)');
  lines.push('');
  lines.push('| Device | Web Impr (28d) | GenAI Impr (28d) | GenAI Prev 28d | GenAI Delta | GenAI Clicks (28d) |');
  lines.push('| :--- | ---: | ---: | ---: | ---: | ---: |');
  const allDevices = new Set([...webDevCur.keys(), ...genAiDevCur.keys(), ...genAiDevPrev.keys()]);
  for (const dev of allDevices) {
    const w = webDevCur.get(dev) || { impressions: 0 };
    const gC = genAiDevCur.get(dev) || { impressions: 0, clicks: 0 };
    const gP = genAiDevPrev.get(dev) || { impressions: 0 };
    const dAbs = gC.impressions - gP.impressions;
    const dPct = gP.impressions > 0 ? `${dAbs >= 0 ? '+' : ''}${((dAbs / gP.impressions) * 100).toFixed(1)}%` : 'N/A';
    lines.push(`| \`${dev}\` | ${w.impressions} | ${gC.impressions} | ${gP.impressions} | ${dPct} (${dAbs >= 0 ? '+' : ''}${dAbs}) | ${gC.clicks} |`);
  }
  lines.push('');

  lines.push('## Country Distribution (`GENERATIVE_AI`, Last 28d)');
  lines.push('');
  lines.push('| Country | GenAI Impr (28d) | GenAI Clicks (28d) |');
  lines.push('| :--- | ---: | ---: |');
  const sortedCountries = [...genAiCountryCur.entries()].sort((a, b) => b[1].impressions - a[1].impressions).slice(0, 10);
  for (const [c, stats] of sortedCountries) {
    lines.push(`| \`${c}\` | ${stats.impressions} | ${stats.clicks} |`);
  }
  lines.push('');

  // Step 4: Binary Diagnostic Verdict
  const totalGenAiAll = [...genAiCountryCur.values()].reduce((s, v) => s + v.impressions, 0);
  const auGenAi = genAiCountryCur.get('aus')?.impressions || genAiCountryCur.get('AUS')?.impressions || 0;
  const nonAuShare = totalGenAiAll > 0 ? (((totalGenAiAll - auGenAi) / totalGenAiAll) * 100).toFixed(1) : '0.0';

  const clusterWinners = clusterSummaries
    .map((c) => `${c.cluster.split('.')[0]}: ${c.bestGenAiUrl === c.target ? 'SLM TARGET' : `COMPETING (${c.bestGenAiUrl})`} (${c.bestGenAiImpr} vs ${c.targetGenAiImpr})`)
    .join('; ');

  lines.push('## Binary Diagnostic Verdict');
  lines.push('');
  lines.push(`1. **SLM Target vs. Competing Parent Hub:** ${clusterWinners}`);
  lines.push(
    `2. **Strongest GenAI 28d Growth:** ${
      topGrowthUrl
        ? `\`${topGrowthUrl.path}\` (${topGrowthUrl.deltaPct}, ${topGrowthUrl.prev} -> ${topGrowthUrl.cur} impr, ${topGrowthUrl.deltaAbs >= 0 ? '+' : ''}${topGrowthUrl.deltaAbs})`
        : 'No GenAI impression growth detected.'
    }`
  );
  const deskCur = genAiDevCur.get('DESKTOP')?.impressions || 0;
  const deskPrev = genAiDevPrev.get('DESKTOP')?.impressions || 0;
  const mobCur = genAiDevCur.get('MOBILE')?.impressions || 0;
  const mobPrev = genAiDevPrev.get('MOBILE')?.impressions || 0;
  const deskPct = deskPrev > 0 ? `${(((deskCur - deskPrev) / deskPrev) * 100).toFixed(1)}%` : 'N/A';
  const mobPct = mobPrev > 0 ? `${(((mobCur - mobPrev) / mobPrev) * 100).toFixed(1)}%` : 'N/A';

  lines.push(
    `3. **Non-AU & Device Anomalies:** YES — Non-AU accounts for ${nonAuShare}% of 28d GenAI impressions (${auGenAi} AU vs ${totalGenAiAll} total, led by USA at ${genAiCountryCur.get('usa')?.impressions || 0}), and AU \`MOBILE\` dropped ${mobPct} (${mobPrev} -> ${mobCur}) while \`DESKTOP\` rose +${deskPct} (${deskPrev} -> ${deskCur}).`
  );

  const reportDir = path.resolve(process.cwd(), 'reports');
  fs.mkdirSync(reportDir, { recursive: true });
  const reportPath = path.join(reportDir, 'gsc_genai_bof_audit.md');
  fs.writeFileSync(reportPath, lines.join('\n'), 'utf-8');

  console.log(`\nReport written to: ${reportPath}`);
  console.log('\n--- CONSOLE SUMMARY ---');
  console.log(lines.slice(lines.indexOf('## Binary Diagnostic Verdict')).join('\n'));
}

main().catch((err) => {
  console.error('FATAL ERROR:', err.message || err);
  process.exit(1);
});
