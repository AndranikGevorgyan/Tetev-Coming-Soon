import { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { Link, useLocation } from 'react-router-dom';
import { useI18n, type LangCode } from '../i18n/I18nContext';
import { FlagIcon, GlobeIcon, TetevLogoSvg, TickIcon } from './Icons';

const LANG_OPTIONS: Array<{ code: LangCode; label: string; name: string }> = [
  { code: 'en', label: 'EN', name: 'English' },
  { code: 'hy', label: 'HY', name: 'Հայերեն' },
  { code: 'ru', label: 'RU', name: 'Русский' },
];

interface HeaderProps {
  menuOpen: boolean;
  onToggleMenu: () => void;
  onCloseMenu: () => void;
}

export function Header({ menuOpen, onToggleMenu, onCloseMenu }: HeaderProps) {
  const { lang, setLang, t } = useI18n();
  const location = useLocation();
  const [scrolled, setScrolled] = useState(false);
  const [ddOpen, setDdOpen] = useState(false);
  const [ddPos, setDdPos] = useState<{ left: number; top: number; up: boolean }>({
    left: 0,
    top: 0,
    up: false,
  });

  const triggerRef = useRef<HTMLButtonElement>(null);
  const menuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setDdOpen(false);
    onCloseMenu();
  }, [location.pathname, onCloseMenu]);

  useEffect(() => {
    if (!ddOpen) return;

    const place = () => {
      const trigger = triggerRef.current;
      const menu = menuRef.current;
      if (!trigger || !menu) return;
      const r = trigger.getBoundingClientRect();
      const mw = menu.offsetWidth || 180;
      const mh = menu.offsetHeight || 150;
      const gap = 14;
      let left = r.right - mw + 8;
      left = Math.max(12, Math.min(left, window.innerWidth - mw - 12));
      let top = r.bottom + gap;
      let up = false;
      if (top + mh > window.innerHeight - 12 && r.top - gap - mh > 12) {
        top = r.top - gap - mh;
        up = true;
      }
      setDdPos({ left, top, up });
    };

    const raf = requestAnimationFrame(place);
    window.addEventListener('resize', place);
    window.addEventListener('scroll', place, { passive: true });

    const onPointerDown = (e: PointerEvent) => {
      const target = e.target as Node;
      if (
        menuRef.current &&
        !menuRef.current.contains(target) &&
        triggerRef.current &&
        !triggerRef.current.contains(target)
      ) {
        setDdOpen(false);
      }
    };

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        setDdOpen(false);
        triggerRef.current?.focus({ preventScroll: true });
      }
    };

    document.addEventListener('pointerdown', onPointerDown);
    document.addEventListener('keydown', onKeyDown);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('resize', place);
      window.removeEventListener('scroll', place);
      document.removeEventListener('pointerdown', onPointerDown);
      document.removeEventListener('keydown', onKeyDown);
    };
  }, [ddOpen]);

  const navLinks = [
    { to: '/about', label: 'About' },
    { to: '/safety', label: 'Safety' },
    { to: '/faq', label: 'FAQ' },
  ];

  const isActive = (path: string) =>
    location.pathname === path || (path === '/faq' && location.pathname.startsWith('/faq/'));

  return (
    <header className={scrolled ? 'header scrolled' : 'header'}>
      <Link className="logo" to="/" aria-label={t('tetev home')}>
        <TetevLogoSvg />
      </Link>

      <nav className="nav" aria-label={t('Main navigation')}>
        {navLinks.map((item) => (
          <Link key={item.to} to={item.to} aria-current={isActive(item.to) ? 'page' : undefined}>
            {t(item.label)}
          </Link>
        ))}
      </nav>

      <div className="divider" />

      <div className="switches">
        <button
          ref={triggerRef}
          type="button"
          className="switch"
          data-dd="lang"
          aria-haspopup="listbox"
          aria-expanded={ddOpen}
          aria-label={t('Language')}
          style={{ background: 'none', border: 0 }}
          onClick={() => setDdOpen((v) => !v)}
        >
          <GlobeIcon />
          <span id="langLabel">{lang.toUpperCase()}</span>
        </button>
      </div>

      <button
        type="button"
        className="burger"
        id="burger"
        aria-label={t('Open menu')}
        aria-expanded={menuOpen}
        onClick={onToggleMenu}
      >
        <span />
      </button>

      <nav className="mnav" id="mnav" aria-label={t('Mobile navigation')}>
        {navLinks.map((item) => (
          <Link
            key={item.to}
            to={item.to}
            aria-current={isActive(item.to) ? 'page' : undefined}
            onClick={onCloseMenu}
          >
            {t(item.label)}
          </Link>
        ))}
      </nav>

      {ddOpen &&
        createPortal(
          <div
            ref={menuRef}
            className={`dd open${ddPos.up ? ' up' : ''}`}
            style={{ left: `${ddPos.left}px`, top: `${ddPos.top}px` }}
          >
            <div className="dd-list" role="listbox" aria-label={t('Language')}>
              {LANG_OPTIONS.map((opt) => (
                <button
                  key={opt.code}
                  type="button"
                  className="dd-item"
                  role="option"
                  aria-selected={lang === opt.code}
                  onClick={() => {
                    setLang(opt.code);
                    setDdOpen(false);
                  }}
                >
                  <span className="flag">
                    <FlagIcon code={opt.code} />
                  </span>
                  <span>{opt.name}</span>
                  <TickIcon />
                </button>
              ))}
            </div>
          </div>,
          document.body,
        )}
    </header>
  );
}
