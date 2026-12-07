import fs from 'node:fs';
import path from 'node:path';

const SITE_URL = process.env.SITE_URL || 'https://2027jichangbk.click';
const INDEXNOW_KEY = process.env.INDEXNOW_KEY || '7f3c9a2e4b814d60a5c8e193b7d420f6';
const ENDPOINT = 'https://api.indexnow.org/indexnow';

const distDir = path.join(process.cwd(), 'dist');
const sitemapFile = path.join(distDir, 'sitemap.xml');

if (!fs.existsSync(sitemapFile)) {
  console.error('❌ 未找到 dist/sitemap.xml，请先执行 npm run build');
  process.exit(1);
}

const xml = fs.readFileSync(sitemapFile, 'utf-8');
const urls = [...xml.matchAll(/<loc>(.*?)<\/loc>/g)].map((m) => m[1]);

if (urls.length === 0) {
  console.log('未提取到可提交的 URL');
  process.exit(0);
}

const payload = {
  host: new URL(SITE_URL).host,
  key: INDEXNOW_KEY,
  keyLocation: `${SITE_URL}/${INDEXNOW_KEY}.txt`,
  urlList: urls,
};

console.log(`准备向 IndexNow 提交 ${urls.length} 个 URL...`);

if (process.argv.includes('--dry-run')) {
  console.log('[Dry Run] Payload:', JSON.stringify(payload, null, 2));
  process.exit(0);
}

const res = await fetch(ENDPOINT, {
  method: 'POST',
  headers: { 'Content-Type': 'application/json; charset=utf-8' },
  body: JSON.stringify(payload),
});

console.log(`IndexNow 响应状态: ${res.status} ${res.statusText}`);
if (!res.ok) {
  console.error(await res.text());
  process.exit(1);
}
