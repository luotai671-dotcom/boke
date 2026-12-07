import fs from 'node:fs';
import path from 'node:path';

const root = process.cwd();
const servicesData = JSON.parse(fs.readFileSync(path.join(root, 'src/data/services.json'), 'utf-8'));

const affUrls = new Set(servicesData.services.map((s) => s.affUrl));
const affDomains = servicesData.services.map((s) => new URL(s.affUrl).host);

const exts = new Set(['.html', '.md', '.astro', '.ts', '.tsx', '.json', '.mjs']);
const ignoreDirs = new Set(['node_modules', 'dist', '.astro', '.git']);

const scannedFiles = [];
const hardcodedFiles = [];
const missingRelLinks = [];

function walk(dir) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    if (ignoreDirs.has(entry.name)) continue;
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      walk(full);
    } else if (exts.has(path.extname(entry.name))) {
      scannedFiles.push(full);
    }
  }
}

walk(root);

for (const file of scannedFiles) {
  const relPath = path.relative(root, file).replace(/\\/g, '/');
  if (
    relPath === 'src/data/services.json' ||
    relPath === 'src/data/affiliates.json' ||
    relPath === 'public/go.html' ||
    relPath.startsWith('scripts/')
  ) {
    continue;
  }

  const content = fs.readFileSync(file, 'utf-8');
  for (const host of affDomains) {
    if (content.includes(host)) {
      hardcodedFiles.push({ file: relPath, host });
    }
  }

  // 检查 Markdown 中的 [xxx](/go/...) 未带 rel 属性
  const mdGoMatches = [...content.matchAll(/\[[^\]]+\]\((\/go[^)]+)\)/g)];
  for (const m of mdGoMatches) {
    missingRelLinks.push({ file: relPath, type: 'markdown-link', href: m[1] });
  }

  // 检查 HTML/Astro 中的 <a href="/go..."> 是否缺少 rel="nofollow sponsored noopener noreferrer"
  const htmlGoMatches = [...content.matchAll(/<a\b[^>]*href=["'](\/go[^"']+)["'][^>]*>/gi)];
  for (const m of htmlGoMatches) {
    const tag = m[0];
    if (!tag.includes('rel="nofollow sponsored noopener noreferrer"') && !tag.includes('rel={AFFILIATE_REL}')) {
      missingRelLinks.push({ file: relPath, type: 'html-tag', tag: tag.slice(0, 120) });
    }
  }
}

console.log(`🔍 AFF 扫描结果：`);
console.log(`   - 共扫描源文件数：${scannedFiles.length}`);
console.log(`   - 提炼独立外部推广直链数：${affUrls.size}`);
console.log(`   - 非数据层直连 AFF 命中：${hardcodedFiles.length} 处`);
if (hardcodedFiles.length > 0) console.log(hardcodedFiles);
console.log(`   - 缺少完整 rel="nofollow sponsored noopener noreferrer" 的 /go 链接：${missingRelLinks.length} 处`);
if (missingRelLinks.length > 0) console.log(missingRelLinks);
