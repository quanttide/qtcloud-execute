# qtcloud-execute lite（执行档案展示站）

执行云的对内展示端：把执行档案仓里已定的三级 OKR 摆成一棵树——公司级关键结果就是一条业务线的入口，
业务级关键结果下面挂细分到它的职能级关键结果。

- 域名：`lite.execute.cloud.quanttide.com`（CDN → OSS 桶 `qtcloud-execute-lite`）
- 内容正本：`data/profile` 子模块（公司级 `quanttide-tech/index.md`、业务级各业务 `index.md`、职能级 `learn.md` / `product.md`）
- 部署：`.github/workflows/deploy-lite.yml`，推 `lite/*` tag 触发；基础设施见 `manifests/terraform/lite.tf`

## 契约

`src/models/okr.ts` 定形状（Objective / KeyResult），内容在 `data/okr/` 一文件一对象，页面只认形状。
三级是一棵树，两条边都按 id 走、不用文本：

- `Objective.parent`：上级目标的 id，公司级不填；
- `KeyResult.derivesFrom`：职能级细分自上级哪几条关键结果（数组，一条业务级结果常被拆到两条职能线上）。

公司级到业务级还有一层 id 约定：公司级关键结果的 id 就是它对应业务目标的 id（`qtdata` / `qtclass` / `qtcloud`），
业务目标的 `parent` 指回公司级目标。页面上这笔边直接画成缩进嵌套，公司级那行不再重复贴业务目标句。

「关键结果」之后的章节（任务、事项、现状与背景、已暂缓）不进契约，也不进页面：它们属于工作日志与路线图。

## 页面

一屏只铺一件事：公司目标加三条业务线入口。每条入口收起时先报规模（几条关键结果、几个职能），
点开才展开这条业务的目标、关键结果与细分到它的职能级关键结果。展开靠原生 `<details>`，不用脚本、没有按钮，
内容始终在文档里（搜索、无脚本阅读都拿得到）。级标自带这级的分工（定方向 / 定结果 / 做细分），页头不再单列图例。

## 开发与验收

```bash
npm ci
npm run dev      # 本地预览
npm run build    # tsc -b + vite build
npm run lint
npm test         # 双向守卫：页面文字须在正本里逐字出现，正本的每句也须在页面上有着落
```

两个方向都要守。只守「不改写」时「搬一半」也算合格——公司级关键结果的分解段就这样丢过一次，
所以 `tests/okr-source.test.ts` 还比对「关键结果」的条目数、并逐句查正本里的话有没有进页面。

`src/models/okr.test.ts` 管形状：三级各接谁、parent 链能不能走到公司级、公司级关键结果的 id 有没有对应业务目标、
职能级关键结果标了细分自谁且那几条存在。

`tests/okr-source.test.ts` 读 `../../../data/profile`（相对本目录），只 clone 了本仓时自动跳过。
