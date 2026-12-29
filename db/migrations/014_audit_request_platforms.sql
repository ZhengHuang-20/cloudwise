-- 测评申请表单新增「关注哪些 AI 平台」（多选、选填），只给顾问参考，不影响测评方法。
-- 存平台名，用顿号分隔（如 ChatGPT、Gemini）；空串表示客户没有选。
ALTER TABLE audit_requests ADD COLUMN IF NOT EXISTS platforms VARCHAR(100) NOT NULL DEFAULT '';
