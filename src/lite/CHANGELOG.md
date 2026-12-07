# Changelog

本 scope 为 `lite`（执行档案展示站），版本号与 tag 由用户定，发布时用 `qtcloud-devops release --version lite/vX.Y.Z --changelog src/lite/CHANGELOG.md`。

## [Unreleased]

### Added

- 租户维度：`data/tenants.ts` 登记租户（量潮科技、量潮课堂），`Objective.tenant` 只在树根写一份；页面按租户分段，公司级卡不再重复租户名
- 量潮课堂租户进来：AI 创意班、生产实习班两组业务级目标（正本 `data/profile/quanttide-class/`）
- 根级目标用 `node--root` 统一成卡片，业务级当树根时不再没有底色

### Changed

- 一屏只铺公司目标与三条业务线入口，业务与职能默认收起，用原生 `<details>` 展开；收起时先报规模（几条关键结果、几个职能）
- 页头只留标题与一句话，三级的分工（定方向 / 定结果 / 做细分）并进级标，去掉图例与计数行
- 契约改成树：`Objective.parent` 与 `KeyResult.derivesFrom`（改为上级 KR 的 id 数组）都按 id 走，不再用文本当边；公司级关键结果的 id 即对应业务目标的 id
- 页面改成三级嵌套：公司级关键结果下直接接业务目标与它的关键结果，业务级关键结果下接细分自它的职能级关键结果；公司级关键结果与业务目标句同文时不再重复贴
- 排版重做：三级靠缩进与竖向脊线分层，正文左齐、编号退到右边缘，字号拉开到 13–30px（原来全挤在 11–17px）
- 补齐内容：公司级关键结果后的分解段、职能级关键结果的「细分自」出处不再丢
- `src/models/okr.test.ts` 改验树：租户只注册在一处、parent 链能否走到树根且不成环、公司级目标名与租户名一致、公司级关键结果有没有对应业务目标、职能级细分自的 KR 是否存在
- 守卫加反方向：正本「目标」「关键结果」两节的每一句都必须在页面上有着落，条目数也要对得上（原来只守「逐字不改写」，搬一半也算合格）

## [0.1.0-alpha.1] - 2026-12-07

### Added

- 初始化 lite 站点：三级 OKR（公司级 / 业务级 / 职能级）展示，契约 `src/models/okr.ts`，内容 `data/okr/` 一文件一对象
- 「文字不改写」守卫测试：页面文案须在执行档案正本 `data/profile` 里逐字命中
- `manifests/terraform/lite.tf`：OSS 桶 `qtcloud-execute-lite` + CDN `lite.execute.cloud.quanttide.com` + DNS
