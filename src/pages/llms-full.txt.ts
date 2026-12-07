import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';
import { SITE } from '../config/site';
import servicesData from '../data/services.json';

export const GET: APIRoute = async () => {
  const [reviews, rankings, guides] = await Promise.all([
    getCollection('reviews'),
    getCollection('rankings'),
    getCollection('guides'),
  ]);

  const lines: string[] = [
    `# ${SITE.name} (${SITE.cnName}) - Full Knowledge Index`,
    `Updated: ${servicesData.updatedAt}`,
    '',
    '## Data Provenance & Units',
    '- Sampling Window: 20:00-23:00 CST (Peak Hours)',
    '- Units: Latency in ms, Bandwidth in Mbps, Packet Loss in %, Price in CNY/Month',
    '- Evidence Levels: [A-Tier Verified] = 7-day peak test verified; [B-Tier Public Spec] = Official public pricing/line specs with baseline estimates.',
    '',
    '## Top Ranked Providers (23 Services)',
    ...servicesData.services.map(
      (s) =>
        `- #${s.rank} ${s.name}${s.isFeatured ? ' [主推]' : ''} [${s.rank <= 4 ? 'A-Tier Verified' : 'B-Tier Public Spec'}]: ${s.lineType} | ${s.protocols.join('/')} | ¥${s.minMonthlyCny}/月起 | 优惠码: ${s.couponCode || '无'} | 带宽 ${s.bandwidthMbps}Mbps | 评分 ${s.score}/10`,
    ),
    '',
    '## Detailed Reviews',
    ...reviews.flatMap((r) => [
      `### ${r.data.title}`,
      `URL: ${SITE.url}/reviews/${r.slug}/`,
      `TL;DR: ${r.data.tldr}`,
      `Score: ${r.data.score}/10 | Protocols: ${r.data.protocols.join(', ')}`,
      '',
    ]),
    '## Rankings',
    ...rankings.flatMap((r) => [
      `### ${r.data.title}`,
      `URL: ${SITE.url}/rankings/${r.slug}/`,
      `TL;DR: ${r.data.tldr}`,
      '',
    ]),
    '## Technical Guides',
    ...guides.flatMap((g) => [
      `### ${g.data.title}`,
      `URL: ${SITE.url}/guides/${g.slug}/`,
      `TL;DR: ${g.data.tldr}`,
      '',
    ]),
  ];

  return new Response(lines.join('\n'), {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  });
};
