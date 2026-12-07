import fs from 'node:fs';
import path from 'node:path';

const root = process.cwd();
const files = ['robots.txt', 'sitemap.xml'];

for (const file of files) {
  const src = path.join(root, 'dist', file);
  const dest = path.join(root, file);
  if (fs.existsSync(src)) {
    fs.copyFileSync(src, dest);
  }
}

console.log('✅ 已同步 dist/robots.txt 与 dist/sitemap.xml 到项目根目录（保留新版 Warm Editorial index.html）');
