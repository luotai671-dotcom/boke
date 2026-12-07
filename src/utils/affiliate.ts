import affiliatesData from '../data/affiliates.json';
import servicesData from '../data/services.json';

export interface AffiliateTarget {
  id: string;
  url: string;
  weight: number;
}

export interface AffiliateRoute {
  providerName: string;
  active: boolean;
  couponCode: string;
  couponDiscount: string;
  fallbackUrl: string;
  targets: AffiliateTarget[];
}

export const AFFILIATE_REL = 'nofollow sponsored noopener noreferrer';
export const AFFILIATE_DISCLOSURE_SHORT = '含推广链接，通过链接注册可能为本站带来佣金。';

export function getAllAffiliateRoutes(): Record<string, AffiliateRoute> {
  const map: Record<string, AffiliateRoute> = {
    ...(affiliatesData.routes as Record<string, AffiliateRoute>),
  };

  for (const svc of servicesData.services) {
    map[svc.slug] = {
      providerName: svc.name,
      active: true,
      couponCode: svc.couponCode,
      couponDiscount: svc.couponCode ? `专属优惠码 ${svc.couponCode}` : `¥${svc.minMonthlyCny}/月起`,
      fallbackUrl: svc.affUrl,
      targets: [
        {
          id: `${svc.slug}-main`,
          url: svc.affUrl,
          weight: 100,
        },
      ],
    };
  }

  return map;
}

export function getGoHref(goSlug: string): string {
  return `/go/${encodeURIComponent(goSlug)}/`;
}

export function getAffiliateRoute(goSlug: string): AffiliateRoute | undefined {
  return getAllAffiliateRoutes()[goSlug];
}

export function pickWeightedTarget(route: AffiliateRoute): string {
  if (!route.targets || route.targets.length === 0) {
    return route.fallbackUrl;
  }
  const totalWeight = route.targets.reduce((sum, item) => sum + Math.max(0, item.weight), 0);
  if (totalWeight <= 0) {
    return route.fallbackUrl;
  }
  let random = Math.random() * totalWeight;
  for (const target of route.targets) {
    random -= Math.max(0, target.weight);
    if (random <= 0) {
      return target.url;
    }
  }
  return route.targets[0].url;
}
