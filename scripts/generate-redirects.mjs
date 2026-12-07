import fs from 'node:fs';
import path from 'node:path';

const root = process.cwd();
const servicesData = JSON.parse(fs.readFileSync(path.join(root, 'src/data/services.json'), 'utf-8'));

// 1. 生成 Cloudflare Pages / Netlify _redirects（302 规则）
const cfLines = [
  '# 机场博客 - Cloudflare Pages / Netlify 302 跳转规则（自动生成）',
  '# 严禁任何自身站内循环跳转',
  '',
];

// 2. 生成 VPS / 宝塔 Nginx 302 规则 (nginx-redirects.conf)
const nginxLines = [
  '# 机场博客 - VPS / 宝塔 Nginx 302 隔离跳转规则（自动生成）',
  '# 请在站点 server {} 块中通过 include nginx-redirects.conf; 引入',
  '',
];

for (const svc of servicesData.services) {
  // 防循环自检
  if (!svc.affUrl.startsWith('https://') || svc.affUrl.includes('2027jichangbk.click')) {
    throw new Error(`检测到不安全或循环重定向目标: ${svc.slug} -> ${svc.affUrl}`);
  }
  cfLines.push(`/go/${svc.slug}  ${svc.affUrl}  302`);
  cfLines.push(`/go/${svc.slug}/  ${svc.affUrl}  302`);

  nginxLines.push(`location = /go/${svc.slug} {`);
  nginxLines.push(`    add_header X-Robots-Tag "noindex, nofollow, noarchive, nosnippet" always;`);
  nginxLines.push(`    return 302 ${svc.affUrl};`);
  nginxLines.push(`}`);
  nginxLines.push(`location = /go/${svc.slug}/ {`);
  nginxLines.push(`    add_header X-Robots-Tag "noindex, nofollow, noarchive, nosnippet" always;`);
  nginxLines.push(`    return 302 ${svc.affUrl};`);
  nginxLines.push(`}`);
}

const cfContent = cfLines.join('\n') + '\n';
const nginxContent = nginxLines.join('\n') + '\n';

fs.writeFileSync(path.join(root, 'public/_redirects'), cfContent, 'utf-8');
fs.writeFileSync(path.join(root, 'nginx-redirects.conf'), nginxContent, 'utf-8');

if (fs.existsSync(path.join(root, 'dist'))) {
  fs.writeFileSync(path.join(root, 'dist/_redirects'), cfContent, 'utf-8');
}

console.log(`✅ 已生成 public/_redirects 与 nginx-redirects.conf（共 ${servicesData.services.length} 组 302 规则，无循环重定向）`);
