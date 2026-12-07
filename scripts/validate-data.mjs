import fs from 'node:fs';
import path from 'node:path';

const root = process.cwd();
const servicesPath = path.join(root, 'src/data/services.json');
const affiliatesPath = path.join(root, 'src/data/affiliates.json');
const reviewsDir = path.join(root, 'src/content/reviews');

const errors = [];

const servicesJson = JSON.parse(fs.readFileSync(servicesPath, 'utf-8'));
const validSlugs = new Set();

if (!Array.isArray(servicesJson.services) || servicesJson.services.length === 0) {
  errors.push('services.json 缺少 services 数组');
} else {
  servicesJson.services.forEach((svc, idx) => {
    if (svc.rank !== idx + 1) {
      errors.push(`services.json 第 ${idx + 1} 项 rank 值异常: ${svc.rank}`);
    }
    if (!svc.slug || !svc.name || !svc.affUrl) {
      errors.push(`services.json 排名 #${svc.rank} 缺少必填字段 (slug/name/affUrl)`);
    }
    if (validSlugs.has(svc.slug)) {
      errors.push(`services.json 存在重复 slug: ${svc.slug}`);
    }
    validSlugs.add(svc.slug);
  });
}

const affiliates = JSON.parse(fs.readFileSync(affiliatesPath, 'utf-8'));
if (affiliates.routes && typeof affiliates.routes === 'object') {
  for (const [slug, route] of Object.entries(affiliates.routes)) {
    validSlugs.add(slug);
    if (!route.fallbackUrl) errors.push(`affiliates.routes.${slug} 缺少 fallbackUrl`);
    if (!Array.isArray(route.targets) || route.targets.length === 0) {
      errors.push(`affiliates.routes.${slug} 至少需要一个 target`);
    } else {
      const totalWeight = route.targets.reduce((sum, t) => sum + (t.weight || 0), 0);
      if (totalWeight <= 0) errors.push(`affiliates.routes.${slug} 权重总和必须大于 0`);
    }
  }
}

if (fs.existsSync(reviewsDir)) {
  for (const file of fs.readdirSync(reviewsDir)) {
    if (!file.endsWith('.md')) continue;
    const raw = fs.readFileSync(path.join(reviewsDir, file), 'utf-8');
    const match = raw.match(/goSlug:\s*["']?([^"'\r\n]+)["']?/);
    if (!match) {
      errors.push(`reviews/${file} 缺少 goSlug 字段`);
    } else if (!validSlugs.has(match[1].trim())) {
      errors.push(`reviews/${file} 引用的 goSlug "${match[1].trim()}" 未在 services.json 或 affiliates.json 中定义`);
    }
  }
}

if (errors.length > 0) {
  console.error('❌ 数据校验失败：');
  for (const err of errors) console.error('  - ' + err);
  process.exit(1);
}

console.log(`✅ 数据资产校验通过：共 ${servicesJson.services.length} 家服务商及推广路由已绑定`);
