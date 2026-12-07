# Changelog

本 scope 为 `lite`（执行档案展示站），版本号与 tag 由用户定，发布时用 `qtcloud-devops release --version lite/vX.Y.Z --changelog src/lite/CHANGELOG.md`。

## [Unreleased]

## [0.1.0-alpha.1] - 2026-12-07

### Added

- 初始化 lite 站点：三级 OKR（公司级 / 业务级 / 职能级）展示，契约 `src/models/okr.ts`，内容 `data/okr/` 一文件一对象
- 「文字不改写」守卫测试：页面文案须在执行档案正本 `data/profile` 里逐字命中
- `manifests/terraform/lite.tf`：OSS 桶 `qtcloud-execute-lite` + CDN `lite.execute.cloud.quanttide.com` + DNS
