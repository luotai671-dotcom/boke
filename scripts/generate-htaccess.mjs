import fs from 'node:fs';
import path from 'node:path';

const root = process.cwd();
const servicesData = JSON.parse(fs.readFileSync(path.join(root, 'src/data/services.json'), 'utf-8'));

const rewriteRules = servicesData.services
  .map((s) => `  RewriteRule ^go/${s.slug}/?$ ${s.affUrl} [R=302,L,NE]`)
  .join('\n');

const htaccess = `# 机场博客 - Apache 静态部署与商业外链 302 网关配置（自动生成）
Options -Indexes

<IfModule mod_rewrite.c>
  RewriteEngine On

  # 商业推广外链统一由服务端 302 跳转并保留邀请码参数 (NE 防止 # 被转义)
${rewriteRules}
</IfModule>

<IfModule mod_headers.c>
  Header set X-Content-Type-Options "nosniff"
  Header set X-Frame-Options "SAMEORIGIN"
  Header set Referrer-Policy "strict-origin-when-cross-origin"

  <FilesMatch "^(go|index)\\.html$">
    Header set Cache-Control "public, max-age=300"
  </FilesMatch>
</IfModule>

# 禁止搜索引擎索引 /go/ 中转目录
<If "%{REQUEST_URI} =~ m#^/go/#">
  Header set X-Robots-Tag "noindex, nofollow"
</If>

<IfModule mod_deflate.c>
  AddOutputFilterByType DEFLATE text/html text/plain text/xml text/css application/javascript application/json
</IfModule>

<IfModule mod_expires.c>
  ExpiresActive On
  ExpiresByType text/css "access plus 1 year"
  ExpiresByType application/javascript "access plus 1 year"
  ExpiresByType image/svg+xml "access plus 1 year"
</IfModule>
`;

fs.writeFileSync(path.join(root, 'public/.htaccess'), htaccess, 'utf-8');
console.log(`✅ 已生成 Apache public/.htaccess（含 ${servicesData.services.length} 条服务端 302 跳转规则）`);
