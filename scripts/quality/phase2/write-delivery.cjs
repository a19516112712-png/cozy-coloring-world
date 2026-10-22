const fs=require('fs'),path=require('path');const dir=path.resolve('reports/quality/phase2'),read=n=>JSON.parse(fs.readFileSync(path.join(dir,n+'.json'))),link=(n,label=n)=>`[${label}](${path.join(dir,n)})`;
const fixes=read('coloring-fixes'),titles=read('title-classification'),words=read('word-list-groups'),ph=read('placeholder-pages'),blogs=read('unlisted-blogs'),pdf=read('pdf-candidate-qa'),exp=read('tests/export-validation').summary,qa=read('test-results'),dups=read('coloring-duplicates');
const header=`# Tiny Animal Worlds 第二阶段内容质量审核与发布阻断项

续接核对日期：2026-10-22（Asia/Shanghai，客户端日期）。工作区：\`/Users/yuanfeng/Documents/建网站/cozy-coloring-world\`；分支：\`fix/adsense-content-quality\`。

本轮可证实的修复、审核分组和独立 PDF 候选版已完成，**等待人工审核；不能据此认定全站内容质量或 AdSense 审批已通过**。未 push、未合并 main、未部署 Preview/生产、未修改生产域名或 Cloudflare 设置、未替换远程 PDF。没有批量删除/重定向 URL，也没有新增 noindex。

## 已完成的实际修改

- 涂色元数据修改 ${fixes.length} 条：137 条真实插画记录（120 条由实际图像查看支持，17 条由同幅图像 SHA-256 一致支持），以及 28 条占位标题的连字符/大小写规范。标题变化 121 条，description/longDescription/altText/keywords 各 137 条，tags 54 条。没有生成、替换或改动作品文件。
- 例如 \`cat-tea-room-with-pastries\` 实图为兔子；\`pie-cooling-on-windowsill\`、\`rainy-window-with-books\`、\`afternoon-tea-tray\` 与已核实的小熊露营图相同；其余真实图像别名也按实际场景修正。相同作品使用相同的准确说明，不伪造独特性。
- 10 条谜题描述的词数、难度、年龄标签和示例词与结构化数据冲突，已改为实际数据。**本轮没有替换任何词表、改变年龄字段或伪造新谜题**。全部网格/答案重跑，2,099 个 grid SHA 与第一阶段一致。
- 9 篇未列入目录的博客移除错误的 bear 通用尾段、180+/15 分类硬编码，并修正 RelatedArticles 的 currentSlug。保留未核实的场景正文用于审核，没有自动加入目录/sitemap。
- 三个校验脚本支持 \`QUALITY_REPORT_DIR\`，新证据写入本目录，原有 16 份 JSON 报告逐份校验 SHA-256 保持不变。

证据：${link('coloring-fixes.json','逐记录涂色修复前后对照')}、${link('word-search-fixes.json','10条谜题修复')}、${link('blog-fixes.json','博客修复')}、${link('worktree-review.json','5个核心文件及全部现存源码差异核对')}、${link('input-inventory.json','原始16份JSON哈希')}。

## 443 个原始标题候选

| 类别 | 数量 | 处理 |
|---|---:|---|
| A 有可靠证据可修复 | ${titles.summary.A} | 61 条原图支持的描述性命名，28 条占位标题格式规范；已应用，绝不意味着恢复了占位作品 |
| B 需要核对原图 | ${titles.summary.B} | 不猜补残词；保留 metadata 原文及全部历史 slug、ID、图片路径 |
| C 可能合法或误报 | ${titles.summary.C} | RV、Workspace、Storefront、Cookies 等词形/复合词可成立，保留；未把未查看的插画认证为正确 |

每条均交叉列出标题、文件名、altText、tags、keywords、longDescription、证据和动作，见 ${link('title-classification.json')}。原始候选中实际查看了 69 条图像记录；另外通过重复描述/标题组查看其他记录，总联系表 133 条，见 ${link('visual/index.json','真实原图联系表索引')}。

修复后词典筛查仍报 360 条：其中 5 条 A 类已正确命名但普通复数词/复合词仍被误报，另新增 1 个 Strawberries 误报。不能把筛查数量当作真实错误数量，见 ${link('title-screening-false-positives.json')}。不为清空筛查器而改写正确标题。

## 319 组重复词表

| 分类 | 组数 | 建议 |
|---|---:|---|
| 正常共享自然/探险主题 | 53 | 可以是不同动物角色共用词汇；不因重合直接判错 |
| 明确标签/词库错配证据 | 42 | 涉及 63 个有具体证据的 URL；其他组员不自动判错。先审批真实教学目标，再提供有依据词表或重写标题/主题 |
| 需编辑判断 | 224 | 情境变化不一定要求全部换词；核对是否实际承诺专门主题词汇 |

全部 319 组共 812 条记录，76 组跨动物、266 组跨主题；每组给出 URL、标题、动物、主题、实际词表、Jaccard=1 的重复程度、网格 hash 差异、语义差异和建议，按优先级排列，见 ${link('word-list-groups.json')}。例如螃蟹/小狗页面沿用包含 vulpine 的狐狸词表；Owl Blue Whale、Koala Fin Whale、Frog Solar System Tour 等具体主题未被现有动物词表交付。**42 是含明确证据的组数，不代表组内所有 URL 均错误。**

本轮词表变更为 0，未随机替词。10 条说明修复不改变网格，${link('grid-preservation.json')} 记录逐个网格比对。全部 2,005 条主题/年龄筛查候选的人工认证仍为 NOT RUN；技术放置正确不能替代教学适龄性审核。

## 29 个占位页面

29 页全部 HTTP 200，显示 Artwork Unavailable，仍 index,follow，sitemap 引用为 0，下载按钮和广告加载标记均为 0。全部仍有内部链接；因此移出 sitemap 并不能阻止发现或索引。每页来源 URL、相关推荐、分类/博客/其他入口完整列在 ${link('placeholder-pages.json')}。

| URL 路径 | 指向它的 HTML 页数 | 原稿/方案 |
${ph.records.map(r=>`| \`${r.url}\` | ${r.incomingCount} | ${r.recoveryStatus==='RECOVERY_SOURCE_IDENTIFIED_PENDING_APPROVAL'?'已识别同幅真实线稿，待恢复审批':'未找到可确认原稿，保留 URL'} |`).join('\n')}

\`cute-frog-bakery\`：实际查看历史 Pinterest JPEG、现有 Pinterest WebP 和站内 1200×1552 WebP，同一青蛙厨师/面包/杯子蛋糕构图；源图现用于 \`cute-frog-bakery-2\`。已找到可供恢复审核的同幅线稿，但未确认最初生成母版，需同时审批两个 URL 的重复作品关系。仅提出恢复方案，未更换图片路径或启用下载/广告。其余 28 页没有可确认映射的原稿。搜索范围包括本地工作区、可达 Git 历史和保留备份归档的文件名；没有声称搜索整台电脑或远程素材库，也未挪用 PDF 中相似主题插画。

${link('artwork-recovery.json','逐页恢复证据')}、${link('restoration-visual-evidence.json','青蛙恢复候选证据')}、${link('placeholder-noindex-recommendations.json','仅这29页的临时 noindex,follow 建议清单')}。**全部建议 approved=false/applied=false；青蛙页实际恢复并验收后撤销该建议。没有向其他 URL 扩大处理。**

## 重复说明、长说明、标题和博客

原 35 组重复说明中 26 组全部查看、其余组抽看代表图；原 14 组重复长说明中 8 组全部查看；7 组重复标题全部查看。仍有 66 个不同 URL 的原图未完成逐幅复核。相同图像可以共用准确描述；不同图像的 cute/cozy 泛化整段说明属于内容不足线索；真实下载格式/纸张步骤可以合理共用，不必刻意换同义词。

每组原文、图像 SHA、已查看/未查看 URL、修复前后及当前重复情况见 ${link('coloring-duplicates.json')}。修正 17 个别名页后出现相同作品的相同标题/说明是诚实映射，不算新增不同作品。18 个明确历史分类冲突（含原先已审的派/露营页）另列 ${link('category-review.json')}，原 category 字段保留，等待分类和分页兼容方案审批。

9 篇博客均保留、允许索引、未进目录与 sitemap，0 缺失内部链接；已有共享导航错误已修正，但具体场景道具仍需核实，未自动推广为合格目录内容：

| 博客 URL | 实际 article 词数 | 入站 HTML 数 | 目录 / sitemap |
${blogs.records.map(r=>`| \`${r.url}\` | ${r.articleWordCount} | ${r.incomingCount} | 否 / 否 |`).join('\n')}

逐页可见全文、标题、内链、关联插画及具体风险在 ${link('unlisted-blogs.json')}。例如 tiny-mouse 正文声称到站蒸汽火车/乘客，但已查看的插画尚不能支持该细节；这类正文未以猜测改写，需人工核图。

## PDF 候选与独立 QA

候选：${link('../../../output/pdf/taw-phase2-candidate/tiny-animal-worlds-100-illustrations-candidate-q90.pdf','本地100页插画候选PDF')}。该文件不在 public/out 中，未上传、未链接到网站、未替换原版。

| 项目 | 原版 | 候选 |
|---|---:|---:|
| 页数 | 200：奇数插画、偶数空白 | 100：原第1、3…199页，全部非空 |
| 字节 | ${pdf.sourceBytes.toLocaleString('en-US')} | ${pdf.candidateBytes.toLocaleString('en-US')} |
| 纸张 | US Letter，612×792 pt | 相同，逐页 MediaBox 保留 |
| 图片像素 / 源有效分辨率 | 2550×3300 / 300 dpi | 相同，不重采样 |
| 压缩 | 原 JPEG | JPEG Q90 RGB 4:4:4，体积减少 ${pdf.reductionPercent}% |

- 原版 SHA-256：\`${pdf.sourceSha256}\`
- 候选 SHA-256：\`${pdf.candidateSha256}\`

全部 100 页在 150 dpi 下渲染、校验尺寸/墨迹范围并对比原奇数页；最低图片 PSNR ${pdf.visualReview.minimumImagePsnrDb.toFixed(2)} dB、最低整页渲染 PSNR ${pdf.visualReview.minimumPageRenderPsnrDb.toFixed(2)} dB。人工查看候选第 1/25/50/75/100 页及对应原版/候选局部线条对照，未见可见断线或裁切。**实物打印 NOT RUN**；数字几何合格不代表具体打印机验收，建议 Fit to printable area，A4 需缩放适配。

完整独立 ${link('pdf-candidate-qa.json','PDF QA报告')} 和本地输出目录中的原版/候选渲染图保留。PDF 约 ${(pdf.candidateBytes/1048576).toFixed(2)} MiB，仍是独立大文件，不能直接纳入普通 Pages 资源部署包；远程替换需另行明确授权。

## 真实验收结果与剩余风险

| 检查 | 状态 | 实际范围 |
${qa.results.map(r=>`| ${r.name} | **${r.status}** | ${r.details.replaceAll('|','/')} |`).join('\n')}

完整命令、退出结果、日志和中间失败记录见 ${link('test-results.json')}。全 public 原生资源检查仍为 FAIL，不能因浏览器可解码就改记 PASS。浏览器初次测试写错了一个测试 URL、早期 favicon 请求/解码也曾失败；按真实 slug 和新查询参数复测通过，原图标未改，早期 favicon 失败根因未最终定位，记录保留。

当前实际产物：${exp.htmlFiles} HTML、${exp.assetFiles} 文件、sitemap ${exp.sitemapUrls} URL、最大资源 ${exp.largestFileBytes} 字节；0 缺失内链、0 缺失图片、0 metadata/schema/sitemap 检查错误。558 个原 noindex 集合完全一致，2,026 个涂色和2,099个谜题 URL 均保留。标题/标签修正使烘焙匹配数197→201，正常新增 \`/category/food-bakery/page/5\`；542→543个受影响分页中删除0，见 ${link('route-inventory-delta.json')} 和 ${link('route-and-index-preservation.json')}。原始“数量必须不变”的失败检查保留在 ${link('route-count-initial-failure.json')}，修正后只重跑了该失败检查，未重复已通过构建。

发布风险仍包括：29占位页允许索引且有入链；323个B类标题、66个重复说明组中的原图、224组词表语义仍待判断；42组中63个明确错配URL需编辑决策；18页历史分类冲突、9篇博客正文与目录意图待审；原有551谜题 noindex、重复ID等第一阶段事项继续保留。Search Console、AdSense/CMP、CWV、实物打印及远程 Preview/生产均未认证。

当前审批队列 ${read('approval-queue').summary.uniqueUrls} 个不同 URL（可能各有多个事项），见 ${link('approval-queue.json')}；标题核图/说明核图是人工审核请求，不是扩大 noindex 建议。第一阶段 ${link('../approval-urls.json','原审批清单')} 继续有效。本轮停在本地审阅，远程 Preview 和生产部署为 NOT RUN，没有虚构部署链接。

## 工作区保护与复核方式

第一阶段 README 和16份JSON保留为历史证据，原始备份目录不动；第二阶段开始前补丁与用户缓存另存 \`/Users/yuanfeng/Documents/建网站/tiny-animal-worlds-stage2-backup-20261021\`。构建产生的 tsconfig.tsbuildinfo 在结束前恢复为该备份原字节，既有未跟踪目录不删除。

后续只运行必要检查：审阅脚本可重跑；三个一次性迁移脚本带已执行保护，拒绝覆盖现有 before/after 证据。检查命令和范围见 ${link('PLAN.md','当前整改计划')}。PDF及大幅渲染图作为本地交付文件保留，不纳入 public/out；需要生产变更时另行审批。
`;
fs.writeFileSync(path.join(dir,'README.md'),header);
fs.writeFileSync(path.join(dir,'PLAN.md'),`# 第二阶段当前整改计划\n\n续接核对：2026-10-22（Asia/Shanghai）。从已有工作区继续，未重置或重做。\n\n- [x] 读取第一阶段 README 与全部16份JSON，保留哈希和原始报告。\n- [x] 核对5个核心文件、9篇博客及全部未提交源码差异；按逐字段记录检查165条涂色与10条谜题描述。\n- [x] 29占位页面逐页状态、下载、广告、索引、sitemap、入链与本地/Git/备份原稿核查。识别1份同幅线稿恢复候选。\n- [x] 319重复词表组逐组输出；53正常共享、42含明确错配证据、224待编辑；未改词表。\n- [x] 原443标题候选分为A89/B323/C31；保留身份和图片路径，仅可靠证据修复。\n- [x] 重复描述35组、长描述14组、标题7组评审及已查看图像的准确描述修复；66个未逐幅复核URL明确保留。\n- [x] 9篇博客内容/入链/出链/sitemap逐页记录与可靠的共享尾段纠错。\n- [x] 独立100页候选PDF与数字QA、5页人工视觉抽查；不覆盖原版、不上传。\n- [x] 最后源码批次后完成构建、类型、Lint、真实谜题/导出、本地HTTP/浏览器；保存真实PASS/FAIL/NOT RUN。\n- [x] 查明新增HTML来自food-bakery第5页，仅重跑失败的路由数量检查；未移除既有分页URL。\n- [x] 最终报告、审批队列、工作区保护与本地交付整理。\n\n待人工：29页临时noindex/其中1页恢复、B323原图、重复说明组66个URL、词库/主题选择、18页分类、9篇博客收录意图、PDF实物打印与远程替换；见 approval-queue.json。这些事项未经审批不自动应用。\n\n已通过且相关源码未变的测试不重复。未来新源码批次只运行受影响检查；执行前记录输入hash，失败标FAIL，未执行标NOT RUN。审阅命令：\n\n\`\`\`sh\nnode scripts/quality/phase2/review-worktree.cjs\nnode scripts/quality/phase2/check-route-inventory.cjs\npython3 scripts/quality/phase2/audit-export.py\n\`\`\`\n\n完整历史测试命令在test-results.json。一次性迁移脚本不是待运行测试，已有保护阻止覆盖证据。当前停止等待人工审核；不push、不合并main、不部署Cloudflare。\n`);
