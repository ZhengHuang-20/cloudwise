-- 线索去重 + 销售代表分配

-- 1) 分配字段：选中销售代表后写入姓名/手机号，便于在列表里看到归属
ALTER TABLE leads ADD COLUMN IF NOT EXISTS assignee_name VARCHAR(32) NOT NULL DEFAULT '';
ALTER TABLE leads ADD COLUMN IF NOT EXISTS assignee_phone VARCHAR(11) NOT NULL DEFAULT '';
ALTER TABLE leads ADD COLUMN IF NOT EXISTS assigned_at TIMESTAMPTZ NULL;

-- 2) 清理历史重复：同一天、同一手机号、同一测评目标的线索只保留最新一条
--    www.example.com 与 example.com 视为同一目标（去掉留言前缀后的 www.）
WITH ranked AS (
  SELECT id,
         row_number() OVER (
           PARTITION BY site_id, phone,
                        regexp_replace(message, '^AI 可见性测评：www\.', 'AI 可见性测评：'),
                        date_trunc('day', created_at AT TIME ZONE 'Asia/Shanghai')
           ORDER BY id DESC
         ) AS rn
    FROM leads
   WHERE message LIKE 'AI 可见性测评：%'
)
DELETE FROM leads l
USING ranked r
WHERE l.id = r.id AND r.rn > 1;
