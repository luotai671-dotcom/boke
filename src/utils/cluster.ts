import { getCollection } from 'astro:content';

export interface ClusterLink {
  title: string;
  description: string;
  url: string;
  typeLabel: '深度评测' | '场景榜单' | '技术指南' | '实体百科';
  role: 'pillar' | 'cluster';
}

export async function getClusterLinks(
  clusterName: string,
  currentUrl: string,
  explicitRelatedSlugs: string[] = [],
): Promise<{ pillars: ClusterLink[]; peers: ClusterLink[] }> {
  const [reviews, rankings, guides, wiki] = await Promise.all([
    getCollection('reviews'),
    getCollection('rankings'),
    getCollection('guides'),
    getCollection('wiki'),
  ]);

  const allDocs: (ClusterLink & { slug: string; cluster: string })[] = [
    ...reviews.map((item) => ({
      slug: item.slug,
      cluster: item.data.cluster,
      title: item.data.title,
      description: item.data.description,
      url: `/reviews/${item.slug}/`,
      typeLabel: '深度评测' as const,
      role: item.data.clusterRole,
    })),
    ...rankings.map((item) => ({
      slug: item.slug,
      cluster: item.data.cluster,
      title: item.data.title,
      description: item.data.description,
      url: `/rankings/${item.slug}/`,
      typeLabel: '场景榜单' as const,
      role: item.data.clusterRole,
    })),
    ...guides.map((item) => ({
      slug: item.slug,
      cluster: item.data.cluster,
      title: item.data.title,
      description: item.data.description,
      url: `/guides/${item.slug}/`,
      typeLabel: '技术指南' as const,
      role: item.data.clusterRole,
    })),
    ...wiki.map((item) => ({
      slug: item.slug,
      cluster: item.data.cluster,
      title: item.data.title,
      description: item.data.description,
      url: `/wiki/${item.slug}/`,
      typeLabel: '实体百科' as const,
      role: item.data.clusterRole,
    })),
  ];

  const matched = allDocs.filter(
    (doc) =>
      doc.url !== currentUrl &&
      (doc.cluster === clusterName || explicitRelatedSlugs.includes(doc.slug)),
  );

  return {
    pillars: matched.filter((d) => d.role === 'pillar'),
    peers: matched.filter((d) => d.role === 'cluster').slice(0, 4),
  };
}
