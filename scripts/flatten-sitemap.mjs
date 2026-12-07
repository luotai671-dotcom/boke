import fs from 'node:fs';
import path from 'node:path';

const distDir = path.join(process.cwd(), 'dist');

if (!fs.existsSync(distDir)) {
  console.error('❌ 未找到 dist 目录，请先执行 astro build');
  process.exit(1);
}

const files = fs.readdirSync(distDir);
const chunkFiles = files.filter((f) => /^sitemap-\d+\.xml$/.test(f)).sort();

if (chunkFiles.length === 0) {
  const singleFile = path.join(distDir, 'sitemap.xml');
  if (fs.existsSync(singleFile)) {
    console.log('✅ 已存在单一网站地图 dist/sitemap.xml');
    process.exit(0);
  }
  console.error('❌ 未找到 @astrojs/sitemap 生成的 sitemap-0.xml');
  process.exit(1);
}

if (chunkFiles.length === 1) {
  const src = path.join(distDir, chunkFiles[0]);
  const dest = path.join(distDir, 'sitemap.xml');
  fs.copyFileSync(src, dest);
} else {
  const firstXml = fs.readFileSync(path.join(distDir, chunkFiles[0]), 'utf-8');
  const openTagMatch = firstXml.match(/^(<\?xml[\s\S]*?<urlset[^>]*>)/);
  if (!openTagMatch) {
    console.error('❌ 无法解析 sitemap XML 头部');
    process.exit(1);
  }
  const urlEntries = chunkFiles.flatMap((file) => {
    const content = fs.readFileSync(path.join(distDir, file), 'utf-8');
    return [...content.matchAll(/<url>[\s\S]*?<\/url>/g)].map((m) => m[0]);
  });
  const merged = `${openTagMatch[1]}${urlEntries.join('')}</urlset>`;
  fs.writeFileSync(path.join(distDir, 'sitemap.xml'), merged, 'utf-8');
}

for (const file of files) {
  if (/^sitemap-.*\.xml$/.test(file)) {
    fs.unlinkSync(path.join(distDir, file));
  }
}

console.log('✅ 已合并为单一网站地图 dist/sitemap.xml，并清理全部子地图与 sitemap-index.xml');
