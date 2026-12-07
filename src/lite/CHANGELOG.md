# Changelog

本 scope 为 `lite`（执行档案展示站），版本号与 tag 由用户定，发布时用 `qtcloud-devops release --version lite/vX.Y.Z --changelog src/lite/CHANGELOG.md`。

## [Unreleased]

### Changed

- 跟正本重写：九组关键结果按「一条一个结果、有刻度、判据即结果」重写，平均 50 字降到 18 字，最长 115 字降到 26 字；上一级不再写下一级的结果（生产实习、班委下沉到班级目标）
- `KeyResult.detail` 暂无用武之地：正本的关键结果已不再带「——」分解段，字段留着待用

## [0.1.0-alpha.2] - 2026-12-07

相对 0.1.0-alpha.1 的净变化。

### Added

- 租户维度：`data/tenants.ts` 登记（量潮科技、量潮课堂），`Objective.tenant` 只在树根写一份，页面按租户分段
- 量潮课堂租户进页面：课堂自己的目标与六条关键结果，AI 创意班、生产实习班挂在它下面
- 「看目标关系」：每个租户按级分三列画目标与连线（定方向 / 定结果 / 做细分），坐标与线按数据算，没引图库；图上只有目标，没有关键结果
- 关键结果的 `detail`：存正本「——」后面的分解
- 守卫加反方向：正本「目标」「关键结果」两节的每一句都必须在页面上有着落，条目数也要对得上（原来只守「逐字不改写」，搬一半也算合格）

### Changed

- 契约：三级是一棵树，`Objective.parent` 是唯一一条边、按 id 走；公司级关键结果的 id 即对应业务目标的 id
- 关键结果不建依赖关系：删掉 `KeyResult.derivesFrom`，正本里「——业务级「…」的细分」是引注，不进数据也不进页面
- 页面：一屏只铺公司目标与业务线入口，下级默认收起（原生 `<details>`，不用脚本、零按钮）；页头只留标题与一句话，三级分工并进级标
- 排版重做：缩进 + 竖向脊线分层，正文左齐、编号退到右边缘，字号拉开到 13–30px
- 跟正本同步：公司级三条改成各业务的位置判断；课堂业务级补五门课与各条判据；学习职能改成五门课版本

## [0.1.0-alpha.1] - 2026-12-07

### Added

- 初始化 lite 站点：三级 OKR（公司级 / 业务级 / 职能级）展示，契约 `src/models/okr.ts`，内容 `data/okr/` 一文件一对象
- 「文字不改写」守卫测试：页面文案须在执行档案正本 `data/profile` 里逐字命中
- `manifests/terraform/lite.tf`：OSS 桶 `qtcloud-execute-lite` + CDN `lite.execute.cloud.quanttide.com` + DNS
