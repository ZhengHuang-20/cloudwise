import React, { useCallback, useEffect, useMemo, useState } from 'react';
import {
  App as AntApp,
  Button,
  Card,
  Dropdown,
  Input,
  Modal,
  Table,
  Tabs,
  Tag,
  Tooltip,
} from 'antd';
import { ChevronDown, Download, Eye, RefreshCw, ShieldBan } from 'lucide-react';
import { api, formatTime } from '../../../lib/api';
import type { AuditRequest } from '../../../lib/audit';
import { PageTitle } from '../parts';
import { AuditGuardsDrawer } from './AuditsPanel';
import { AuditReportDrawer } from './AuditReportDrawer';

const PAGE_SIZE = 20;

const STATUS: Record<AuditRequest['status'], { text: string; color?: string }> = {
  pending: { text: '待测评' },
  running: { text: '测评中', color: 'processing' },
  done: { text: '待交付', color: 'warning' },
  failed: { text: '测评失败', color: 'error' },
  delivered: { text: '已交付', color: 'success' },
  cancelled: { text: '已取消' },
};

const TABS = [
  { key: 'open', label: '待处理' },
  { key: 'running', label: '进行中' },
  { key: 'done', label: '待交付' },
  { key: 'delivered', label: '已交付' },
  { key: 'cancelled', label: '已取消' },
  { key: 'all', label: '全部' },
];

/** 管理员：客户提交的测评申请。发起测评、查看报告、下载 PDF，并在联系客户后标记已交付。 */
export const AuditRequestsPanel: React.FC = () => {
  const { message, modal } = AntApp.useApp();
  const [status, setStatus] = useState('open');
  const [keyword, setKeyword] = useState('');
  const [page, setPage] = useState(1);
  const [rows, setRows] = useState<AuditRequest[]>([]);
  const [total, setTotal] = useState(0);
  const [counts, setCounts] = useState<Record<string, number>>({});
  const [loading, setLoading] = useState(true);
  const [viewId, setViewId] = useState<string | null>(null);
  const [guardsOpen, setGuardsOpen] = useState(false);
  const [noteTarget, setNoteTarget] = useState<AuditRequest | null>(null);
  const [noteValue, setNoteValue] = useState('');
  const [savingNote, setSavingNote] = useState(false);
  const [startingId, setStartingId] = useState<number | null>(null);

  const load = useCallback(
    async (silent = false) => {
      if (!silent) setLoading(true);
      try {
        const r = await api<{
          requests: AuditRequest[];
          total: number;
          counts: Record<string, number>;
        }>(
          `/api/admin/audit-requests?status=${encodeURIComponent(status)}&page=${page}&pageSize=${PAGE_SIZE}&q=${encodeURIComponent(keyword)}`,
        );
        setRows(r.requests);
        setTotal(r.total);
        setCounts(r.counts);
      } catch (e: any) {
        message.error(e.message);
      } finally {
        if (!silent) setLoading(false);
      }
    },
    [status, page, keyword, message],
  );

  useEffect(() => {
    load();
  }, [load]);

  // 有任务在跑时每 5 秒刷新一次，让顾问看到「待交付」出现
  const hasRunning = rows.some(
    (r) => r.status === 'running' || r.auditStatus === 'queued' || r.auditStatus === 'running',
  );
  useEffect(() => {
    if (!hasRunning) return;
    const timer = window.setInterval(() => load(true), 5000);
    return () => window.clearInterval(timer);
  }, [hasRunning, load]);

  const patch = async (r: AuditRequest, body: Record<string, unknown>, okText: string) => {
    try {
      await api(`/api/admin/audit-requests/${r.id}`, { method: 'PATCH', body });
      message.success(okText);
      load(true);
    } catch (e: any) {
      message.error(e.message);
    }
  };

  const run = async (r: AuditRequest) => {
    const start = async () => {
      setStartingId(r.id);
      try {
        const result = await api<{ id: string; created: boolean }>(`/api/admin/audit-requests/${r.id}/run`, {
          method: 'POST',
        });
        message.success(result.created ? '已发起测评，通常 1～3 分钟完成' : '同一目标已有测评在进行，已合并到该任务');
        load();
      } catch (e: any) {
        message.error(e.message);
      } finally {
        setStartingId(null);
      }
    };
    if (r.status === 'done') {
      modal.confirm({
        title: '重新测评？',
        content: '会生成一份新报告；旧报告仍保留在「测评记录」里。',
        okText: '重新测评',
        cancelText: '取消',
        onOk: start,
      });
      return;
    }
    await start();
  };

  const deliver = (r: AuditRequest) =>
    modal.confirm({
      title: '标记为已交付？',
      content: '确认已把 PDF 报告发给客户，并完成必要的解读说明。',
      okText: '标记已交付',
      cancelText: '取消',
      onOk: () => patch(r, { status: 'delivered' }, '已标记为已交付'),
    });

  const cancel = (r: AuditRequest) =>
    modal.confirm({
      title: '取消这份申请？',
      content: '取消后不会删除报告；如需继续处理，可以再恢复为待处理。',
      okText: '取消申请',
      cancelText: '返回',
      okButtonProps: { danger: true },
      onOk: () => patch(r, { status: 'cancelled' }, '已取消申请'),
    });

  const reopen = (r: AuditRequest) =>
    modal.confirm({
      title: '恢复为待处理？',
      content: '会清除与当前报告的关联，之后可以重新发起测评。',
      okText: '恢复待处理',
      cancelText: '取消',
      onOk: () => patch(r, { status: 'pending' }, '已恢复为待处理'),
    });

  const openNote = (r: AuditRequest) => {
    setNoteTarget(r);
    setNoteValue(r.adminNote);
  };

  const saveNote = async () => {
    if (!noteTarget) return;
    setSavingNote(true);
    try {
      await api(`/api/admin/audit-requests/${noteTarget.id}`, {
        method: 'PATCH',
        body: { adminNote: noteValue },
      });
      message.success('备注已保存');
      setNoteTarget(null);
      load(true);
    } catch (e: any) {
      message.error(e.message);
    } finally {
      setSavingNote(false);
    }
  };

  const tabItems = useMemo(
    () =>
      TABS.map((tab) => ({
        key: tab.key,
        label: `${tab.label}${counts[tab.key] ? ` ${counts[tab.key]}` : ''}`,
      })),
    [counts],
  );

  return (
    <>
      <PageTitle
        title="测评申请"
        description="客户在 /audit 提交的 AI 可见性测评申请。点「开始测评」后由系统完成测评；查看报告、下载 PDF，联系客户交付后标记为已交付。"
        extra={
          <>
            <Button icon={<ShieldBan size={14} />} onClick={() => setGuardsOpen(true)}>
              限制名单
            </Button>
            <Button icon={<RefreshCw size={14} />} onClick={() => load()}>
              刷新
            </Button>
          </>
        }
      />
      <Card variant="borderless" styles={{ body: { padding: 0 } }}>
        <div className="border-b border-separator px-4 pt-2">
          <Tabs
            activeKey={status}
            items={tabItems}
            onChange={(key) => {
              setStatus(key);
              setPage(1);
            }}
          />
        </div>
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-separator p-4">
          <div className="w-full sm:w-80">
            <Input.Search
              allowClear
              placeholder="搜索品牌、域名、联系人或备注"
              onSearch={(v) => {
                setPage(1);
                setKeyword(v.trim());
              }}
            />
          </div>
          <span className="text-caption text-label-secondary">共 {total} 条</span>
        </div>
        <Table<AuditRequest>
          rowKey="id"
          loading={loading}
          dataSource={rows}
          scroll={{ x: 1100 }}
          pagination={{
            current: page,
            pageSize: PAGE_SIZE,
            total,
            showSizeChanger: false,
            hideOnSinglePage: true,
            onChange: setPage,
          }}
          columns={[
            {
              title: '客户 / 测评对象',
              width: 300,
              render: (_, r) => {
                const title = r.reportBrand || r.brand || r.target;
                return (
                <div>
                  <div className="font-semibold">{title}</div>
                  {r.target !== title && <div className="break-all text-caption text-label-secondary">{r.target}</div>}
                  <div className="mt-1 text-caption tabular-nums">
                    {r.contactName} · {r.contactPhone}
                  </div>
                  {r.platforms && (
                    <div className="mt-1 text-caption text-label-secondary">关注平台：{r.platforms}</div>
                  )}
                  {r.customerNote && (
                    <div className="mt-1 line-clamp-2 text-caption text-label-secondary">客户备注：{r.customerNote}</div>
                  )}
                </div>
                );
              },
            },
            {
              title: '状态',
              width: 120,
              render: (_, r) => (
                <div>
                  <Tag color={r.status === 'done' && r.auditMode !== 'live' ? 'warning' : STATUS[r.status].color}>
                    {r.status === 'done' && r.auditMode !== 'live' ? '需重测' : STATUS[r.status].text}
                  </Tag>
                  {r.status === 'running' && r.auditStatus === 'queued' && (
                    <div className="mt-1 text-caption text-label-secondary">排队中</div>
                  )}
                  {r.status === 'failed' && r.auditError && (
                    <Tooltip title={r.auditError}>
                      <div className="mt-1 line-clamp-2 text-caption text-danger">{r.auditError}</div>
                    </Tooltip>
                  )}
                  {r.status === 'delivered' && r.deliveredAt && (
                    <div className="mt-1 text-caption tabular-nums text-label-secondary">{formatTime(r.deliveredAt)}</div>
                  )}
                  {r.adminNote && <div className="mt-1 line-clamp-2 text-caption text-label-secondary">备注：{r.adminNote}</div>}
                </div>
              ),
            },
            {
              title: '报告',
              width: 130,
              render: (_, r) => {
                if (r.score == null) return <span className="text-label-tertiary">—</span>;
                return (
                  <div>
                    <div className="font-semibold tabular-nums">
                      {r.score}
                      {r.level ? ` · ${r.level}` : ''}
                    </div>
                    {r.auditMode === 'sample' && <Tag color="warning">示例数据</Tag>}
                    {r.auditMode === 'site_only' && <Tag color="warning">仅官网</Tag>}
                  </div>
                );
              },
            },
            {
              title: '提交时间',
              dataIndex: 'createdAt',
              width: 170,
              render: (v: string) => <span className="tabular-nums text-label-secondary">{formatTime(v)}</span>,
            },
            {
              title: '操作',
              width: 310,
              render: (_, r) => {
                const canView = !!r.auditId && r.auditStatus === 'done';
                const canDeliver = r.status === 'done' && r.auditMode === 'live';
                const canRun = r.status === 'pending' || r.status === 'failed';
                const menuItems = [];
                if (r.status === 'done') menuItems.push({ key: 'rerun', label: '重新测评' });
                if (r.status === 'delivered' || r.status === 'cancelled') menuItems.push({ key: 'reopen', label: '恢复待处理' });
                if (r.status === 'pending' || r.status === 'failed' || r.status === 'done') {
                  menuItems.push({ key: 'cancel', label: '取消申请', danger: true });
                }
                if (menuItems.length > 0) menuItems.push({ type: 'divider' as const });
                menuItems.push({ key: 'note', label: '编辑备注' });

                return (
                  <div className="flex flex-wrap items-center gap-2">
                    {canRun && (
                      <Button size="small" type="primary" loading={startingId === r.id} onClick={() => run(r)}>
                        {r.status === 'failed' ? '重新测评' : '开始测评'}
                      </Button>
                    )}
                    {canView && (
                      <Button size="small" icon={<Eye size={14} />} onClick={() => setViewId(r.auditId!)}>
                        查看
                      </Button>
                    )}
                    {canView && r.auditId && (
                      <Button size="small" icon={<Download size={14} />} href={`/api/admin/audits/${r.auditId}/download`}>
                        PDF
                      </Button>
                    )}
                    {canDeliver && (
                      <Button size="small" type="primary" onClick={() => deliver(r)}>
                        标记已交付
                      </Button>
                    )}
                    <Dropdown
                      menu={{
                        items: menuItems,
                        onClick: ({ key }) => {
                          if (key === 'rerun') run(r);
                          else if (key === 'reopen') reopen(r);
                          else if (key === 'cancel') cancel(r);
                          else if (key === 'note') openNote(r);
                        },
                      }}
                    >
                      <Button size="small">
                        更多 <ChevronDown size={12} />
                      </Button>
                    </Dropdown>
                  </div>
                );
              },
            },
          ]}
        />
      </Card>

      <AuditReportDrawer id={viewId} onClose={() => setViewId(null)} />
      <AuditGuardsDrawer open={guardsOpen} onClose={() => setGuardsOpen(false)} />

      <Modal
        open={!!noteTarget}
        title="顾问备注"
        okText="保存"
        cancelText="取消"
        confirmLoading={savingNote}
        onOk={saveNote}
        onCancel={() => setNoteTarget(null)}
        width={560}
      >
        {noteTarget && (
          <div className="space-y-4">
            <div className="rounded-[10px] bg-canvas p-3">
              <div className="text-caption text-label-secondary">客户备注</div>
              <div className="mt-1 text-body">{noteTarget.customerNote || '客户未填写备注'}</div>
            </div>
            <div>
              <label htmlFor="audit-admin-note" className="field-label">
                内部备注
              </label>
              <Input.TextArea
                id="audit-admin-note"
                value={noteValue}
                onChange={(e) => setNoteValue(e.target.value)}
                maxLength={2000}
                showCount
                rows={5}
                placeholder="沟通情况、客户关注点、交付方式等；不会发给客户"
              />
            </div>
          </div>
        )}
      </Modal>
    </>
  );
};
