import fs from 'node:fs';
import path from 'node:path';

const root = process.cwd();
const servicesData = JSON.parse(fs.readFileSync(path.join(root, 'src/data/services.json'), 'utf-8'));

const routeMap = {};
for (const s of servicesData.services) {
  routeMap[s.slug] = {
    name: s.name,
    url: s.affUrl,
    coupon: s.couponCode || '',
  };
}

const html = `<!doctype html>
<html lang="zh-CN">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <meta name="robots" content="noindex, nofollow, noarchive, nosnippet" />
  <title>正在前往第三方服务商 | 机场博客</title>
  <style>
    body { margin: 0; background: #FAF8F5; color: #1C1917; font-family: -apple-system, BlinkMacSystemFont, "PingFang SC", "Microsoft YaHei", sans-serif; line-height: 1.75; display: grid; place-items: center; min-height: 100vh; padding: 1.5rem; }
    .card { max-width: 540px; width: 100%; background: #FFFFFF; border: 1px solid #E7E0D6; border-radius: 12px; padding: 2rem; text-align: center; }
    .tag { display: inline-block; padding: 0.2rem 0.65rem; border-radius: 999px; background: #F3EFEA; color: #B45309; font-size: 0.8rem; font-weight: 600; margin-bottom: 0.8rem; }
    h1 { font-size: 1.45rem; margin: 0 0 0.75rem; }
    p { font-size: 0.92rem; color: #57534E; margin: 0 0 1.35rem; }
    .btn { display: inline-block; background: #B45309; color: #FFFFFF; text-decoration: none; padding: 0.7rem 1.4rem; border-radius: 8px; font-weight: 600; font-size: 0.92rem; }
    .btn:hover { background: #92400E; }
  </style>
</head>
<body>
  <div class="card">
    <span class="tag">第三方推广中转（非品牌官方）</span>
    <h1 id="go-title">正在前往第三方服务商站点</h1>
    <p id="go-desc">含推广链接，通过链接注册可能为本站带来佣金。本站仅作评测参考，不作退款、隐私、安全及服务质量承诺。</p>
    <a id="go-link" href="/" rel="nofollow sponsored noopener noreferrer" class="btn">若未自动跳转，请点击继续 &nearr;</a>
  </div>
  <script>
    (function () {
      var routes = ${JSON.stringify(routeMap)};
      var params = new URLSearchParams(window.location.search);
      var key = params.get('id') || params.get('target') || '';
      var item = routes[key];
      var link = document.getElementById('go-link');
      var title = document.getElementById('go-title');
      var desc = document.getElementById('go-desc');
      if (item) {
        if (title) title.textContent = '即将前往：' + item.name;
        if (item.coupon && desc) {
          desc.textContent += ' 参考优惠码：' + item.coupon + '。';
        }
        if (link) link.setAttribute('href', item.url);
        setTimeout(function () { window.location.replace(item.url); }, 400);
      } else {
        if (title) title.textContent = '未匹配到指定服务商';
        if (link) { link.textContent = '返回机场博客首页'; link.setAttribute('href', '/'); }
      }
    })();
  </script>
</body>
</html>
`;

fs.writeFileSync(path.join(root, 'public/go.html'), html, 'utf-8');
if (fs.existsSync(path.join(root, 'dist'))) {
  fs.writeFileSync(path.join(root, 'dist/go.html'), html, 'utf-8');
}
console.log('✅ 已生成 public/go.html 与 dist/go.html（支持 /go.html?target=<slug>）');
