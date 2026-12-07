import { defineCollection, z } from 'astro:content';

const faqItemSchema = z.object({
  q: z.string(),
  a: z.string(),
});

const clusterRoleSchema = z.enum(['pillar', 'cluster']).default('cluster');

const reviewsCollection = defineCollection({
  type: 'content',
  schema: z.object({
    title: z.string(),
    description: z.string(),
    providerName: z.string(),
    goSlug: z.string(),
    publishedAt: z.string(),
    updatedAt: z.string(),
    cluster: z.string(),
    clusterRole: clusterRoleSchema,
    relatedSlugs: z.array(z.string()).default([]),
    tldr: z.string().min(30).max(160),
    verdictBadge: z.string(),
    score: z.number().min(0).max(10),
    foundedYear: z.number(),
    transparency: z.string(),
    protocols: z.array(z.string()),
    audiences: z.array(z.enum(['跨境电商', 'AI开发科研', '4K流媒体', '高性价比日常'])),
    pricing: z.object({
      minMonthlyCny: z.number(),
      minYearlyCny: z.number().optional(),
      trafficGb: z.number(),
      refundPolicy: z.string(),
    }),
    unlockMatrix: z.object({
      chatgpt: z.boolean(),
      claude: z.boolean(),
      gemini: z.boolean(),
      netflix: z.string(),
      disneyPlus: z.boolean(),
    }),
    peakMetrics: z.object({
      telecomMs: z.number(),
      unicomMs: z.number(),
      mobileMs: z.number(),
      packetLossPct: z.number(),
      bandwidthMbps: z.number(),
    }),
    pros: z.array(z.string()),
    cons: z.array(z.string()),
    faq: z.array(faqItemSchema).default([]),
  }),
});

const rankingsCollection = defineCollection({
  type: 'content',
  schema: z.object({
    title: z.string(),
    description: z.string(),
    publishedAt: z.string(),
    updatedAt: z.string(),
    cluster: z.string(),
    clusterRole: clusterRoleSchema,
    relatedSlugs: z.array(z.string()).default([]),
    tldr: z.string().min(30).max(160),
    scenario: z.enum(['AI开发科研', '跨境电商办公', '4K流媒体', '高性价比入门', '避坑指南']),
    featuredReviewSlugs: z.array(z.string()),
    faq: z.array(faqItemSchema).default([]),
  }),
});

const guidesCollection = defineCollection({
  type: 'content',
  schema: z.object({
    title: z.string(),
    description: z.string(),
    publishedAt: z.string(),
    updatedAt: z.string(),
    cluster: z.string(),
    clusterRole: clusterRoleSchema,
    relatedSlugs: z.array(z.string()).default([]),
    tldr: z.string().min(30).max(160),
    category: z.enum(['客户端配置', '协议原理', '网络诊断与分流']),
    difficulty: z.enum(['入门', '进阶', '专业']),
    estimatedMinutes: z.number(),
    steps: z.array(z.object({
      name: z.string(),
      text: z.string(),
    })).default([]),
    faq: z.array(faqItemSchema).default([]),
  }),
});

const wikiCollection = defineCollection({
  type: 'content',
  schema: z.object({
    title: z.string(),
    term: z.string(),
    description: z.string(),
    publishedAt: z.string(),
    updatedAt: z.string(),
    cluster: z.string(),
    clusterRole: clusterRoleSchema,
    relatedSlugs: z.array(z.string()).default([]),
    tldr: z.string().min(30).max(160),
    faq: z.array(faqItemSchema).default([]),
  }),
});

export const collections = {
  reviews: reviewsCollection,
  rankings: rankingsCollection,
  guides: guidesCollection,
  wiki: wikiCollection,
};
