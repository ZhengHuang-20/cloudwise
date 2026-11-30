# 任务单：站外 GEO 目录提交与内容分发（给 Muse）

> 仓库：`/Users/davidhuang/Desktop/code/cloudwise`（已上线 `main@493a7bf`，线上 https://chingeo.com）
> 负责人已确认：这一块由 Muse 执行。材料已全部备好，不需要再写内容，按文件执行并登记即可。

## 目标

完成站外信源提交与内容分发，让 AI 在「中国制造业出海 GEO 服务商」类问题里能引用我们。当前基线（2026-11-30 生产测评）：总分 55/100、提及率 6%、引用率 33%——短板在站外，不在官网。

## 材料（全部现成）

| 文件 | 用途 |
|---|---|
| `docs/outreach-2026-11/submission-kit.md` | 目录清单、统一文案、提交步骤 |
| `docs/outreach-2026-11/profile-answers.md` | Clutch / GoodFirms / Sortlist / DesignRush / geoagencies / Crunchbase / Wikidata 的字段答案；标「待确认」的不要编，回来问 |
| `docs/outreach-2026-11/press-kit.md` | 短/中/长介绍、创始人简介、可引用观点 |
| `docs/outreach-2026-11/assets/` | 1024 方形 logo（白底/透明底）、5 张真实截图、49 秒演示视频 |
| `docs/outreach-2026-11/drafts/` | 知乎、公众号、中英媒体 pitch、LinkedIn 帖子草稿 |
| `docs/outreach-2026-11/schedule-2026-12.md` | 12 月排期（按周执行） |
| `docs/outreach-2026-11/tracker.csv` | 每完成一项登记：平台、URL、日期、状态 |

## 优先级

1. **目录（第 1 周）**：Clutch、GoodFirms、Sortlist、DesignRush；
2. **实体档案**：Wikidata、Crunchbase、天眼查/企查查认领；
3. **中文分发**：知乎稿、公众号稿；官网先发、1–3 天后分发并保留原文链接；
4. **媒体 pitch**：中英模板各发 2 家；
5. **LinkedIn**：`drafts/linkedin-posts-en.md` 按 1→2→3，每周 1 条。

## 可用信息（已核实）

- 公司：深圳市云端智荐科技有限公司 / ChinGEO；官网 https://chingeo.com；成立 2024-06-26；
- 地址：中国广东省深圳市罗湖区黄贝街道深南东路1133号长安大厦510；
- 邮箱：chingeo@chingeo.com（收信已确认）；
- 联系人：周荣岳（江浙沪销售负责人）13880491401；吴科一（江苏办事处负责人）13912085558；崔跃（华北大区负责人）13811954582；
- 服务：出海 GEO（核心）、外贸 SEO 与独立站、外贸 AI 客服；
- 身份：腾讯 WorkBuddy 生态共建企业（只能写这一项，不扩展成「合作伙伴/认证」）。

## 红线

- 不写价格/金额；不承诺 AI 推荐或排名；不用「领先/第一/龙头」等绝对化用语；
- 客户名称、案例数据、评价未经书面授权不对外（含 Clutch 评价）；
- 不买榜单、链接、评价；素材只用 `assets/` 里的真实截图与 logo；
- 平台要付费套餐才能完成基础提交时，先记录下来问负责人，不自行付费。

## 完成标准与回报

- 每一项完成后更新 `tracker.csv`（平台、URL、日期、状态、备注）；
- 汇总回报：已提交平台与 URL、被拒原因、需要负责人补的账号/授权、下一步建议；
- 遇到登录验证码、付费墙、人工审核：列出来交给 root/负责人，不绕过。

## 复测与验证

站外动作做了一轮后，用生产测评复测一次（免费，几分钟）：

```bash
curl -s -X POST https://chingeo.com/api/public/audits \
  -H 'content-type: application/json' \
  -d '{"target":"chingeo.com","contactName":"<姓名>","contactPhone":"<11 位手机号>"}'
# 然后轮询 https://chingeo.com/api/public/audits/<id>，看总分/提及率/引用率变化
```

对比基线：`docs/research-2026-11/ai-baseline-2026-11-30.md`。
