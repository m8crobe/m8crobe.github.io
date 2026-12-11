import { useEffect, useMemo, useState } from 'react';
import { Menu, Moon, Printer, Sun, X } from 'lucide-react';
import type { Theme } from '../hooks/useTheme';
import { useLanguage } from '../i18n/LanguageContext';
import type { Language } from '../i18n/ui';

interface HeaderProps {
  theme: Theme;
  onToggleTheme: () => void;
  onPrintPdf: () => void;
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
  const { lang, setLang, ui, data } = useLanguage();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeSection, setActiveSection] = useState<string>('home');

  const navItems = useMemo(() => {
    const items = [
      { id: 'about', label: ui.nav.about },
      { id: 'career', label: ui.nav.career },
      { id: 'skills', label: ui.nav.skills },
      { id: 'ai-automation', label: ui.nav.aiAutomation },
    ];
    if (data.projects.length > 0) {
      items.push({ id: 'projects', label: ui.nav.projects });
    }
    items.push(
      { id: 'manufacturing', label: ui.nav.manufacturing },
      { id: 'education', label: ui.nav.education },
      { id: 'contact', label: ui.nav.contact }
    );
    return items;
  }, [ui.nav, data.projects.length]);

  useEffect(() => {
    const sectionIds = ['home', ...navItems.map((item) => item.id)];
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible.length > 0) {
          setActiveSection(visible[0].target.id);
        }
      },
      { rootMargin: '-20% 0px -65% 0px', threshold: [0.1, 0.35] }
    );

    sectionIds.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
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
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="header-actions">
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

          <button
            type="button"
            className="btn btn--navy btn--sm"
            onClick={onPrintPdf}
            aria-label={ui.header.savePdfAria}
          >
            <Printer size={15} aria-hidden="true" />
            <span className="header-pdf-text">{ui.header.savePdf}</span>
          </button>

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
