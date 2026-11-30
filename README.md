# 任锦雯 · AI 产品实习生个人作品集

纯静态个人作品集网站（Blue Morpho 画廊极简风 + 动态振翅蝴蝶群），零后端依赖、支持直接托管于 GitHub Pages。

## 目录结构

- `index.html`：页面结构与各板块容器
- `styles.css`：Blue Morpho 纯白画廊排版、3D 文件夹与标本检视台样式
- `data.js`：全部文案、脱敏示例数据、项目链接与简历配置
- `butterflies.js`：60fps Canvas 动态多蝶种振翅与鼠标微风交互引擎
- `app.js`：3D 文件夹弹窗、职诊室与 AI 周报护栏交互演示、A Closer Look 标本检视台、邮箱一键复制
- `assets/`：形象照、双校风景与透明底校徽、PDF 简历
- `.nojekyll`：禁用 GitHub Pages 默认 Jekyll 构建，加快静态资源发布

## 本地预览

直接双击 `index.html` 即可在浏览器中查看，或启动本地静态服务：

```bash
python3 -m http.server 8765 --bind 127.0.0.1
```

访问 `http://127.0.0.1:8765`。
