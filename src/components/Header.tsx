import { useEffect, useMemo, useRef, useState } from 'react';
import { ChevronDown, FileText, FolderKanban, Menu, Moon, Printer, Sun, X } from 'lucide-react';
import type { Theme } from '../hooks/useTheme';
import { useLanguage } from '../i18n/LanguageContext';
import type { Language } from '../i18n/ui';

export type PrintMode = 'full' | 'projects';

interface HeaderProps {
  theme: Theme;
  onToggleTheme: () => void;
  onPrintPdf: (mode: PrintMode) => void;
}

const LANG_OPTIONS: { code: Language; label: string }[] = [
  { code: 'ko', label: 'KO' },
  { code: 'en', label: 'EN' },
  { code: 'ja', label: 'JA' },
];

/**
 * 상단 고정 네비게이션 바
 * - 한국어(KO) · 영어(EN) · 일본어(JA) 전환, PDF 저장, 다크모드, 반응형 드로어를 제공합니다.
 */
export function Header({ theme, onToggleTheme, onPrintPdf }: HeaderProps) {
  const { lang, setLang, ui, data, showLangSwitcher } = useLanguage();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [pdfMenuOpen, setPdfMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState<string>('home');
  const pdfMenuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!pdfMenuOpen) return;
    const handleOutsideClick = (e: MouseEvent) => {
      if (pdfMenuRef.current && !pdfMenuRef.current.contains(e.target as Node)) {
        setPdfMenuOpen(false);
      }
    };
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setPdfMenuOpen(false);
    };
    document.addEventListener('mousedown', handleOutsideClick);
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('mousedown', handleOutsideClick);
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [pdfMenuOpen]);

  const handleSelectPrintMode = (mode: PrintMode) => {
    setPdfMenuOpen(false);
    onPrintPdf(mode);
  };

  const navItems = useMemo(() => {
    const items = [
      { id: 'about', label: ui.nav.about },
      { id: 'career', label: ui.nav.career },
      { id: 'skills', label: ui.nav.skills },
    ];
    if (data.projects.length > 0) {
      items.push({ id: 'projects', label: ui.nav.projects });
    }
    items.push(
      { id: 'ai-automation', label: ui.nav.aiAutomation },
      { id: 'manufacturing', label: ui.nav.manufacturing },
      { id: 'education', label: ui.nav.education },
      { id: 'contact', label: ui.nav.contact }
    );
    return items;
  }, [ui.nav, data.projects.length]);

  useEffect(() => {
    const sectionIds = ['home', ...navItems.map((item) => item.id)];
    let rafId: number | null = null;

    const updateActiveSection = () => {
      rafId = null;
      const scrollY = window.scrollY;
      const docHeight = document.documentElement.scrollHeight;
      const winHeight = window.innerHeight;

      // 페이지 최하단 도달 시 마지막 섹션(연락처) 활성화
      if (winHeight + scrollY >= docHeight - 24 && navItems.length > 0) {
        setActiveSection(navItems[navItems.length - 1].id);
        return;
      }

      // 고정 헤더 아래 기준선(약 120~160px)을 통과한 마지막 섹션을 활성 메뉴로 선택
      const headerEl = document.querySelector<HTMLElement>('.site-header');
      const headerHeight = headerEl ? headerEl.getBoundingClientRect().height : 64;
      const triggerY = Math.max(headerHeight + 48, Math.min(180, winHeight * 0.25));

      let current = 'home';
      for (const id of sectionIds) {
        const el = document.getElementById(id);
        if (!el) continue;
        if (el.getBoundingClientRect().top <= triggerY) {
          current = id;
        }
      }
      setActiveSection(current);
    };

    const handleScrollOrResize = () => {
      if (rafId !== null) return;
      rafId = window.requestAnimationFrame(updateActiveSection);
    };

    updateActiveSection();
    window.addEventListener('scroll', handleScrollOrResize, { passive: true });
    window.addEventListener('resize', handleScrollOrResize, { passive: true });

    return () => {
      if (rafId !== null) window.cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', handleScrollOrResize);
      window.removeEventListener('resize', handleScrollOrResize);
    };
  }, [navItems]);

  return (
    <header className="site-header no-print">
      <div className="container header-inner">
        <a href="#home" className="brand-logo" aria-label={ui.header.homeAria}>
          <span>{data.profile.name || 'Developer'}</span>
          <span className="brand-sub" aria-hidden="true">
            {ui.brandSub}
          </span>
        </a>

        <nav className="desktop-nav" aria-label={ui.header.navAria}>
          {navItems.map((item) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              className={`nav-link ${activeSection === item.id ? 'nav-link--active' : ''}`}
              onClick={() => setActiveSection(item.id)}
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="header-actions">
          {showLangSwitcher && (
            <div className="lang-switcher" role="group" aria-label={ui.header.languageAria}>
              {LANG_OPTIONS.map((opt) => (
                <button
                  key={opt.code}
                  type="button"
                  className={`lang-btn ${lang === opt.code ? 'is-active' : ''}`}
                  aria-pressed={lang === opt.code}
                  onClick={() => setLang(opt.code)}
                >
                  {opt.label}
                </button>
              ))}
            </div>
          )}

          <div
            ref={pdfMenuRef}
            className={`pdf-menu-wrap ${pdfMenuOpen ? 'is-open' : ''}`}
            onMouseEnter={() => setPdfMenuOpen(true)}
            onMouseLeave={() => setPdfMenuOpen(false)}
          >
            <button
              type="button"
              className="btn btn--navy btn--sm pdf-menu-trigger"
              onClick={() => setPdfMenuOpen((prev) => !prev)}
              aria-haspopup="menu"
              aria-expanded={pdfMenuOpen}
              aria-label={ui.header.savePdfAria}
            >
              <Printer size={15} aria-hidden="true" />
              <span className="header-pdf-text">{ui.header.savePdf}</span>
              <ChevronDown size={13} className="pdf-menu-chevron" aria-hidden="true" />
            </button>

            <div className="pdf-dropdown-bridge" role="menu" aria-label={ui.header.savePdf}>
              <div className="pdf-dropdown-panel">
                <button
                  type="button"
                  role="menuitem"
                  className="pdf-dropdown-item"
                  onClick={() => handleSelectPrintMode('full')}
                >
                  <FileText size={15} className="pdf-dropdown-icon" aria-hidden="true" />
                  <span className="pdf-dropdown-text">
                    <span className="pdf-dropdown-title">{ui.header.savePdfFull}</span>
                    <span className="pdf-dropdown-desc">{ui.header.savePdfFullDesc}</span>
                  </span>
                </button>
                <button
                  type="button"
                  role="menuitem"
                  className="pdf-dropdown-item"
                  onClick={() => handleSelectPrintMode('projects')}
                >
                  <FolderKanban size={15} className="pdf-dropdown-icon" aria-hidden="true" />
                  <span className="pdf-dropdown-text">
                    <span className="pdf-dropdown-title">{ui.header.savePdfPortfolio}</span>
                    <span className="pdf-dropdown-desc">{ui.header.savePdfPortfolioDesc}</span>
                  </span>
                </button>
              </div>
            </div>
          </div>

          <button
            type="button"
            className="btn btn--ghost-icon"
            onClick={onToggleTheme}
            aria-label={theme === 'dark' ? ui.header.toLightMode : ui.header.toDarkMode}
            title={theme === 'dark' ? ui.header.toLightMode : ui.header.toDarkMode}
          >
            {theme === 'dark' ? (
              <Sun size={18} aria-hidden="true" />
            ) : (
              <Moon size={18} aria-hidden="true" />
            )}
          </button>

          <button
            type="button"
            className="btn btn--ghost-icon mobile-menu-btn"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav-drawer"
            aria-label={mobileOpen ? ui.header.closeMenu : ui.header.openMenu}
          >
            {mobileOpen ? (
              <X size={20} aria-hidden="true" />
            ) : (
              <Menu size={20} aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      <div
        id="mobile-nav-drawer"
        className={`mobile-drawer ${mobileOpen ? 'is-open' : ''}`}
        aria-hidden={!mobileOpen}
      >
        <ul className="mobile-nav-list">
          {navItems.map((item) => (
            <li key={item.id}>
              <a
                href={`#${item.id}`}
                className="mobile-nav-link"
                onClick={() => setMobileOpen(false)}
              >
                {item.label}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </header>
  );
}
