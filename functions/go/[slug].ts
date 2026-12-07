import affiliatesData from '../../src/data/affiliates.json';
import servicesData from '../../src/data/services.json';

interface AffiliateTarget {
  id: string;
  url: string;
  weight: number;
}

interface AffiliateRoute {
  providerName: string;
  active: boolean;
  fallbackUrl: string;
  targets: AffiliateTarget[];
}

function getRoute(slug: string): AffiliateRoute | undefined {
  const customRoutes = affiliatesData.routes as Record<string, AffiliateRoute>;
  if (customRoutes[slug]) return customRoutes[slug];

  const svc = servicesData.services.find((item) => item.slug === slug);
  if (!svc) return undefined;

  return {
    providerName: svc.name,
    active: true,
    fallbackUrl: svc.affUrl,
    targets: [{ id: `${svc.slug}-main`, url: svc.affUrl, weight: 100 }],
  };
}

function pickWeightedUrl(route: AffiliateRoute): string {
  const targets = route.targets ?? [];
  const totalWeight = targets.reduce((sum, t) => sum + Math.max(0, t.weight), 0);
  if (totalWeight <= 0) return route.fallbackUrl;

  let cursor = Math.random() * totalWeight;
  for (const target of targets) {
    cursor -= Math.max(0, target.weight);
    if (cursor <= 0) return target.url;
  }
  return targets[0]?.url || route.fallbackUrl;
}

export const onRequestGet = (context: { params: { slug?: string } }) => {
  const slug = context.params.slug ?? '';
  const route = getRoute(slug);

  if (!route || !route.active) {
    return new Response(null, {
      status: 302,
      headers: {
        Location: '/rankings/',
        'Cache-Control': 'no-store',
        'X-Robots-Tag': 'noindex, nofollow',
      },
    });
  }

  const destination = pickWeightedUrl(route);
  return new Response(null, {
    status: 302,
    headers: {
      Location: destination,
      'Cache-Control': 'no-store, no-cache, must-revalidate',
      'X-Robots-Tag': 'noindex, nofollow',
      'Referrer-Policy': 'no-referrer',
    },
  });
};
