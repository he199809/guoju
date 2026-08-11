# 国剧世代 · Chinese Drama Sedai

一个纯静态、零后端依赖的国产电视剧时间轴网站。

## 本地运行

直接双击 `index.html` 即可。也可以使用任意静态服务器：

```bash
python -m http.server 8080
```

然后打开 `http://localhost:8080`。

## 部署

整个文件夹直接上传到：

- Cloudflare Pages
- Vercel
- Netlify
- GitHub Pages
- 任意 Nginx / Apache 静态目录

无需 Node.js、数据库或构建步骤。

## 修改数据

所有电视剧数据都在 `data.js` 的 `DRAMAS` 数组中。每条记录包含：

- `title` 剧名
- `year` 首播年份
- `genres` 类型
- `rating` 评分
- `director` 导演
- `cast` 主演
- `desc` 简介
- `c1/c2` 海报渐变色

目前使用纯 CSS 渐变海报，因此项目不依赖外部图片版权资源。你可以之后将 `poster` 字段加入数据并改造 `app.js` 来接入自己的图片库。

## 设计

黑色档案馆视觉、荧光黄强调色、年代时间轴、类型地图、搜索/筛选、详情弹窗、随机作品、响应式布局。
