-- AI 可见性测评改为「客户提交申请 → 顾问在后台手动发起测评 → 联系客户交付」。
-- 申请与测评任务分开存：audits 仍是测评任务与报告，audit_requests 记录谁申请、由谁处理、是否已交付。
CREATE TABLE IF NOT EXISTS audit_requests (
  id            BIGSERIAL PRIMARY KEY,
  -- 与 audits.target_key 同一口径：域名去掉 www，品牌名加 brand: 前缀
  target_key    VARCHAR(255) NOT NULL,
  -- 客户输入的原文；domain / brand 二选一（输入品牌名时 domain 为空）
  target        VARCHAR(255) NOT NULL,
  domain        VARCHAR(255) NOT NULL DEFAULT '',
  brand         VARCHAR(255) NOT NULL DEFAULT '',
  contact_name  VARCHAR(20) NOT NULL,
  contact_phone VARCHAR(11) NOT NULL,
  -- 客户在表单里填的备注（主营产品、目标市场等），只给顾问参考，不影响测评方法
  customer_note VARCHAR(500) NOT NULL DEFAULT '',
  -- 顾问内部备注（沟通情况、客户关注点、交付方式）
  admin_note    TEXT NOT NULL DEFAULT '',
  -- pending 待测评 / running 测评中 / done 待交付 / failed 测评失败 / delivered 已交付 / cancelled 已取消
  status        VARCHAR(16) NOT NULL DEFAULT 'pending'
                CHECK (status IN ('pending', 'running', 'done', 'failed', 'delivered', 'cancelled')),
  audit_id      CHAR(32) NULL,
  lead_id       BIGINT NULL,
  ip            VARCHAR(64) NOT NULL DEFAULT '',
  source_page   VARCHAR(512) NOT NULL DEFAULT '',
  created_at    TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at    TIMESTAMPTZ NOT NULL DEFAULT now(),
  delivered_at  TIMESTAMPTZ NULL
);
CREATE INDEX IF NOT EXISTS idx_audit_requests_status_time ON audit_requests (status, created_at DESC);
CREATE INDEX IF NOT EXISTS idx_audit_requests_phone_target ON audit_requests (contact_phone, target_key, created_at DESC);
CREATE INDEX IF NOT EXISTS idx_audit_requests_audit ON audit_requests (audit_id);

-- 线索与申请关联：发起测评前线索还没有 audit_id，后台线索详情据此判断报告是否已生成。
ALTER TABLE leads ADD COLUMN IF NOT EXISTS audit_request_id BIGINT NULL;
CREATE INDEX IF NOT EXISTS idx_leads_audit_request ON leads (audit_request_id);
