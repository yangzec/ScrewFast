# ReflectivePlus

英文 B2B 询盘站。仓库只服务这个站，不从 ScrewFast 模板继续改。

## 目录

- `src/data/`：站名、邮箱、产品页、标准页、采购页。改文案先改这里。一个词只给一个页面。
- `src/pages/`：首页、产品、标准、采购、报价、404。没有多语言，没有 tag 页。
- `src/layouts/Base.astro`：页头、页脚、SEO 标题。
- `src/components/QuoteForm.astro`：询盘表单。提交只生成邮件草稿。

## 边界

- 不要写工厂真名，不要写 Yeagood。
- 不要把 ASTM、DOT、ECE、EN、ISO、SASO、SOLAS、GB/T 写成「本站已获证」。标准页只解释文件要什么。买家要报告时，在报价里单独提供。
- 首页只锁定 reflective sheeting。不要在首页 Title 或第一段再塞 conspicuity tape。
- 不要接没有确认过的第三方表单密钥。
- 站点语言保持英文。

## 命令

`pnpm install`，`pnpm dev`（端口 4322），`pnpm build`。
