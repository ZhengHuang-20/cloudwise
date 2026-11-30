import React, { useCallback, useEffect, useState } from 'react';
import { App as AntApp, Button, Card, Drawer, Dropdown, Empty, Input, Popconfirm, Select, Skeleton, Table, Tag } from 'antd';
import { ChevronDown, Download, Eye, ShieldBan } from 'lucide-react';
import { api, formatTime } from '../../../lib/api';
import type { AuditJob } from '../../../lib/audit';
import { AuditResult } from '../../home/VisibilityAudit';
import { PageTitle } from '../parts';

interface AuditRow {
  id: string;
  target: string;
  brand: string;
  status: 'queued' | 'running' | 'done' | 'failed';
  mode: 'live' | 'sample' | 'site_only' | null;
  score: number | null;
  level: string;
  error: string;
  contactName: string;
  contactPhone: string;
  createdAt: string;
}

const STATUS: Record<AuditRow['status'], { text: string; color?: string }> = {
  queued: { text: '排队中' },
  running: { text: '进行中', color: 'processing' },
  done: { text: '已完成', color: 'success' },
  failed: { text: '失败', color: 'error' },
};

const PAGE_SIZE = 20;

const ReportDrawer: React.FC<{ id: string | null; onClose: () => void }> = ({ id, onClose }) => {
  const [job, setJob] = useState<AuditJob | null>(null);
  const [error, setError] = useState('');
  useEffect(() => {
    if (!id) return;
    setJob(null);
    setError('');
    let alive = true;
    api<AuditJob>(`/api/admin/audits/${id}`)
      .then((j) => alive && setJob(j))
      .catch((e) => alive && setError(e.message));
    return () => {
      alive = false;
    };
  }, [id]);
  return (
    <Drawer open={!!id} onClose={onClose} size={Math.min(1100, window.innerWidth)} title="AI 可见性测评报告">
      {error ? (
        <Empty image={Empty.PRESENTED_IMAGE_SIMPLE} description={error} />
      ) : !job ? (
        <Skeleton active />
      ) : job.report ? (
        <AuditResult report={job.report} />
      ) : (
        <Empty image={Empty.PRESENTED_IMAGE_SIMPLE} description={job.status === 'failed' ? `测评未完成：${job.error || '失败'}` : '测评仍在进行中'} />
      )}
    </Drawer>
  );
};


const KIND_LABEL: Record<'phone' | 'ip' | 'domain', string> = { phone: '手机号', ip: 'IP', domain: '域名' };

interface AuditBlock {
  id: number;
  kind: 'phone' | 'ip' | 'domain';
  value: string;
  reason: string;
  createdAt: string;
}

interface RecentSubmission {
  phone: string;
  ip: string;
  n: number;
  lastAt: string;
}

/** 管理员：防滥用限制名单（限制手机号 / IP / 域名）与最近 7 天提交最多的来源。 */
const AuditGuardsDrawer: React.FC<{ open: boolean; onClose: () => void }> = ({ open, onClose }) => {
  const { message } = AntApp.useApp();
  const [blocks, setBlocks] = useState<AuditBlock[]>([]);
  const [recent, setRecent] = useState<RecentSubmission[]>([]);
  const [kind, setKind] = useState<'phone' | 'ip' | 'domain'>('phone');
  const [value, setValue] = useState('');
  const [reason, setReason] = useState('');
  const [loading, setLoading] = useState(false);

  const load = useCallback(async () => {
    setLoading(true);
    try {
      const r = await api<{ blocks: AuditBlock[]; recent: RecentSubmission[] }>('/api/admin/audits/blocks');
      setBlocks(r.blocks);
      setRecent(r.recent);
    } catch (e: any) {
      message.error(e.message);
    } finally {
      setLoading(false);
    }
  }, [message]);

  useEffect(() => {
    if (open) load();
  }, [open, load]);

  const add = async () => {
    if (!value.trim()) {
      message.warning('请填写要限制的手机号 / IP / 域名');
      return;
    }
    try {
      await api('/api/admin/audits/blocks', { method: 'POST', body: { kind, value, reason } });
      message.success('已加入限制名单');
      setValue('');
      setReason('');
      load();
    } catch (e: any) {
      message.error(e.message);
    }
  };

  const remove = async (id: number) => {
    try {
      await api(`/api/admin/audits/blocks/${id}`, { method: 'DELETE' });
      message.success('已移除');
      load();
    } catch (e: any) {
      message.error(e.message);
    }
  };

  return (
    <Drawer open={open} onClose={onClose} width={Math.min(760, window.innerWidth)} title="免费测评限制名单">
      <p className="mb-3 text-caption text-label-secondary">
        已默认限制：同一手机号 24 小时最多 2 次、同一 IP 24 小时最多 5 次、同一 IP 每小时最多 4 次（登录客户不受限）。被限制的访客会看到「当前无法提供免费测评，请预约诊断会沟通」。
      </p>
      <div className="mb-4 flex flex-wrap gap-2">
        <Select
          value={kind}
          onChange={setKind}
          options={[
            { value: 'phone', label: '手机号' },
            { value: 'ip', label: 'IP' },
            { value: 'domain', label: '域名' },
          ]}
          style={{ width: 110 }}
        />
        <Input
          value={value}
          onChange={(e) => setValue(e.target.value)}
          placeholder={kind === 'phone' ? '例如 13800138000' : kind === 'ip' ? '例如 1.2.3.4' : '例如 example.com'}
          style={{ maxWidth: 240 }}
        />
        <Input value={reason} onChange={(e) => setReason(e.target.value)} placeholder="原因（可选）" style={{ maxWidth: 200 }} />
        <Button type="primary" onClick={add}>
          添加限制
        </Button>
      </div>
      <Card size="small" title="已限制" className="mb-4">
        <Table<AuditBlock>
          rowKey="id"
          size="small"
          loading={loading}
          dataSource={blocks}
          pagination={false}
          locale={{ emptyText: '暂无限制记录' }}
          columns={[
            { title: '类型', dataIndex: 'kind', width: 80, render: (k: AuditBlock['kind']) => KIND_LABEL[k] },
            { title: '内容', dataIndex: 'value' },
            { title: '原因', dataIndex: 'reason', render: (v: string) => v || '-' },
            { title: '添加时间', dataIndex: 'createdAt', width: 170, render: (v: string) => <span className="tabular-nums">{formatTime(v)}</span> },
            {
              title: '',
              width: 80,
              render: (_, r) => (
                <Popconfirm title="移除这条限制？" onConfirm={() => remove(r.id)}>
                  <Button size="small" danger type="link">
                    移除
                  </Button>
                </Popconfirm>
              ),
            },
          ]}
        />
      </Card>
      <Card size="small" title="最近 7 天提交最多的手机号 / IP">
        <Table<RecentSubmission>
          rowKey={(r) => `${r.phone}-${r.ip}`}
          size="small"
          loading={loading}
          dataSource={recent}
          pagination={{ pageSize: 10, hideOnSinglePage: true }}
          locale={{ emptyText: '暂无提交记录' }}
          columns={[
            { title: '手机号', dataIndex: 'phone' },
            { title: 'IP', dataIndex: 'ip' },
            { title: '次数', dataIndex: 'n', width: 80, className: 'tabular-nums' },
            { title: '最近', dataIndex: 'lastAt', width: 170, render: (v: string) => <span className="tabular-nums">{formatTime(v)}</span> },
            {
              title: '',
              width: 160,
              render: (_, r) => (
                <div className="flex gap-2">
                  <Button size="small" onClick={() => { setKind('phone'); setValue(r.phone); }}>
                    限制手机号
                  </Button>
                  <Button size="small" onClick={() => { setKind('ip'); setValue(r.ip); }}>
                    限制 IP
                  </Button>
                </div>
              ),
            },
          ]}
        />
      </Card>
    </Drawer>
  );
};

/** 管理员：全部测评项目，查看并下载每份报告。 */
export const AuditsPanel: React.FC = () => {
  const { message } = AntApp.useApp();
  const [rows, setRows] = useState<AuditRow[]>([]);
  const [total, setTotal] = useState(0);
  const [page, setPage] = useState(1);
  const [keyword, setKeyword] = useState('');
  const [loading, setLoading] = useState(true);
  const [viewId, setViewId] = useState<string | null>(null);
  const [guardsOpen, setGuardsOpen] = useState(false);

  const load = useCallback(async () => {
    setLoading(true);
    try {
      const r = await api<{ audits: AuditRow[]; total: number }>(
        `/api/admin/audits?page=${page}&pageSize=${PAGE_SIZE}&q=${encodeURIComponent(keyword)}`,
      );
      setRows(r.audits);
      setTotal(r.total);
    } catch (e: any) {
      message.error(e.message);
    } finally {
      setLoading(false);
    }
  }, [page, keyword, message]);
  useEffect(() => {
    load();
  }, [load]);

  return (
    <>
      <PageTitle title="测评报告" description="全部 AI 可见性测评项目。可查看每份报告，并下载为 PDF（完整报告）、Markdown 或 JSON。" />
      <Card variant="borderless" styles={{ body: { padding: 0 } }}>
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-separator p-4">
          <div className="w-full sm:w-72">
            <Input.Search
              allowClear
              placeholder="搜索域名或品牌"
              onSearch={(v) => {
                setPage(1);
                setKeyword(v);
              }}
            />
          </div>
          <Button icon={<ShieldBan size={14} />} onClick={() => setGuardsOpen(true)}>
            限制名单
          </Button>
        </div>
        <Table<AuditRow>
          rowKey="id"
          loading={loading}
          dataSource={rows}
          scroll={{ x: 900 }}
          pagination={{ current: page, pageSize: PAGE_SIZE, total, showSizeChanger: false, hideOnSinglePage: true, onChange: setPage }}
          columns={[
            {
              title: '测评对象',
              render: (_, r) => (
                <div>
                  <div className="font-semibold">{r.brand || r.target}</div>
                  {r.brand && <div className="text-caption text-label-secondary">{r.target}</div>}
                </div>
              ),
            },
            {
              title: '状态',
              width: 100,
              render: (_, r) => <Tag color={STATUS[r.status].color}>{STATUS[r.status].text}</Tag>,
            },
            {
              title: '得分',
              width: 120,
              className: 'tabular-nums',
              render: (_, r) => (r.score == null ? '-' : `${r.score}${r.level ? ` · ${r.level}` : ''}`),
            },
            {
              title: '联系人',
              width: 160,
              render: (_, r) => (r.contactName ? `${r.contactName} ${r.contactPhone}` : '-'),
            },
            {
              title: '测评时间',
              dataIndex: 'createdAt',
              width: 180,
              render: (v: string) => <span className="tabular-nums text-label-secondary">{formatTime(v)}</span>,
            },
            {
              title: '操作',
              width: 200,
              render: (_, r) => (
                <div className="flex gap-2">
                  <Button size="small" icon={<Eye size={14} />} disabled={r.status !== 'done'} onClick={() => setViewId(r.id)}>
                    查看
                  </Button>
                  <Dropdown
                    disabled={r.status !== 'done'}
                    menu={{
                      items: [
                        { key: 'pdf', label: <a href={`/api/admin/audits/${r.id}/download`}>PDF（完整报告）</a> },
                        { key: 'md', label: <a href={`/api/admin/audits/${r.id}/download?format=md`}>Markdown</a> },
                        { key: 'json', label: <a href={`/api/admin/audits/${r.id}/download?format=json`}>JSON</a> },
                      ],
                    }}
                  >
                    <Button size="small" icon={<Download size={14} />} disabled={r.status !== 'done'}>
                      下载 <ChevronDown size={12} />
                    </Button>
                  </Dropdown>
                </div>
              ),
            },
          ]}
        />
      </Card>
      <ReportDrawer id={viewId} onClose={() => setViewId(null)} />
      <AuditGuardsDrawer open={guardsOpen} onClose={() => setGuardsOpen(false)} />
    </>
  );
};
