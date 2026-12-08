# 陕西赛骏专用车 · 官方网站（静态站）

纯 HTML / CSS / JavaScript 静态站点，无构建步骤、无框架依赖，可直接部署到任意静态托管。

## 目录结构

```
index.html              首页
about.html              关于我们
products.html           产品总览（4 大业务分类）
trailer-series.html     半挂车系列
tractor-series.html     牵引车系列
model.html              车型详情
used-cars.html          二手车
service-center.html     服务中心
warranty.html           质保政策
honors.html             荣誉资质
news.html               新闻中心
article.html            新闻详情
content/                可维护的 JSON 内容（新闻、车型、首页轮播、联系方式等）
assets/css/             样式
assets/js/              页面渲染与交互脚本
assets/img/             图片
assets/media/           资质证书、专利、视频等媒体文件
experience/             互动体验页面
maintenance/            维护资料
```

## 本地预览

直接双击 `index.html` 即可；或在本目录启动任意静态文件服务器。

## 内容维护

所有可变内容都在 `content/` 下的 JSON 文件里：

| 文件 | 内容 |
| --- | --- |
| `news.json` | 新闻 / 资讯 |
| `catalog.json` | 车型库（参数、图集、亮点） |
| `models.json` | 产品页四大业务分类 |
| `series.json` | 半挂车系列页版式与封面 |
| `site.json` | 首页轮播、联系方式 |
| `honors.json` | 荣誉资质 |
| `warranty.json` | 质保条款 |

修改 JSON 后刷新页面即可看到更新；线上站点需同步上传并更新 `?v=` 版本参数以绕过 CDN 缓存。

## 部署

- 国内正式站：阿里云 OSS + CDN（`shanxisaijun.com`）
- 海外访问：GitHub Pages（本仓库）

## 说明

- 站点不依赖任何外部框架或构建工具
- 图片与媒体均为站点自有素材
- 维护手册见 `maintenance/manual-zh.md`
