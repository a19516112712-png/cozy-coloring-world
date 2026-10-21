# Tiny Animal Worlds 实际整改与部署准备交付

日期：2026-10-21（Asia/Shanghai）。本次完成了可证实的源码和数据修复及技术验收，**尚不能认定全站内容审核完成或可正式部署，也不代表 AdSense 已通过**。

## 项目保护与 Git

- 目录：`/Users/yuanfeng/Documents/建网站/cozy-coloring-world`。
- 初始分支 main；本地 HEAD 与刚 fetch 的 origin/main 都是 `ad6f8eb0`，领先/落后均为 0。
- 开始时已有 345 个修改/未跟踪路径条目，未覆盖或重置。完整原始补丁和文件备份在 `/Users/yuanfeng/Documents/建网站/tiny-animal-worlds-backup-20261021`。
- 分支：`fix/adsense-content-quality`。`25eceadb` 是保护原有 265 个源文件改动的基线提交，并非本次新修复。其后整改提交请用 `git log -2 --oneline` 查看。
- 未 push、未合并、未部署、未修改 Cloudflare 生产设置。原有 tsconfig.tsbuildinfo 的本地内容已从备份恢复，不计入整改提交。
- [完整本次修改文件清单](/Users/yuanfeng/Documents/建网站/cozy-coloring-world/reports/quality/changed-files.md)。报告及测试证据也保存在当前分支。

## 实际数据与统计口径

| 指标 | 实测数量与含义 |
|---|---|
| 涂色原始记录 / 生成详情页 | 2,026 / 2,026 |
| 有真实可下载插画的涂色记录 | 1,997；对应 1,946 个不同 WebP 路径 |
| 缺线稿的涂色记录 | 29；已有 SVG 占位卡，不是插画 |
| Word Search 原始记录 / 生成详情页 | 2,099 / 2,099 |
| 博客原始数据 / 当前目录有效数据 | 261 / 196；原始数据中的缺失路由未计入目录 |
| 实际生成博客详情页 | 205；其中 9 页不在当前目录数组中，见逐 URL 清单 |
| 全部导出 HTML 文件 | 5045，含验证文件、404、目录分页等，不等于内容记录数 |
| 当前 HTML 允许索引的内容页 | 4486；只是源码 robots 策略，绝非 Google 已收录数 |
| sitemap URL | 3898，不等于已收录数或全站可访问 URL 数 |

首页、About、Hero 统计取自共享数据；分类和目录继续从真实筛选结果计算数量，明确区分目录条目与下载插画。移除 29 页旧 Hero 硬编码数字、2,100 谜题硬编码数字及无依据的每周更新承诺。当前文档旧数字未作为验收依据。

## 重要修改及前后差异

| 文件 / 范围 | 原行为 | 实际修复 |
|---|---|---|
| data/coloring-pages.ts | 残词、双重 cute/coloring、原始 slug 正文、JPG 与真实 WebP 不符 | 2026 条记录的可证实字段修正；不改任何 ID、slug、图片路径；增加真实修改日期 |
| 原图逐一查看的 5 条记录 | Cat Cottage Beside Flower Gard、Cat Cafe Under Moonlig、Cute Bunny Artist Studio Pain、两个 Tiny Squirrel Operating a Fore | 分别改为花园小屋、月光咖啡馆、兔子绘画工作室、森林邮局、森林缆车；最后两张并非同一场景。标题、说明、alt、关键词同步更正 |
| 其余标题修复 | 末尾 Colo/Colori/Colorin；Unicorn-fairy-forest | 38 条自动去除明确截断的 Coloring 后缀；1 条规范空格与大小写；合计 44 条真实标题变更。另有 443 个候选待人工核对，不猜补词 |
| data/coloring-assets.json / lib/coloringAssets.ts | 根据文件名猜测格式和尺寸 | 根据文件实际格式与完整解码生成 1,975 个被引用资源清单；按实测 WebP、像素尺寸显示下载和 OG/schema 信息 |
| DownloadButton / ColoringCard / 详情页 | Download JPG、Downloaded!、预览裁切 | Download WebP；操作反馈为 Download started；详情图完整显示，按钮和实际扩展名一致 |
| 29 个占位 SVG 详情页 | 把 emoji 标题卡当成免费涂色图，出现下载与广告 | 保留 URL、原文件与 robots；显示 Artwork Unavailable，停用下载与广告并从 sitemap 移出；提供正常插画入口 |
| lib/coloringCatalog.ts / 详情模板 | 对重复说明轮换几种同义段落、按 slug 轮换场景段落 | 去掉制造表面差异的改写逻辑；保留真实元数据、打印方法、实测尺寸和具体页面说明。原内容仍有 35 组重复说明、14 组重复长说明，列入审核，不声称已全部原创 |
| data/wordSearches.ts | 指定 8 页承诺核能、化石燃料、节日、地标，但词表实际是动物词汇 | 按现有真实词表改为 Animal Vocabulary；保留原 URL 和全部主题词，不制作替代谜题。年龄改为带成人说明的建议 8+，不声称经过儿童测试 |
| 词表拼写 / 短语 | preensile、palemate、blackwhite | 50 条记录更正为 prehensile / palmate；28 条恢复为 black and white。允许短语，实际网格按全部字母重新生成。总计 84 条谜题记录变更（范围有重合） |
| Word Search 详情模板 | 固定词数 FAQ、Medium 也声称可逆向、统一称动物相关词 | 根据实际词数、网格尺寸、最长词和方向生成规则说明；区分方向难度与阅读难度，移除虚构学习效果和轮换段落 |
| lib/wordSearchUtils.ts | 已有用户未提交的确定性、完整放置实现 | 保留并真正验证现有实现；没有把已有修复算作本次新算法。明确错误抛出，四项独立边界测试也通过 |
| lib/wordSearchCatalog.ts | 根据词表和标题排序自动改变 noindex 集合 | 把开始时的集合固定为可审计数据，防止修正词表/标题时附带扩大 noindex。原有 551 个谜题 noindex 逐 URL 列出待确认 |
| Header / Footer / legal / metadata | 拆成 JSX 的旧 Cozy Coloring World 品牌，TinyAnimalWorlds 连写，33 页重复追加品牌 | 统一为 Tiny Animal Worlds；保留题材中合理出现的 cozy coloring 表述及既有社交账号句柄 |
| lib/seo.ts / schema.ts | 默认 image/jpeg、猜测尺寸、免费 PDF 承诺 | 使用实测 MIME/尺寸；无证据时省略尺寸；移除免费 PDF 承诺；metadata 与页面标题保持一致 |
| app/blog/cozy-interior-coloring-pages | canonical 指向另一篇博客 | 改为自身原 URL；没有迁移路由 |
| app/sitemap.ts / robots.ts | 未修改静态页也写构建当天 lastmod；禁止抓取 /_next/ | 静态页省略未知 lastmod；数据页按真实 updatedAt / 原日期；允许必要渲染资源；sitemap 与 canonical/可用资源一致 |
| scripts/submit-indexnow.mjs | 每次 build 自动向生产域名提交 URL | 默认不提交；须明确 INDEXNOW_SUBMIT=1，且 Cloudflare 分支为 main 才可自动运行。测试使用 npm run build:check 跳过生命周期；没有发出索引通知 |
| AdBanner / AdNavigationGuard / layout | Auto Ads 脚本可能在 SPA 切入无广告页后继续存在；错误宣称预留空间可保证 CLS | 脚本固定 ID；存在广告脚本时站内导航采用完整文档加载；删除 CLS 保证。实测从详情进入隐私页无残留脚本与广告 iframe |
| Privacy / Cookie Policy | 直接声称广告已经展示，包含无代码证据的 Google Ad Manager | 准确描述 AdSense 代码及投放条件；不声称已批准或已展示广告；保留原有如实创作说明 |
| public/_redirects | /* /404.html 404 被 Cloudflare 拒绝 | 只移除这条无效规则；保留 12 条既有跳转，无新增 301。实际不存在路径返回 404 |
| functions/api/download/free-coloring-pack.ts | 无条件把上游成功响应标为 PDF | 拒绝非 PDF MIME 的成功响应；保留流式、HEAD、Range 和 405 行为 |
| /admin/pinterest | 管理工具允许索引 | 只对这个明确管理页增加 noindex；没有批量处理分页、标签或详情 |

逐条真实变更见 [data-changes.json](/Users/yuanfeng/Documents/建网站/cozy-coloring-world/reports/quality/data-changes.json)。所有原始 ID、slug、涂色图路径均已与保护提交比较，未修改。

## 实际验证结果

| 检查 | 结果与范围 |
|---|---|
| Git 补丁 | git diff --check 通过；用户原始改动有独立备份和基线提交 |
| TypeScript | npm run typecheck 通过 |
| ESLint | npm run lint:all 通过，覆盖 app、components、lib、data、functions；Next 15 的 next lint 有弃用提示，未升级依赖 |
| Word Search 真实数据 | 2,099 / 2,099 技术通过，4,198 次确定性生成、20,981 个放置词；验证每格、边界、答案坐标、完整词数和允许方向 |
| 独立算法边界测试 | 4 / 4 通过：别名/重音、非法词、超限、重复词。与历史谜题结果分别报告 |
| 涂色资源 | 1,975 个唯一引用路径全部存在、格式与后缀一致、可完整解码；1,946 WebP、29 占位 SVG；WebP 尺寸为 1200×1552 或 1200×1553 |
| public 图片全量扫描 | 3015 个实际文件；0 缺失、0 后缀错配。原生 sharp 对 1 个后台备用 SVG 发生 Pango 字体错误，favicon ICO 原生不支持；两者在真实浏览器 Image.decode 中通过。因此原生全目录 check:assets 仍为部分受限，不伪报全绿 |
| 真实浏览器下载 | 点击 Download WebP，实际下载文件与源图逐字节相同；扩展名、magic、格式均为 WebP |
| 生产构建 | npm run build:check 通过；未运行生产 postbuild 通知或部署 |
| 静态导出 | 5045 个 HTML；全部详情页计数与真实源数据一致；13365 个输出文件；最大文件 1342494 字节，小于 Pages 的单文件限制 |
| 内部链接/图片/metadata | 0 缺失内部目标、0 缺失图片、0 metadata 检查错误；不等于对每条路径都发送了 HTTP 请求 |
| FAQ / sitemap / robots | 所有 JSON-LD 可解析、FAQ 文本与可见文字一致；3898 个 sitemap URL 无重复、无无效目标、无 noindex 目标，canonical 匹配 |
| 构建后的真实谜题页 | 2,099 个 HTML 网格逐字母 hash 和答案坐标与已验证数据相同 |
| 广告加载范围 | 4377 个 HTML 含脚本加载标记；noindex/错误页/法律页禁投检查 0 违规；真实浏览器验证详情→隐私页的跨页隔离。广告账户投放和 CMP 配置另行核实 |
| Pages Functions | Wrangler 4.142.0 本地编译通过，实际 workerd 运行通过；兼容日期采用本机支持的 2026-10-03，未修改生产设置 |
| Cloudflare 路由 | 首页/XML/TXT 200；不存在路径、两条既有 FAQ Functions 404；原跳转 308 指向真实页面；PDF HEAD 200、Range 206 且 magic %PDF-1.3、POST 405 |
| PDF 真实文件 | 下载并解析 102,530,616 字节，SHA-256 见 JSON；200 页内容流可读、200 页全部渲染，100 页插画、100 页空白；抽看第 1/50/100 页，不恢复入口、不覆盖远程文件 |
| NOT RUN | Search Console 账户配置与实际收录量、AdSense 审批/后台 Auto Ads/CMP 配置、Lighthouse 与真实 Core Web Vitals、远程 Preview/生产部署、443 张候选图的逐张语义审核及 2,005 条谜题候选的人工主题/年龄审核 |

构建与验证过程中发现的品牌重复、错 canonical、无效 404 规则均已修正后重跑。中间临时脚本曾有 maxBuffer、模块解析及新增 updatedAt 类型错误，修正后最终 TypeScript、ESLint、真实数据与导出验收通过。原生 Pango 限制单独保留，未通过改造图片或制造测试文件规避。

日志来自实际命令输出，仅清理终端回车和行尾空格；JSON 证据仅压缩排版，已验证每条结果和值不变。

证据：[真实数据](/Users/yuanfeng/Documents/建网站/cozy-coloring-world/reports/quality/content-validation.json)、[资源](/Users/yuanfeng/Documents/建网站/cozy-coloring-world/reports/quality/assets.json)、[产物](/Users/yuanfeng/Documents/建网站/cozy-coloring-world/reports/quality/export-validation.json)、[Cloudflare 运行时](/Users/yuanfeng/Documents/建网站/cozy-coloring-world/reports/quality/cloudflare-runtime.json)、[线上主机响应](/Users/yuanfeng/Documents/建网站/cozy-coloring-world/reports/quality/live-http.json)、[PDF](/Users/yuanfeng/Documents/建网站/cozy-coloring-world/reports/quality/pdf-validation.json)、[测试日志](/Users/yuanfeng/Documents/建网站/cozy-coloring-world/reports/quality/logs/build.txt)、[浏览器证据](/Users/yuanfeng/Documents/建网站/cozy-coloring-world/reports/quality/browser-validation.json)。

## 尚未解决及需人工决定

- [443 个标题审核候选](/Users/yuanfeng/Documents/建网站/cozy-coloring-world/reports/quality/title-review.json)：采用末尾词典/语法筛查，并非认定 443 个都错误。除 5 张重点原图外，不声称完成逐图画面匹配审核。
- [2,005 个谜题语义/年龄候选](/Users/yuanfeng/Documents/建网站/cozy-coloring-world/reports/quality/word-search-review.json)：主题文字重合度、长词和低龄标签用于筛查，有假阳性；技术放置正确不能替代内容审核。没有声称这些页面的主题/年龄全部正确。
- [319 组重复词表](/Users/yuanfeng/Documents/建网站/cozy-coloring-world/reports/quality/content-validation.json) 仍存在；不为保留数量编造差异，也未批量删除或合并。
- 两组历史重复 ID 涉及 4 个 URL，见 content-validation.json 的 knownIssues。按“不改 ID”的要求保留；React 列表 key 和详情排除改用 slug，避免把不同 URL 当成同一记录。
- 29 个缺插画条目已停止误导下载，但尚未补画；sitemap 移除不等于 noindex 或删除。
- 9 个已生成但目录未列出的博客保留原路由，待确认目录和收录意图。两份 Terms 内容并不完全等价，尚未合并。
- 两主机线上均 200、canonical 为非 www；未取得 Search Console 证据，不做强制切域。
- 本次新加 noindex 仅管理页；原有 551 个谜题、2 个涂色详情、2 个节日分类的策略需确认，均未扩大原历史集合。

需要审批/人工决定的具体 URL、证据和建议均在 [approval-urls.json](/Users/yuanfeng/Documents/建网站/cozy-coloring-world/reports/quality/approval-urls.json)，不包含任何已实施的新批量 301 或删除计划。**此分支应先作为本地和 Preview 审阅材料；内容候选尚多，不建议直接上线。**

## Cloudflare Preview 建议

1. 先审阅当前分支与上述内容清单；保护提交含开始前已有改动，不应把它们误认为本轮全部新做的改动。
2. 项目现有依赖不升级；在隔离环境用锁文件安装依赖。构建命令 `npm run build:check`，输出 `out`，保留项目根目录 `functions` 以让 Pages 打包函数。
3. Preview 分支建议 `fix/adsense-content-quality`。不要设置 INDEXNOW_SUBMIT=1。Preview 的访问限制或 noindex 应只限 Preview 主机，不能把限制带回正式域名；生产 canonical 保持现状。
4. 取得部署批准后，先核实 Pages 项目名和认证，再执行 `npx wrangler pages deploy out --project-name <已核实项目名> --branch fix/adsense-content-quality`。本次未执行，没有虚构 Preview URL。
5. Preview 上复核下载、15×15 熊猫网格、打印、空资源状态页、404、两条 FAQ Function、XML/TXT、现有 308 和 PDF 206；再决定是否进入生产审批。

官方限制：[Pages Limits](https://developers.cloudflare.com/pages/platform/limits/) 当前规定免费站点最多 20,000 个文件、单文件最多 25 MiB；实测 13,365 个文件、最大约 1.34 MB，均在限制内。外部 102 MB PDF 不复制进 out。

官方依据：[Cloudflare Redirects](https://developers.cloudflare.com/pages/configuration/redirects/) 明确 _redirects 不作用于已被 Functions 匹配的请求；[Functions Routing](https://developers.cloudflare.com/pages/functions/routing/) 说明函数路由与静态回退。本次以真实本地运行结果复核，没有仅凭 XML 工具报错推断 404。

拼写证据：[NPS Moose](https://www.nps.gov/romo/learn/nature/moose.htm) 使用 palmate；[Smithsonian 资料](https://repository.si.edu/bitstreams/99b2e137-4158-459f-a7d5-41402eadb2dd/download) 使用 prehensile。这里只修正词形，不把所有 monkey 都具有相同尾巴特征作为教学事实。

## 回滚

- 本地不要执行 reset --hard。最稳妥的是用保护提交 `25eceadb` 新建一个回滚 worktree/分支检查；本次整改提交也可在审阅后用 `git revert <整改提交>` 生成可回退记录，保留原有用户修改。
- 原始 main 的提交位置未改变。最初工作区的 tracked.patch、working-files.tar.gz、status.txt 均在外部备份目录；确需重建最初未提交状态时，在从 `ad6f8eb0` 新建的隔离目录应用补丁并还原归档，不覆盖当前目录。
- 尚未部署，所以生产无须回滚。将来部署后如需撤回，应在批准下回滚到 Cloudflare 前一个已知正常 deployment；不要切换到其他平台或更改域名代替回滚。
