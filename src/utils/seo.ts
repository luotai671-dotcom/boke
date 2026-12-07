import { SITE } from '../config/site';

export interface BreadcrumbItem {
  name: string;
  url: string;
}

export function buildOrganizationSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: `${SITE.name}（${SITE.cnName}）`,
    url: SITE.url,
    description: SITE.description,
    sameAs: [SITE.telegram.channelUrl],
  };
}

export function buildWebSiteSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    name: `${SITE.name} · ${SITE.cnName}`,
    url: SITE.url,
    inLanguage: SITE.locale,
  };
}

export function buildBreadcrumbSchema(items: BreadcrumbItem[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, idx) => ({
      '@type': 'ListItem',
      position: idx + 1,
      name: item.name,
      item: item.url.startsWith('http') ? item.url : `${SITE.url}${item.url}`,
    })),
  };
}

export function buildReviewSchema(params: {
  title: string;
  description: string;
  url: string;
  providerName: string;
  score: number;
  minMonthlyCny: number;
  publishedAt: string;
  updatedAt: string;
}) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Review',
    name: params.title,
    description: params.description,
    url: `${SITE.url}${params.url}`,
    datePublished: params.publishedAt,
    dateModified: params.updatedAt,
    author: {
      '@type': 'Organization',
      name: SITE.name,
    },
    about: [
      { '@type': 'Thing', name: 'VLESS Protocol' },
      { '@type': 'Thing', name: 'IEPL / IPLC 专线' },
      { '@type': 'Thing', name: '跨境网络加速' },
    ],
    itemReviewed: {
      '@type': 'Product',
      name: params.providerName,
      category: 'Cross-Border Network Acceleration Service',
      offers: {
        '@type': 'Offer',
        priceCurrency: 'CNY',
        price: params.minMonthlyCny,
        availability: 'https://schema.org/InStock',
      },
      aggregateRating: {
        '@type': 'AggregateRating',
        ratingValue: params.score,
        bestRating: 10,
        worstRating: 0,
        ratingCount: 1,
      },
    },
    reviewRating: {
      '@type': 'Rating',
      ratingValue: params.score,
      bestRating: 10,
      worstRating: 0,
    },
  };
}

export function buildHowToSchema(params: {
  title: string;
  description: string;
  url: string;
  estimatedMinutes: number;
  publishedAt: string;
  updatedAt: string;
  steps: { name: string; text: string }[];
}) {
  return [
    {
      '@context': 'https://schema.org',
      '@type': 'TechArticle',
      headline: params.title,
      description: params.description,
      url: `${SITE.url}${params.url}`,
      datePublished: params.publishedAt,
      dateModified: params.updatedAt,
      author: {
        '@type': 'Organization',
        name: SITE.name,
      },
    },
    ...(params.steps.length > 0
      ? [
          {
            '@context': 'https://schema.org',
            '@type': 'HowTo',
            name: params.title,
            description: params.description,
            totalTime: `PT${params.estimatedMinutes}M`,
            step: params.steps.map((step, index) => ({
              '@type': 'HowToStep',
              position: index + 1,
              name: step.name,
              text: step.text,
            })),
          },
        ]
      : []),
  ];
}

export function buildFaqSchema(faqs: { q: string; a: string }[]) {
  if (!faqs || faqs.length === 0) return null;
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map((item) => ({
      '@type': 'Question',
      name: item.q,
      acceptedAnswer: {
        '@type': 'Answer',
        text: item.a,
      },
    })),
  };
}
