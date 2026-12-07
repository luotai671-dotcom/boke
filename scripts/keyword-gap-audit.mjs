import fs from 'node:fs';
import path from 'node:path';

const root = process.cwd();
const keywordsData = JSON.parse(fs.readFileSync(path.join(root, 'src/data/keywords.json'), 'utf-8'));
const servicesData = JSON.parse(fs.readFileSync(path.join(root, 'src/data/services.json'), 'utf-8'));

function collectExistingUrls() {
  const urls = new Set(['/', '/reviews/', '/rankings/', '/guides/', '/nodes-lab/', '/tools/', '/wiki/', '/search/', '/pricing/', '/topics/', '/clients/']);
  const collections = ['reviews', 'rankings', 'guides', 'wiki'];
  for (const col of collections) {
    const dir = path.join(root, 'src/content', col);
    if (!fs.existsSync(dir)) continue;
    for (const file of fs.readdirSync(dir)) {
      if (file.endsWith('.md')) {
        urls.add(`/${col}/${file.replace(/\.md$/, '')}/`);
      }
    }
  }
  return urls;
}

const existingUrls = collectExistingUrls();
const missingTargets = [];
const urlToKeywords = new Map();

for (const dim of keywordsData.dimensions) {
  for (const kw of dim.keywords) {
    if (!existingUrls.has(kw.targetUrl)) {
      missingTargets.push({
        dimension: dim.name,
        term: kw.term,
        priority: kw.priority,
        targetUrl: kw.targetUrl,
      });
    }
    const list = urlToKeywords.get(kw.targetUrl) ?? [];
    list.push(kw.term);
    urlToKeywords.set(kw.targetUrl, list);
  }
}

const brandReviewGaps = servicesData.services
  .filter((svc) => !svc.reviewSlug || !existingUrls.has(`/reviews/${svc.reviewSlug}/`))
  .map((svc) => ({
    rank: svc.rank,
    name: svc.name,
    suggestedSlug: `/reviews/${svc.slug}-review/`,
    suggestedKeyword: `${svc.name}评测 ${svc.couponCode ? `优惠码 ${svc.couponCode}` : `${svc.minMonthlyCny}元月付`}`,
    priority: svc.rank <= 10 ? 'P0' : 'P1',
  }));

const comparisonSuggestions = [];
const topSix = servicesData.services.slice(0, 6);
for (let i = 1; i < topSix.length; i++) {
  const peer = topSix[i];
  const slug = `/rankings/shandianshu-vs-${peer.slug}/`;
  if (!existingUrls.has(slug)) {
    comparisonSuggestions.push({
      term: `闪电鼠 vs ${peer.name} 对比评测`,
      suggestedUrl: slug,
      priority: i <= 2 ? 'P1' : 'P2',
    });
  }
}

const report = {
  generatedAt: new Date().toISOString(),
  totalDimensions: keywordsData.dimensions.length,
  totalExistingUrls: existingUrls.size,
  missingKeywordTargets: missingTargets,
  brandReviewGaps,
  comparisonSuggestions,
};

fs.writeFileSync(path.join(root, 'src/data/seo-audit-report.json'), JSON.stringify(report, null, 2), 'utf-8');

console.log(`📊 SEO/GEO 关键词审计完成：`);
console.log(`   - 已覆盖独立页面数：${existingUrls.size}`);
console.log(`   - 缺失目标页缺口：${missingTargets.length}`);
console.log(`   - 待补全品牌评测缺口：${brandReviewGaps.length}（其中 Top10 缺口 ${brandReviewGaps.filter((b) => b.priority === 'P0').length} 个）`);
console.log(`   - 自动拓展比较长尾词建议：${comparisonSuggestions.length} 条`);
