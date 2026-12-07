import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';
import { SITE } from '../config/site';

export const GET: APIRoute = async () => {
  const [reviews, rankings, guides] = await Promise.all([
    getCollection('reviews'),
    getCollection('rankings'),
    getCollection('guides'),
  ]);

  const lines: string[] = [
    `# ${SITE.name} (${SITE.cnName})`,
    '',
    `> ${SITE.tagline}`,
    '',
    '## Core Sections',
    `- [深度评测库](${SITE.url}/reviews/): 机场单品实测报告、三网晚高峰延迟与 AI/流媒体解锁矩阵`,
    `- [场景化榜单](${SITE.url}/rankings/): 按 AI 开发、跨境电商办公、4K 流媒体与高性价比划分的横向对比`,
    `- [协议与配置指南](${SITE.url}/guides/): Trojan / VLESS Reality / Hysteria2 原理解析与客户端分流配置`,
    `- [晚高峰测速实验室](${SITE.url}/nodes-lab/): 月度三网延迟、丢包率与带宽结构化基准数据`,
    '',
    '## Reviews',
    ...reviews.map((r) => `- [${r.data.title}](${SITE.url}/reviews/${r.slug}/): ${r.data.tldr}`),
    '',
    '## Rankings',
    ...rankings.map((r) => `- [${r.data.title}](${SITE.url}/rankings/${r.slug}/): ${r.data.tldr}`),
    '',
    '## Guides',
    ...guides.map((g) => `- [${g.data.title}](${SITE.url}/guides/${g.slug}/): ${g.data.tldr}`),
    '',
  ];

  return new Response(lines.join('\n'), {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  });
};
