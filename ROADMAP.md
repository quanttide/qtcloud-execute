# ROADMAP

v0.1.x：增加目标功能。

## 云端同步（2026-12-28 更新）

现状：云端 provider、系统级 API 网关与 Terraform state 已对齐：`/healthz`、`/lists` 等新路由 200，旧 `/api/*`、`/health` 网关路由已下线，lite 五个资源已入 state。云上 studio 站与介绍页仍是 09-03 版本；侧边栏、目标页只在本机。

待办：

1. 打 `studio/**` 标签发布侧边栏与目标页

待评审：

- `apps/qtcloud-execute/src/provider/docs/outcome.md`
- `docs/specification/matters/outcome.md`

（路径相对 quanttide-execute 领域根）
