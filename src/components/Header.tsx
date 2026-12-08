import React, { useEffect, useId, useRef, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { splitLocale } from '../site/locale';
import { ChevronDown, ChevronRight, Menu, User, X } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useLang } from '../context/LanguageContext';
import { NAV_BAR, NAV_CTA, isCurrent, isNavMenu, type NavItem, type NavMenu } from './navigation';
import { LanguageSwitch } from './LanguageSwitch';
import { SERVICE_IDENTITY } from './ui/serviceIdentity';

interface HeaderProps {
  openBookingModal: () => void;
  openMySpaceModal: () => void;
}

/** 导航栏上的文字项（链接或下拉按钮）：当前所在的栏目为绿字加底部指示条 */
const barClass = (active: boolean) =>
  `relative flex items-center gap-1 px-3 text-caption whitespace-nowrap transition-colors duration-200 after:absolute after:inset-x-3 after:bottom-0 after:h-0.5 after:rounded-full after:transition-colors ${
    active ? 'text-link after:bg-accent' : 'text-label-secondary after:bg-transparent hover:text-label'
  }`;

/** 下拉面板与移动端菜单里的一项：服务项带识别图标，其余只有名称与一句话说明 */
const MenuEntry: React.FC<{ item: NavItem; current: boolean; onNavigate: () => void; large?: boolean }> = ({ item, current, onNavigate, large }) => {
  const { tb, path } = useLang();
  const identity = item.service ? SERVICE_IDENTITY[item.service] : undefined;
  return (
    <Link
      href={path(item.href)}
      onClick={onNavigate}
      aria-current={current ? 'page' : undefined}
      className={`flex gap-3 rounded-control transition-colors hover:bg-canvas ${large ? 'py-2.5' : 'p-3'}`}
    >
      {identity && <identity.icon className={`mt-1 h-5 w-5 shrink-0 ${identity.text}`} aria-hidden="true" />}
      <span className="min-w-0">
        <span className={`block ${large ? 'text-title-3' : 'text-body font-semibold'} ${current ? 'text-link' : 'text-label'}`}>
          {tb(item.fullLabel)}
        </span>
        <span className="mt-0.5 block text-caption text-label-secondary">{tb(item.desc)}</span>
      </span>
    </Link>
  );
};

/**
 * 顶部导航的下拉菜单：鼠标悬停或点击打开；键盘可用 Enter / 空格 / ↓ 打开，Esc 关闭并把焦点还给按钮，
 * 焦点移出或点击别处时关闭。面板一直在 HTML 里（隐藏时 visibility: hidden），爬虫能顺着链接发现页面。
 */
const NavDropdown: React.FC<{ menu: NavMenu; pathname: string }> = ({ menu, pathname }) => {
  const { tb, path } = useLang();
  const [open, setOpen] = useState(false);
  const panelId = useId();
  const wrapRef = useRef<HTMLDivElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const closeTimer = useRef<number | undefined>(undefined);
  // 鼠标悬停刚打开的菜单，紧接着的一次点击不应把它关掉
  const openedByHover = useRef(false);
  const active = [...menu.items, ...menu.extra].some((item) => isCurrent(item, pathname));
  const twoColumns = menu.items.length === 4;

  useEffect(() => () => window.clearTimeout(closeTimer.current), []);

  // 站内跳转后收起
  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key !== 'Escape') return;
      setOpen(false);
      buttonRef.current?.focus();
    };
    const onPointerDown = (e: PointerEvent) => {
      if (!wrapRef.current?.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener('keydown', onKeyDown);
    document.addEventListener('pointerdown', onPointerDown);
    return () => {
      document.removeEventListener('keydown', onKeyDown);
      document.removeEventListener('pointerdown', onPointerDown);
    };
  }, [open]);

  // 只对鼠标做悬停展开；触屏的 pointerenter 紧跟着 click，会把刚打开的菜单又关掉
  const onPointerEnter = (e: React.PointerEvent) => {
    if (e.pointerType !== 'mouse') return;
    window.clearTimeout(closeTimer.current);
    if (!open) openedByHover.current = true;
    setOpen(true);
  };
  const onPointerLeave = (e: React.PointerEvent) => {
    if (e.pointerType !== 'mouse') return;
    window.clearTimeout(closeTimer.current);
    closeTimer.current = window.setTimeout(() => {
      openedByHover.current = false;
      setOpen(false);
    }, 150);
  };
  const onClick = () => {
    if (openedByHover.current) {
      openedByHover.current = false;
      setOpen(true);
      return;
    }
    setOpen((v) => !v);
  };

  const close = () => setOpen(false);

  return (
    <div
      ref={wrapRef}
      className="relative flex items-stretch"
      onPointerEnter={onPointerEnter}
      onPointerLeave={onPointerLeave}
      onBlur={(e) => {
        if (!wrapRef.current?.contains(e.relatedTarget as Node | null)) setOpen(false);
      }}
    >
      <button
        ref={buttonRef}
        type="button"
        aria-expanded={open}
        aria-controls={panelId}
        onClick={onClick}
        onKeyDown={(e) => {
          if (e.key !== 'ArrowDown') return;
          e.preventDefault();
          setOpen(true);
          requestAnimationFrame(() => panelRef.current?.querySelector<HTMLElement>('a')?.focus());
        }}
        className={barClass(active)}
      >
        {tb(menu.label)}
        <ChevronDown className={`h-4 w-4 transition-transform duration-200 ${open ? 'rotate-180' : ''}`} aria-hidden="true" />
      </button>

      <div
        id={panelId}
        ref={panelRef}
        className={`absolute left-0 top-full pt-2 transition-opacity duration-200 ${open ? 'visible opacity-100' : 'invisible opacity-0'}`}
      >
        <div
          className={`rounded-card border border-hairline bg-surface p-2 shadow-[0_12px_32px_rgb(18_38_30/0.14)] ${
            twoColumns ? 'w-[38rem]' : 'w-80'
          }`}
        >
          <ul className={twoColumns ? 'grid grid-cols-2 gap-1' : 'space-y-1'}>
            {menu.items.map((item) => (
              <li key={item.href}>
                <MenuEntry item={item} current={isCurrent(item, pathname)} onNavigate={close} />
              </li>
            ))}
          </ul>
          {menu.extra.length > 0 && (
            <ul className="mt-2 flex flex-wrap gap-x-6 gap-y-2 border-t border-separator px-3 pb-2 pt-4">
              {menu.extra.map((item) => (
                <li key={item.href}>
                  <Link
                    href={path(item.href)}
                    onClick={close}
                    aria-current={isCurrent(item, pathname) ? 'page' : undefined}
                    className="link text-caption"
                  >
                    {tb(item.fullLabel)}
                    <ChevronRight />
                  </Link>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </div>
  );
};

export const Header: React.FC<HeaderProps> = ({ openBookingModal, openMySpaceModal }) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const { user } = useAuth();
  const { t, tb, path } = useLang();
  // 按不带语言前缀的地址判断当前页（双语站里中文页面在 /zh/ 前缀下）
  const pathname = splitLocale(usePathname() ?? '/').path;

  useEffect(() => {
    if (!isMenuOpen) return;
    document.body.style.overflow = 'hidden';
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setIsMenuOpen(false);
    };
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = '';
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [isMenuOpen]);

  const closeMenu = () => setIsMenuOpen(false);
  // 后台只有中文，不加语言前缀
  const accountHref = user ? '/console' : '/login';

  const runAndClose = (action: () => void) => () => {
    setIsMenuOpen(false);
    action();
  };

  return (
    <>
      <header className="material sticky top-0 z-40 border-b border-hairline">
        <div className="layout-wide flex h-13 items-center gap-6">
          {/* 品牌 */}
          <Link
            href={path('/')}
            onClick={closeMenu}
            className="flex shrink-0 items-center gap-2 text-label"
            aria-label={t('云端智荐首页', 'ChinGEO home')}
          >
            <img src="/brand/logo-mark-64.webp" srcSet="/brand/logo-mark-64.webp 2x, /brand/logo-mark-96.webp 3x" alt="" width={32} height={28} className="h-7 w-auto" />
            <span className="text-body font-semibold">{t('云端智荐', 'ChinGEO')}</span>
          </Link>

          {/* 桌面导航：服务 ▾ · 案例 · 行业方案 · 资源 ▾ · 关于 */}
          <nav aria-label={t('主导航', 'Main navigation')} className="hidden flex-1 items-stretch justify-center self-stretch lg:flex">
            {NAV_BAR.map((entry) =>
              isNavMenu(entry) ? (
                <NavDropdown key={entry.id} menu={entry} pathname={pathname} />
              ) : (
                <Link
                  key={entry.href}
                  href={path(entry.href)}
                  aria-current={isCurrent(entry, pathname) ? 'page' : undefined}
                  className={barClass(isCurrent(entry, pathname))}
                >
                  {tb(entry.label)}
                </Link>
              )
            )}
          </nav>

          {/* 右侧：语言与登录是安静的文字链接，唯一的按钮是「免费测评」 */}
          <div className="ml-auto flex shrink-0 items-center gap-2 lg:ml-0">
            <LanguageSwitch variant="text" className="hidden sm:inline-flex" />

            <Link href={accountHref} rel="nofollow" className="nav-text-link hidden sm:inline-flex">
              {user ? t('客户后台', 'Client console') : t('登录', 'Sign in')}
            </Link>

            <Link href={path(NAV_CTA.href)} onClick={closeMenu} className="btn btn-primary btn-sm">
              {tb(NAV_CTA.label)}
            </Link>

            <button
              type="button"
              onClick={openMySpaceModal}
              className="btn-icon"
              aria-label={t('我的空间', 'My space')}
              title={t('我的空间', 'My space')}
            >
              <User />
            </button>

            <button
              type="button"
              onClick={() => setIsMenuOpen((open) => !open)}
              className="btn-icon bg-transparent lg:hidden"
              aria-label={isMenuOpen ? t('关闭菜单', 'Close menu') : t('打开菜单', 'Open menu')}
              aria-expanded={isMenuOpen}
              aria-controls="mobile-menu"
            >
              {isMenuOpen ? <X /> : <Menu />}
            </button>
          </div>
        </div>
      </header>

      {/* 移动端全屏菜单：必须放在 header 之外——header 的 backdrop-filter 会成为 fixed 子元素的定位容器 */}
      {isMenuOpen && (
        <div id="mobile-menu" className="fixed inset-x-0 bottom-0 top-13 z-[45] overflow-y-auto bg-canvas animate-fade-in lg:hidden">
          <nav aria-label={t('主导航', 'Main navigation')} className="layout-wide pb-12 pt-2">
            {/* 与桌面导航同序：下拉菜单展开成分组，直达链接是单独一行 */}
            {NAV_BAR.map((entry) =>
              isNavMenu(entry) ? (
                <div key={entry.id} className="border-b border-separator py-5">
                  <p className="text-caption text-label-secondary">{tb(entry.label)}</p>
                  <ul className="mt-1">
                    {entry.items.map((item) => (
                      <li key={item.href}>
                        <MenuEntry item={item} current={isCurrent(item, pathname)} onNavigate={closeMenu} large />
                      </li>
                    ))}
                  </ul>
                  {entry.extra.length > 0 && (
                    <ul className="mt-2 flex flex-wrap gap-x-6 gap-y-2">
                      {entry.extra.map((item) => (
                        <li key={item.href}>
                          <Link href={path(item.href)} onClick={closeMenu} className="link text-caption">
                            {tb(item.fullLabel)}
                            <ChevronRight />
                          </Link>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              ) : (
                <Link
                  key={entry.href}
                  href={path(entry.href)}
                  onClick={closeMenu}
                  aria-current={isCurrent(entry, pathname) ? 'page' : undefined}
                  className={`block border-b border-separator py-4 text-title-3 ${isCurrent(entry, pathname) ? 'text-link' : 'text-label'}`}
                >
                  {tb(entry.fullLabel)}
                </Link>
              )
            )}

            <div className="mt-8 space-y-3">
              <Link href={path(NAV_CTA.href)} onClick={closeMenu} className="btn btn-primary btn-lg btn-block">
                {t('申请免费测评', 'Get a free audit')}
              </Link>
              <button type="button" onClick={runAndClose(openBookingModal)} className="btn btn-neutral btn-lg btn-block">
                {t('预约诊断会', 'Book a diagnosis call')}
              </button>
              <button type="button" onClick={runAndClose(openMySpaceModal)} className="btn btn-neutral btn-lg btn-block">
                {t('我的空间', 'My space')}
              </button>
              <Link href={accountHref} rel="nofollow" onClick={closeMenu} className="btn btn-neutral btn-lg btn-block">
                {user ? t('客户后台', 'Client console') : t('客户登录', 'Client sign in')}
              </Link>
              <LanguageSwitch size="lg" className="btn-block" />
            </div>
          </nav>
        </div>
      )}
    </>
  );
};
