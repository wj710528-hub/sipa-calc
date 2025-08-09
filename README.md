# Sipa 投影机选型计算（PWA / GitHub Pages 版）

本包采用更稳的离线策略：导航 **缓存优先 + 后台更新（SWR）**，并内置 `offline.html` 兜底。

## 部署到 GitHub Pages
1. GitHub 新建 **Public** 仓库（例如 `sipa-calc`）。
2. 解压本包，提交根目录全部文件：
   ```bash
   git init
   git add .
   git commit -m "deploy"
   git branch -M main
   git remote add origin https://github.com/<你的账户>/sipa-calc.git
   git push -u origin main
   ```
3. 打开仓库 **Settings → Pages**：
   - Source: **Deploy from a branch**
   - Branch: **main / root**
   - 等几分钟得到 HTTPS 地址：`https://<你的账户>.github.io/sipa-calc/`
4. iOS Safari 访问该地址 → 分享 → **添加到主屏幕**。首次联网打开后即可离线使用。

## 本地调试
```bash
python3 -m http.server 8080
```
或使用 VS Code Live Server / nginx / Caddy（可配 HTTPS）。

## 更新发布
- 替换文件推送到 main；浏览器会后台更新缓存。
- 如需强制刷新，将 `sw.js` 中 `CACHE` 名改为新版本号。

## 文件清单
- `index.html`：主页面
- `manifest.json`：PWA 清单
- `sw.js`：Service Worker（v2-offline）
- `offline.html`：离线兜底页
- `icon-192.png`, `icon-512.png`：图标
- `.nojekyll`：禁用 Pages 的 Jekyll 处理
