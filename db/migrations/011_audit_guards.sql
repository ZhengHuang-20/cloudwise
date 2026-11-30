-- 防滥用：免费 AI 可见性测评的提交记录与限制名单
-- 目的：限制同一手机号/同一 IP 的测评次数，并允许管理员封禁手机号、IP 或域名。
CREATE TABLE IF NOT EXISTS audit_submissions (
  id BIGSERIAL PRIMARY KEY,
  phone TEXT NOT NULL,
  ip TEXT NOT NULL,
  target TEXT NOT NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);
CREATE INDEX IF NOT EXISTS idx_audit_submissions_phone ON audit_submissions (phone, created_at DESC);
CREATE INDEX IF NOT EXISTS idx_audit_submissions_ip ON audit_submissions (ip, created_at DESC);
CREATE INDEX IF NOT EXISTS idx_audit_submissions_created ON audit_submissions (created_at DESC);

CREATE TABLE IF NOT EXISTS audit_blocks (
  id BIGSERIAL PRIMARY KEY,
  kind TEXT NOT NULL CHECK (kind IN ('phone', 'ip', 'domain')),
  value TEXT NOT NULL,
  reason TEXT NOT NULL DEFAULT '',
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);
CREATE UNIQUE INDEX IF NOT EXISTS uq_audit_blocks_kind_value ON audit_blocks (kind, value);
