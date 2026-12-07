# ============================================================
# 执行档案 lite（lite.execute.cloud.quanttide.com）
#
# 内容：src/lite 构建产物——执行档案的三级 OKR（公司级 / 业务级 / 职能级），
# 内容正本在 quanttide-execute 的 data/profile 子模块。
#
# 部署链路（.github/workflows/deploy-lite.yml）：
#   lite/* tag → Actions（npm ci + vite build + ossutil cp）→ 本桶（静态网站托管）
#   → 阿里云 CDN（lite.execute.cloud.quanttide.com）→ 用户浏览器
#
# 说明：
#   - 桶与 CDN 沿用本仓 studio/site 的做法：桶关闭 BlockPublicAccess 后设 public-read，
#     CDN 直接回源 OSS 静态网站端点。
#   - 证书：lite.execute.cloud.quanttide.com 是三层子域，*.cloud.quanttide.com 通配证书
#     不覆盖，须 acme.sh 单域名证书；续期绑定脚本 ~/.acme.sh/deploy-cdn-cert-execute-cloud-lite.sh
#     （与 course-lite / data-cloud-lite 同款）。
#   - 前置：quanttide.com 已完成 ICP 备案。
#   - 状态：2026-12-07 首次上线时 terraform provider 从 GitHub 下载被限流（44 KB/s），
#     本清单的资源由 aliyun CLI / ossutil 按同一配置手工创建并生效；待 provider 可装后
#     执行 terraform import 收敛 state（四资源：bucket / public_access_block / cdn_domain / alidns_record，
#     cdn_domain_config.lite_https_force 亦同理）。
# ============================================================

resource "alicloud_oss_bucket" "lite" {
  bucket = var.lite_bucket_name

  # 静态网站托管：index.html 为入口，SPA 深链接回退首页
  acl = "public-read"

  website {
    index_document = "index.html"
    error_document = "index.html"
  }

  tags = {
    App = "qtcloud-execute-lite"
    Env = "production"
  }
}

# 同 studio/site：新桶默认开桶级 BlockPublicAccess，会让 public-read 失效（403）
resource "alicloud_oss_bucket_public_access_block" "lite" {
  bucket              = alicloud_oss_bucket.lite.bucket
  block_public_access = false
}

resource "alicloud_cdn_domain_new" "lite" {
  domain_name = var.lite_cdn_domain
  cdn_type    = "web"
  scope       = "global"

  sources {
    type     = "oss"
    content  = format("%s.%s", alicloud_oss_bucket.lite.bucket, alicloud_oss_bucket.lite.extranet_endpoint)
    port     = 80
    priority = 20
  }
}

# 强制 HTTPS：证书绑定后 HTTP 301 到 HTTPS
resource "alicloud_cdn_domain_config" "lite_https_force" {
  domain_name   = alicloud_cdn_domain_new.lite.domain_name
  function_name = "https_force"
  function_args {
    arg_name  = "enable"
    arg_value = "on"
  }
}

# ── DNS：CNAME 接入 ─────────────────────────────────────────

resource "alicloud_alidns_record" "lite" {
  domain_name = "quanttide.com"
  rr          = "lite.execute.cloud"
  type        = "CNAME"
  value       = alicloud_cdn_domain_new.lite.cname
  ttl         = 600
}
