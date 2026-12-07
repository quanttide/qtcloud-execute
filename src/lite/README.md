# qtcloud-execute lite（执行档案展示站）

执行云的对内展示端：一屏三分，把执行档案仓里已定的三级 OKR 摆出来——公司级、业务级、职能级。

- 域名：`lite.execute.cloud.quanttide.com`（CDN → OSS 桶 `qtcloud-execute-lite`）
- 内容正本：`data/profile` 子模块（公司级 `quanttide-tech/index.md`、业务级各业务 `index.md`、职能级 `learn.md` / `product.md`）
- 部署：`.github/workflows/deploy-lite.yml`，推 `lite/*` tag 触发；基础设施见 `manifests/terraform/lite.tf`

## 契约

`src/models/okr.ts` 定形状（Objective / KeyResult），内容在 `data/okr/` 一文件一对象，页面只认形状。
三级不是引用关系：职能级的关键结果用 `derivesFrom` 标注它细分自哪条业务级关键结果，`src/models/okr.test.ts` 会验这条。

## 开发与验收

```bash
npm ci
npm run dev      # 本地预览
npm run build    # tsc -b + vite build
npm run lint
npm test         # 含「文字不改写」守卫：每条目标与关键结果须在 data/profile 正本里逐字出现
```

`tests/okr-source.test.ts` 读 `../../../data/profile`（相对本目录），只 clone 了本仓时自动跳过。
