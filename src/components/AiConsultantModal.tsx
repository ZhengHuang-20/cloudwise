import React, { useState, useEffect, useRef } from 'react';
import { ArrowUp, Loader2 } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { Bi, useLang } from '../context/LanguageContext';
import { Dialog } from './ui/Dialog';
import { SERVICE_COUNT_EN } from '../lib/features';
import { pageUrl } from '../lib/site';

const QUICK_PROMPTS: Bi[] = [
  { zh: '爱康医疗案例具体是怎么做的？', en: 'How did the Aikang Medical project actually work?' },
  { zh: 'GEO 和传统 SEO 有什么核心区别？', en: 'What is the core difference between GEO and traditional SEO?' },
  { zh: '做一套整体方案大概花多少钱？', en: 'Roughly how much does a full project cost?' },
  { zh: '凌晨三点的海外询盘怎么接住？', en: 'How do we catch an overseas enquiry at 3 a.m.?' },
];

interface ChatMessage {
  id: string;
  sender: 'user' | 'assistant';
  text: string;
  /** 'now' 表示刚刚，渲染时按界面语言显示 */
  timestamp: string;
  intent?: 'HIGH' | 'MEDIUM' | 'LOW';
  intentReason?: string;
  extractedFields?: Record<string, any>;
  recommendedServices?: string[];
  suggestedNextAction?: string;
  sourceCitations?: string[];
}

export const AiConsultantModal: React.FC = () => {
  const {
    isAiAdvisorOpen,
    setAiAdvisorOpen,
    aiAdvisorInitialQuery,
    user,
    latestDiagnosis,
    logLeadActivity
  } = useApp();
  const { t, tb, lang } = useLang();

  // 欢迎语不存进消息列表，渲染时按当前语言生成，切换语言后立即生效
  const welcome: ChatMessage = {
    id: 'welcome',
    sender: 'assistant',
    text: t(
      `您好，我是云端智荐官方 AI 顾问。\n\n云端智荐是 GEO 定制化服务专家，做外贸独立站、谷歌 SEO、GEO 与 AI 客服，让海外买家在 Google 和 AI 里找到你。您可以向我询问技术方案、爱康医疗实战案例、交付周期与实施路径，或告诉我您目前的海外获客难题。`,
      `Hello, and welcome. I am the official AI advisor for ChinGEO.\n\nChinGEO is a custom GEO specialist for Chinese manufacturers and trading companies. Our ${SERVICE_COUNT_EN.toLowerCase()} services are export websites, Google SEO, GEO and AI customer service, so overseas buyers find you on Google and in AI answers. Ask me about technical plans, the Aikang Medical case, delivery timelines and implementation paths, or tell me about the lead generation challenges you face today.`
    ),
    timestamp: 'now',
    intent: 'LOW',
    intentReason: t('初始系统接待', 'Initial greeting'),
    sourceCitations: [
      // 只引用真实存在的站内页面（CLAUDE.md 真实性红线第 4 条），链接指向当前语言的站点
      t(`服务介绍（${pageUrl('/services', 'zh').replace(/^https:\/\//, '')}）`, `Services (${pageUrl('/services', 'en').replace(/^https:\/\//, '')})`),
    ],
    suggestedNextAction: t('点击下方的快捷问题开始。', 'Start with a quick question below.'),
  };

  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const allMessages = [welcome, ...messages];

  const [inputValue, setInputValue] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
  }, [messages, isLoading, isAiAdvisorOpen]);

  useEffect(() => {
    if (aiAdvisorInitialQuery) {
      sendMessage(aiAdvisorInitialQuery);
    }
  }, [aiAdvisorInitialQuery]);

  const sendMessage = async (textToSend: string) => {
    if (!textToSend.trim() || isLoading) return;

    const userMsg: ChatMessage = {
      id: `usr-${Date.now()}`,
      sender: 'user',
      text: textToSend,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    };

    setMessages((prev) => [...prev, userMsg]);
    setInputValue('');
    setIsLoading(true);

    try {
      const response = await fetch('/api/gemini/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          message: textToSend,
          lang,
          userContext: {
            name: user?.name,
            company: user?.companyName,
            industry: user?.industry,
            role: user?.role,
            frictions: latestDiagnosis ? [latestDiagnosis.toolName] : [],
          },
        }),
      });

      const data = await response.json();

      const assistantMsg: ChatMessage = {
        id: `ai-${Date.now()}`,
        sender: 'assistant',
        text: data.answer || t('感谢您的咨询，我们将为您梳理最贴合的方案。', 'Thank you for your question. We will outline the most suitable plan for you.'),
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        intent: data.intent || 'MEDIUM',
        intentReason: data.intentReason,
        extractedFields: data.extractedFields,
        recommendedServices: data.recommendedServices,
        suggestedNextAction: data.suggestedNextAction,
        sourceCitations: data.sourceCitations,
      };

      setMessages((prev) => [...prev, assistantMsg]);

      if (data.intent === 'HIGH') {
        logLeadActivity(`AI 顾问对话判定为高意向询盘: ${textToSend.slice(0, 20)}...`, 25, {
          extractedFields: data.extractedFields,
        });
      }
    } catch (err) {
      console.error('Chat error:', err);
      setMessages((prev) => [
        ...prev,
        {
          id: `ai-err-${Date.now()}`,
          sender: 'assistant',
          text: t(
            '网络暂时不稳定，请稍后再试，或预约 30 分钟诊断会。',
            'The connection is unstable right now. Please try again shortly, or book a 30-minute diagnosis call.'
          ),
          timestamp: 'now',
          intent: 'MEDIUM',
        },
      ]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    sendMessage(inputValue);
  };
  const listSeparator = lang === 'en' ? ', ' : '、';

  return (
    <Dialog
      open={isAiAdvisorOpen}
      onClose={() => setAiAdvisorOpen(false)}
      size="lg"
      panelClassName="h-[92dvh] sm:h-[82vh]"
      title={t('AI 顾问', 'AI advisor')}
      description={t('咨询服务、流程与合作方式', 'Ask about services, process and how we work')}
      leading={
        <span className="avatar h-10 w-10" aria-hidden="true">
          AI
        </span>
      }
    >
      {/* 对话里可能出现访客留下的联系方式，Clarity 回放中遮罩 */}
      <div className="flex min-h-0 flex-1" data-clarity-mask="True">
        {/* 会话 */}
        <div className="flex min-w-0 flex-1 flex-col">
          <div className="flex-1 space-y-6 overflow-y-auto px-6 py-6 sm:px-8" aria-live="polite">
            {allMessages.map((msg) => {
              const isUser = msg.sender === 'user';
              return (
                <div key={msg.id} className={`flex flex-col ${isUser ? 'items-end' : 'items-start'}`}>
                  <p
                    className={`max-w-[85%] whitespace-pre-wrap rounded-[1.25rem] px-4 py-3 text-body ${
                      isUser ? 'rounded-br-md bg-accent text-on-accent' : 'rounded-bl-md bg-surface-raised text-label'
                    }`}
                  >
                    {msg.text}
                  </p>

                  {!isUser && msg.sourceCitations && msg.sourceCitations.length > 0 && (
                    <p className="mt-2 max-w-[85%] text-caption text-label-secondary">
                      {t('来源：', 'Sources: ')}
                      {msg.sourceCitations.join(listSeparator)}
                    </p>
                  )}
                  {!isUser && msg.suggestedNextAction && (
                    <p className="mt-1 max-w-[85%] text-caption text-label-secondary">{msg.suggestedNextAction}</p>
                  )}
                </div>
              );
            })}

            {isLoading && (
              <div className="flex items-center gap-2 text-caption text-label-secondary">
                <Loader2 className="h-4 w-4 animate-spin" />
                {t('正在检索知识库…', 'Searching the knowledge base…')}
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>

          <div className="shrink-0 border-t border-separator px-6 pb-[max(1rem,env(safe-area-inset-bottom))] pt-3 sm:px-8">
            <div className="flex gap-2 overflow-x-auto pb-3 no-scrollbar" aria-label={t('快捷提问', 'Quick questions')}>
              {QUICK_PROMPTS.map((shortcut) => (
                <button
                  key={shortcut.zh}
                  type="button"
                  onClick={() => sendMessage(tb(shortcut))}
                  disabled={isLoading}
                  className="chip shrink-0 disabled:opacity-40"
                >
                  {tb(shortcut)}
                </button>
              ))}
            </div>
            <form onSubmit={handleFormSubmit} className="flex items-center gap-3">
              <input
                type="text"
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                placeholder={t('说说您的品类或获客疑问…', 'Tell us your product category or lead-generation question…')}
                aria-label={t('输入消息', 'Type a message')}
                className="field rounded-full"
              />
              <button
                type="submit"
                disabled={isLoading || !inputValue.trim()}
                className="btn-icon h-11 w-11 bg-accent text-on-accent hover:bg-accent-hover hover:text-on-accent disabled:opacity-40"
                aria-label={t('发送', 'Send')}
              >
                <ArrowUp />
              </button>
            </form>
          </div>
        </div>

      </div>
    </Dialog>
  );
};
