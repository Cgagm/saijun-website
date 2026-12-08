# 赛骏官网维护手册

> 核对日期：2026-12-08。本手册用于在没有 AI 协助的情况下继续维护网站。

## 1. 资产位置

| 内容 | 位置 |
|---|---|
| 网站源码 | `E:\网站`（纯静态，无需安装、无需编译） |
| 历史快照 | `E:\saijun-website-export`（zip + manifest + SHA256，每次改动新增，不覆盖） |
| 图片原图备份 | `E:\saijun-website-export\img-backup-20261208` |
| 上传工具 | `E:\tools\ossutil\ossutil-2.1.0-windows-amd64\ossutil.exe` |
| 上传配置 | `E:\tools\ossutil\config.cfg`（RAM 子账号 `oss-uploader`） |
| 线上存储 | 阿里云 OSS `saijun-official`（cn-beijing） |
| 线上域名 | `shanxisaijun.com`、`www.shanxisaijun.com`（CDN 加速） |

> 注意：`E:\网站\_backup`、`.trae-html-share-packages`、`.screenshots` 不是网站内容，不要上传。

## 2. 本地预览

不要直接双击 HTML（浏览器会拦截 JSON 读取）。任选一种静态服务器：

- 有 Python：在 `E:\网站` 执行 `python -m http.server 8000`，浏览器打开 `http://127.0.0.1:8000`
- 用 VS Code：安装 Live Server 插件，右键 `index.html` → Open with Live Server

## 3. 内容维护对照表

| 要改什么 | 改哪个文件 |
|---|---|
| 新闻列表 / 新闻详情 | `content/news.json` |
| 产品、车型、参数、图集 | `content/catalog.json` |
| 半挂车系列页封面 | `content/series.json` |
| 首页轮播图、联系方式 | `content/site.json` |
| 荣誉资质 | `content/honors.json` |
| 首页、产品页等页面结构/文案 | 对应 `*.html` |
| 多语言界面文案 | `assets/js/i18n.js` |
| 样式 | `assets/css/*.css` |

语言字段说明：`zh / en / ru` 为人工文案，`kk / ky / tg / tk / uz` 可先机器翻译；某语言缺失时会自动回退（`zh → en → ru`）。

## 4. 常见操作

### 4.1 新增或修改新闻

1. 编辑 `content/news.json`，按现有条目的字段补全。
2. 封面图放到 `assets/img/`，建议宽度 ≤ 1600px、体积 < 300KB。
3. 上传 JSON 和图片（见 4.4）。
4. 如线上没变化，按第 6 节处理缓存。

### 4.2 替换车型图片

- 最省事：用**同名文件**覆盖（路径不变，数据文件不用改）。
- 若要改名或加图：把新图放进 `assets/img/vehicles/`，同步修改 `content/catalog.json` 里该车型的 `cover` 和 `gallery` 数组。
- 半挂车系列页封面还要同步 `content/series.json`。

### 4.3 首页轮播 / 联系方式

编辑 `content/site.json`。轮播图放 `assets/img/`，联系方式支持电话、微信、WhatsApp、地址、营业时间。

### 4.4 上传到 OSS

在 PowerShell 执行（单文件）：

```powershell
E:\tools\ossutil\ossutil-2.1.0-windows-amd64\ossutil.exe -c E:\tools\ossutil\config.cfg --region cn-beijing cp "E:\网站\content\news.json" oss://saijun-official/content/news.json -f
```

批量上传某个目录（示例：全部图片）：

```powershell
E:\tools\ossutil\ossutil-2.1.0-windows-amd64\ossutil.exe -c E:\tools\ossutil\config.cfg --region cn-beijing cp "E:\网站\assets\img" oss://saijun-official/assets/img -r -f
```

> OSS 区分大小写，路径必须与 HTML/JSON 中完全一致。

### 4.5 发布后检查

1. 打开 `https://shanxisaijun.com/` 是否为 200。
2. 打开改动的页面，按 `Ctrl+F5` 强制刷新。
3. 图片是否正常显示（右键“在新标签页打开”能打开即正常）。

## 5. 备份（每次改动后做）

在 `E:\saijun-website-export` 新建：

- `shanxisaijun-website-full-年月日-时分秒.zip`
- `file-manifest-年月日-时分秒.csv`（路径|大小|修改时间）
- `SHA256-年月日-时分秒.txt`（zip 的 SHA256）

要求：**新建、不覆盖旧快照**。压缩包内容为 `E:\网站` 下除 `_backup`、`.trae-html-share-packages`、`.screenshots` 外的全部文件。

## 6. 缓存机制（最容易踩坑）

网站通过 CDN 加速，修改后可能仍显示旧内容。处理方式二选一：

1. **改版本号**（推荐，不需要阿里云权限）

   | 数据文件 | 由哪个 JS 加载 | 当前状态 |
   |---|---|---|
   | `content/site.json` | `assets/js/site.js` | 无版本参数 |
   | `content/news.json`、`content/models.json` | `assets/js/content.js` | 无版本参数 |
   | `content/catalog.json` | `assets/js/catalog.js` | 已有 `?v=20261209` |
   | `content/catalog.json`、`content/series.json` | `assets/js/series.js` | 已有 `?v=20261208` |
   | `content/honors.json` | `assets/js/honors.js` | 已有 `?v=22` |
   | `content/warranty.json` | `assets/js/warranty.js` | 无版本参数 |

   - 改 JS/CSS/图片：修改 HTML 中的 `?v=数字`，例如把 `content.js?v=34` 改成 `?v=35`。
   - 改 JSON 且线上没变化：在对应 JS 的 fetch 地址后加 `?v=当天日期`，例如
     `fetch('content/news.json?v=20261210', { cache: 'no-store' })`。
   - 注意：`cache: 'no-store'` 只禁止**浏览器**缓存，CDN 仍可能缓存，所以版本参数最可靠。
   - 改完 JS 后，必须把加载它的 HTML 里的 `?v=` 数字加 1，否则浏览器仍执行旧 JS。
2. **刷新 CDN**：阿里云 CDN 控制台 → 刷新预热 → 提交 URL。当前 RAM 子账号没有刷新权限，需要主账号操作，或给 `oss-uploader` 增加 CDN 刷新权限。

## 7. 常见故障

| 现象 | 原因 | 处理 |
|---|---|---|
| 打开 403，错误码 `UserDisable` | 阿里云账号欠费或风控停用 | 充值后等待恢复，必要时联系阿里云 |
| 域名解析到 `offline.specialcdnstatus.com` | CDN 域名被停用 | CDN 控制台启用域名，等待 DNS 缓存过期 |
| 改了内容线上不变 | CDN 缓存 | 按第 6 节改版本号或刷新 CDN |
| 图片 404 | 未上传，或路径大小写不一致 | 核对 OSS 上的 key 与代码中的路径 |
| 页面样式错乱 | CSS 未上传或版本号未更新 | 上传 CSS 并升级 `?v=` |
| HTTPS 证书到期 | 免费证书有效期至 2027-03-07 | 到期前在阿里云重新申请并绑定 |

## 8. 依赖与边界

- 网站为纯 HTML/CSS/JS，无构建步骤、无框架、无外部 CDN、无后端服务。
- 外部链接只有 WhatsApp、微信、抖音、工信部备案、公安备案，属正常业务链接。
- 报价组件 `assets/js/quote.js` 会访问 3 个国外 IP 归属地接口（`ipwho.is`、`ipapi.co`、`ipinfo.io`），用于判断显示电话还是 WhatsApp；2.6 秒超时后自动回退，不影响页面使用。若要彻底去掉外部请求，可删除 `quote.js` 中 `probe(...)` 相关的三段调用。
- 不依赖 Trae 或任何 AI 工具；上述文件与命令即可完成全部维护。
- 内容后台（可视化管理系统）尚未建设，目前通过编辑 JSON + 上传 OSS 维护。

## 9. 2026-12-08 核对结果

- 13 个 HTML 页面本地独立服务器访问全部 200。
- 7 个 JSON 数据文件语法全部正常。
- 全站内部链接、图片、脚本、样式引用无缺失，无大小写不一致。
- 无 Trae 专用路径、无绝对本地路径、无外部 CDN 依赖。
- 最新快照 `shanxisaijun-website-full-20261208-094729.zip` 可正常打开，包含全部页面、数据与图片。
