# 第二阶段当前整改计划

续接核对：2026-10-22（Asia/Shanghai）。从已有工作区继续，未重置或重做。

- [x] 读取第一阶段 README 与全部16份JSON，保留哈希和原始报告。
- [x] 核对5个核心文件、9篇博客及全部未提交源码差异；按逐字段记录检查165条涂色与10条谜题描述。
- [x] 29占位页面逐页状态、下载、广告、索引、sitemap、入链与本地/Git/备份原稿核查。识别1份同幅线稿恢复候选。
- [x] 319重复词表组逐组输出；53正常共享、42含明确错配证据、224待编辑；未改词表。
- [x] 原443标题候选分为A89/B323/C31；保留身份和图片路径，仅可靠证据修复。
- [x] 重复描述35组、长描述14组、标题7组评审及已查看图像的准确描述修复；66个未逐幅复核URL明确保留。
- [x] 9篇博客内容/入链/出链/sitemap逐页记录与可靠的共享尾段纠错。
- [x] 独立100页候选PDF与数字QA、5页人工视觉抽查；不覆盖原版、不上传。
- [x] 最后源码批次后完成构建、类型、Lint、真实谜题/导出、本地HTTP/浏览器；保存真实PASS/FAIL/NOT RUN。
- [x] 查明新增HTML来自food-bakery第5页，仅重跑失败的路由数量检查；未移除既有分页URL。
- [x] 最终报告、审批队列、工作区保护与本地交付整理。

待人工：29页临时noindex/其中1页恢复、B323原图、重复说明组66个URL、词库/主题选择、18页分类、9篇博客收录意图、PDF实物打印与远程替换；见 approval-queue.json。这些事项未经审批不自动应用。

已通过且相关源码未变的测试不重复。未来新源码批次只运行受影响检查；执行前记录输入hash，失败标FAIL，未执行标NOT RUN。审阅命令：

```sh
node scripts/quality/phase2/review-worktree.cjs
node scripts/quality/phase2/check-route-inventory.cjs
python3 scripts/quality/phase2/audit-export.py
```

完整历史测试命令在test-results.json。一次性迁移脚本不是待运行测试，已有保护阻止覆盖证据。当前停止等待人工审核；不push、不合并main、不部署Cloudflare。
