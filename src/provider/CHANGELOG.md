# Changelog

本文件仅记录 **provider（量潮任务执行服务端，Go + FC 3.0）** 的版本变更。studio / cli 各自维护自己的 CHANGELOG。

## [0.2.0-alpha.1] - 2026-12-28

### Changed

- 健康检查端点 `/health` → `/healthz`（源码与 API 文档同步）

### Breaking

- API 路由去除 `/api` 前缀（cli / studio 仓储路径已同步迁移）：
  - `GET /api/lists` → `GET /lists`
  - `GET /api/lists/{id}/tasks` → `GET /lists/{id}/tasks`
  - `PUT /api/lists/{id}/tasks/{taskId}` → `PUT /lists/{id}/tasks/{taskId}`
  - `DELETE /api/lists/{id}/tasks/{taskId}` → `DELETE /lists/{id}/tasks/{taskId}`

### 部署记录

- 原 `0.1.0-alpha.5` 撤回：预发布标识低于 GA `0.1.0`，SemVer 排序失效，改发 `0.2.0-alpha.1`。
- FC 已运行本构建（`/healthz` 200、`/health` 404）。
- `Deploy Provider` 曾因 `qtcloud-execute-lite` 桶不在 Terraform state 失败；plan 已限定 provider 资源，lite 五个资源已 `terraform import` 收敛。
- 系统级 API 网关已切到 `/lists` 等新路径，下线旧 `/api/*` 与 `/health` 路由；线上 `/healthz`、`/lists` 返回 200。

## [0.1.0] - 2026-09-03

### 首个正式版

自 `0.1.0-alpha.4` 转正（GA 与 alpha.4 构建一致）。自 alpha.1 以来的完整能力：

- 任务清单 API：`GET /api/lists`、`GET /api/lists/{id}/tasks`、`PUT upsert`、`DELETE` 任务（`0.2.0-alpha.1` 起去除 `/api` 前缀，见该条目）
- 数据源抽象（local / OSS）；FC 3.0 容器化部署 + Terraform IaC；数据文件 `data/tasks.json` 存 OSS
- Task 模型：id/title/description/status/priority（Executor/Outcome 等规格字段演进中，见 docs/specification）

## [0.1.0-alpha.4] - 2026-09-03

- provider：新增 `DELETE /api/lists/{id}/tasks/{taskId}` 端点（`Repository.DeleteTask` + handler + 路由），清单/任务不存在返回 404

## [0.1.0-alpha.3] - 2026-09-03

- provider：移除 `Task.Category` 字段（`json:"category,omitempty"`）——API 不再接受/返回分类，存量数据文件中的 `category` 键反序列化时忽略、写回时清除

## [0.1.0-alpha.2] - 2026-08-23

- fix(provider)：运行时任务数据 OSS 桶更名为 `qtcloud-execute-provider`（原 `qtcloud-execute-data`），并同步 FC 环境变量 `ALIYUN_OSS_BUCKET`
- fix(provider)：修正 OSS 远程 state 未迁移导致的首次 apply 冲突——迁移本地 studio state 到 `quanttide-terraform-state/qtcloud-execute/terraform.tfstate`，收敛 FC 资源入 state
- 验证：`provider/v0.1.0-alpha.1` 部署成功（build 58s + Terraform apply 33s 绿），FC 端点 `/health`、`/api/lists` 正常

## [0.1.0-alpha.1] - 2026-08-23

- provider：新增 `src/provider/Dockerfile`（多阶段静态构建 + alpine 运行）+ `docker-compose.yml`（本地一键起，挂载 `data/tasks.json`）
- provider：IaC 追加 FC 3.0 部署（`manifests/terraform/fc.tf`）——runtime `custom-container` 容器 + 运行时 OSS 数据桶 `qtcloud-execute-provider`；`main.tf` 切换到 OSS 远程 state（`quanttide-terraform-state`）
- provider：新增 `.github/workflows/deploy-provider.yml`（`provider/*` tag → 构建镜像推 ACR → Terraform apply 到 FC）；`.quanttide/devops/contract.yaml` 增加 `provider` scope
- 验证：`terraform validate` 通过、`docker build` + 容器运行 `health`/`/api/lists`/404 均正常
