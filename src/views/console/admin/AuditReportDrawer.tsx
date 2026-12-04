import React, { useEffect, useState } from 'react';
import { Drawer, Empty, Skeleton } from 'antd';
import type { AuditJob } from '../../../lib/audit';
import { api } from '../../../lib/api';
import { AuditResult } from '../../home/AuditResult';

/** 管理员查看某份测评报告（申请列表与测评记录共用） */
export const AuditReportDrawer: React.FC<{ id: string | null; onClose: () => void }> = ({ id, onClose }) => {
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
        <Empty
          image={Empty.PRESENTED_IMAGE_SIMPLE}
          description={job.status === 'failed' ? `测评未完成：${job.error || '失败'}` : '测评仍在进行中'}
        />
      )}
    </Drawer>
  );
};
