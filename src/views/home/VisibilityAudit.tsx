import React, { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { CheckCircle2, ChevronRight, Globe, Info, Loader2 } from 'lucide-react';
import { useLang } from '../../context/LanguageContext';
import { ApiError } from '../../lib/api';
import { applyForAudit, parseAuditInput } from '../../lib/audit';
import { AUDIT_PLATFORMS, type AuditPlatform } from '../../lib/auditPlatforms';
import { CONTACT_NAME_MAX, contactNameError, contactPhoneError, parseContact } from '../../lib/contact';

const NOTE_MAX = 500;

interface VisibilityAuditProps {
  inputRef: React.RefObject<HTMLInputElement | null>;
  openBookingModal: () => void;
  onGoToConfigurator: () => void;
}

interface Applied {
  target: string;
  name: string;
  phone: string;
  duplicate: boolean;
}

/**
 * AI 可见性测评申请表单。客户只提交申请，不在页面上直接测评或看报告；
 * 顾问在后台「测评申请」里手动发起测评，完成后下载 PDF 联系客户交付。
 */
export const VisibilityAudit: React.FC<VisibilityAuditProps> = ({
  inputRef,
  openBookingModal,
  onGoToConfigurator,
}) => {
  const { t, path } = useLang();
  const [input, setInput] = useState('');
  const [inputError, setInputError] = useState('');
  const [contactName, setContactName] = useState('');
  const [contactPhone, setContactPhone] = useState('');
  const [contactErrors, setContactErrors] = useState<{ name: string; phone: string }>({ name: '', phone: '' });
  const [platforms, setPlatforms] = useState<AuditPlatform[]>([]);
  const [note, setNote] = useState('');
  const [submitError, setSubmitError] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [applied, setApplied] = useState<Applied | null>(null);
  const nameRef = useRef<HTMLInputElement>(null);
  const phoneRef = useRef<HTMLInputElement>(null);
  const alive = useRef(true);

  useEffect(() => {
    alive.current = true;
    return () => {
      alive.current = false;
    };
  }, []);

  const targetError = t(
    '请输入官网域名或品牌名称，例如 www.example.com 或 爱康医疗',
    'Enter a website domain or brand name, e.g. www.example.com or Aikang Medical'
  );
  const nameErrorText = t(
    `请填写联系人姓名（${CONTACT_NAME_MAX} 个字以内）`,
    `Enter a contact name (up to ${CONTACT_NAME_MAX} characters)`
  );
  const phoneErrorText = t('请填写 11 位手机号码', 'Enter an 11-digit mobile number');

  const reset = () => {
    setApplied(null);
    setInput('');
    setContactName('');
    setContactPhone('');
    setPlatforms([]);
    setNote('');
    setInputError('');
    setContactErrors({ name: '', phone: '' });
    setSubmitError('');
    window.requestAnimationFrame(() => inputRef.current?.focus());
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const parsed = parseAuditInput(input);
    const contact = parseContact(contactName, contactPhone);
    const nameError = contactNameError(contactName) ? nameErrorText : '';
    const phoneError = contactPhoneError(contactPhone) ? phoneErrorText : '';
    setInputError(parsed ? '' : targetError);
    setContactErrors({ name: nameError, phone: phoneError });
    setSubmitError('');
    if (!parsed || !contact.ok) {
      if (!parsed) inputRef.current?.focus();
      else if (nameError) nameRef.current?.focus();
      else phoneRef.current?.focus();
      return;
    }

    const target = 'domain' in parsed ? parsed.domain : parsed.brand;
    setSubmitting(true);
    try {
      const result = await applyForAudit({
        target,
        contactName: contact.name,
        contactPhone: contact.phone,
        platforms: platforms.length > 0 ? platforms : undefined,
        note: note.trim() || undefined,
      });
      if (!alive.current) return;
      setApplied({ target, name: contact.name, phone: contact.phone, duplicate: !!result.duplicate });
    } catch (err) {
      if (!alive.current) return;
      setSubmitError(
        err instanceof ApiError ? err.message : t('提交失败，请稍后重试，或直接预约诊断会', 'Could not submit. Please try again, or book a diagnosis call')
      );
    } finally {
      if (alive.current) setSubmitting(false);
    }
  };

  if (applied) {
    return (
      <div className="layout-text">
        <div className="tile mx-auto max-w-3xl">
          <div className="flex items-start gap-3">
            <CheckCircle2 className="mt-1 h-6 w-6 shrink-0 text-success" aria-hidden="true" />
            <div>
              <h2 className="text-title-2">{t('申请已提交', 'Application received')}</h2>
              <p className="mt-2 text-body text-label-secondary">
                {applied.duplicate
                  ? t(
                      '我们已收到过这个品牌的申请，顾问会继续处理，无需重复提交。',
                      'We already have an application for this brand. Our team will keep working on it, so there is no need to submit again.'
                    )
                  : t(
                      '我们通常会在 1 个工作日内完成测评，并通过你留下的手机号联系你，交付 PDF 报告。',
                      'We usually complete the audit within one business day and contact you on the mobile number you left, with the PDF report.'
                    )}
              </p>
            </div>
          </div>

          <dl className="mt-6 grid gap-3 sm:grid-cols-2" data-clarity-mask="True">
            <div className="well">
              <dt className="text-caption text-label-secondary">{t('测评对象', 'Audit subject')}</dt>
              <dd className="mt-1 break-all text-body font-semibold">{applied.target}</dd>
            </div>
            <div className="well">
              <dt className="text-caption text-label-secondary">{t('联系方式', 'Contact')}</dt>
              <dd className="mt-1 text-body font-semibold">
                {applied.name} · <span className="tabular-nums">{applied.phone}</span>
              </dd>
            </div>
          </dl>

          <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
            <button type="button" onClick={openBookingModal} className="btn btn-primary">
              {t('预约 30 分钟诊断会', 'Book a 30-minute diagnosis call')}
            </button>
            <button type="button" onClick={onGoToConfigurator} className="link justify-center px-2 py-2 text-body sm:justify-start">
              {t('规划服务方案', 'Plan a service package')}
              <ChevronRight />
            </button>
            <button type="button" onClick={reset} className="link justify-center px-2 py-2 text-body sm:justify-start">
              {t('再提交一个品牌', 'Submit another brand')}
            </button>
          </div>

          <p className="mt-5 text-caption text-label-secondary">
            {t(
              '想补充主营产品、目标市场或重点问题，直接回复顾问的联系消息即可。',
              'If you want to add products, target markets or specific questions, simply reply to the adviser who contacts you.'
            )}
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="layout-text">
      <div className="tile mx-auto max-w-3xl">
        <div className="flex items-start justify-between gap-4">
          <div>
            <h2 className="text-title-2">{t('AI 可见性测评申请', 'Apply for the AI visibility audit')}</h2>
            <p className="mt-2 text-body text-label-secondary">
              {t(
                '提交官网域名或品牌名称，我们以海外买家的身份向 AI 搜索提问，统计你被推荐、被引用的情况，并检查官网能否被 AI 读取。只填品牌名时，由 AI 联网查找官网；所属行业与目标市场也由 AI 自动判断。',
                'Enter your website domain or brand name. We ask AI search tools questions as an overseas buyer would, track whether you get recommended and cited, and check whether AI can read your website. If you only enter a brand name, AI searches the web for the site, and it also determines your industry and target market.'
              )}
            </p>
          </div>
          <span className="badge shrink-0 bg-success/15 text-success">{t('免费', 'Free')}</span>
        </div>

        <p className="mt-4 flex items-start gap-2 text-caption text-label-secondary">
          <Info className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
          <span>
            {t(
              '提交后由顾问发起测评并联系你交付报告，页面不会即时出结果；通常 1 个工作日内与你联系。',
              'After you apply, an adviser runs the audit and contacts you with the report. Results are not shown instantly on this page; we usually get in touch within one business day.'
            )}
          </span>
        </p>

        <form className="mt-8 space-y-5" onSubmit={handleSubmit} noValidate data-clarity-mask="True">
          <div>
            <label htmlFor="audit-target" className="field-label">
              {t('官网域名或品牌名称', 'Website domain or brand name')}
            </label>
            <div className="relative">
              <Globe className="pointer-events-none absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-label-secondary" />
              <input
                ref={inputRef}
                id="audit-target"
                type="text"
                value={input}
                onChange={(e) => {
                  setInput(e.target.value);
                  if (inputError) setInputError('');
                }}
                placeholder={t('例如 www.ak-medical.net 或 爱康医疗', 'e.g. www.ak-medical.net or Aikang Medical')}
                className="field field-lg pl-12"
                autoComplete="off"
                autoCapitalize="none"
                spellCheck={false}
                aria-invalid={inputError ? true : undefined}
                aria-describedby={inputError ? 'audit-target-error' : undefined}
              />
            </div>
            {inputError && (
              <p id="audit-target-error" role="alert" className="mt-2 text-caption text-danger">
                {inputError}
              </p>
            )}
          </div>

          <div className="grid gap-5 sm:grid-cols-2">
            <div>
              <label htmlFor="audit-name" className="field-label">
                {t('联系人姓名', 'Contact name')}
              </label>
              <input
                ref={nameRef}
                id="audit-name"
                type="text"
                value={contactName}
                onChange={(e) => {
                  setContactName(e.target.value);
                  if (contactErrors.name) setContactErrors((prev) => ({ ...prev, name: '' }));
                }}
                placeholder={t('如 张总', 'e.g. Mr. Zhang')}
                maxLength={CONTACT_NAME_MAX}
                className="field"
                autoComplete="name"
                required
                aria-invalid={contactErrors.name ? true : undefined}
                aria-describedby={contactErrors.name ? 'audit-name-error' : undefined}
              />
              {contactErrors.name && (
                <p id="audit-name-error" role="alert" className="mt-2 text-caption text-danger">
                  {contactErrors.name}
                </p>
              )}
            </div>
            <div>
              <label htmlFor="audit-phone" className="field-label">
                {t('手机号', 'Mobile number')}
              </label>
              <input
                ref={phoneRef}
                id="audit-phone"
                type="tel"
                inputMode="tel"
                value={contactPhone}
                onChange={(e) => {
                  setContactPhone(e.target.value);
                  if (contactErrors.phone) setContactErrors((prev) => ({ ...prev, phone: '' }));
                }}
                placeholder={t('如 13800138000', 'e.g. 13800138000')}
                className="field tabular-nums"
                autoComplete="tel-national"
                required
                aria-invalid={contactErrors.phone ? true : undefined}
                aria-describedby={contactErrors.phone ? 'audit-phone-error' : undefined}
              />
              {contactErrors.phone && (
                <p id="audit-phone-error" role="alert" className="mt-2 text-caption text-danger">
                  {contactErrors.phone}
                </p>
              )}
            </div>
          </div>

          <div role="group" aria-labelledby="audit-platforms-label" aria-describedby="audit-platforms-hint">
            <div id="audit-platforms-label" className="field-label">
              {t('最关注哪些 AI 平台（选填，可多选）', 'Which AI platforms matter most to you (optional, choose any)')}
            </div>
            <div className="flex flex-wrap gap-2">
              {AUDIT_PLATFORMS.map((p) => (
                <button
                  key={p}
                  type="button"
                  className="chip"
                  aria-pressed={platforms.includes(p)}
                  onClick={() =>
                    setPlatforms((prev) => (prev.includes(p) ? prev.filter((x) => x !== p) : [...prev, p]))
                  }
                >
                  {p}
                </button>
              ))}
            </div>
            <p id="audit-platforms-hint" className="mt-2 text-caption text-label-secondary">
              {t('三个平台都会测，你的选择帮顾问确定讲解重点。', 'All three are tested; your choice tells the adviser what to focus on.')}
            </p>
          </div>

          <div>
            <label htmlFor="audit-note" className="field-label">
              {t('备注（选填）', 'Notes (optional)')}
            </label>
            <textarea
              id="audit-note"
              value={note}
              onChange={(e) => setNote(e.target.value)}
              placeholder={t(
                '如主营产品、目标市场，或想重点看的问题',
                'e.g. main products, target markets or the questions you care about'
              )}
              className="field min-h-24 resize-y"
              maxLength={NOTE_MAX}
            />
            <p className="mt-2 text-caption text-label-secondary">
              {t('只给顾问参考，不影响测评方法。', 'For the adviser only; it does not change the audit method.')}
            </p>
          </div>

          <p className="text-caption text-label-secondary">
            {t(
              '联系方式仅用于我们完成测评后联系你、交付报告，以及安排 30 分钟诊断会。',
              'Your contact details are used only to contact you about the completed audit, deliver the report and arrange a 30-minute diagnosis call.'
            )}{' '}
            <Link href={path('/privacy')} className="link">
              {t('隐私政策与数据使用说明', 'Privacy policy and data use')}
            </Link>
          </p>

          {submitError && (
            <p role="alert" className="text-caption text-danger">
              {submitError}
            </p>
          )}

          <button type="submit" disabled={submitting} className="btn btn-primary btn-lg btn-block">
            {submitting ? (
              <>
                <Loader2 className="animate-spin" />
                {t('正在提交…', 'Submitting…')}
              </>
            ) : (
              t('提交测评申请', 'Submit application')
            )}
          </button>
        </form>
      </div>
    </div>
  );
};
