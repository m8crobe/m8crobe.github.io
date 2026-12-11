import { useEffect, useMemo, useState } from 'react';
import { Menu, Moon, Printer, Sun, X } from 'lucide-react';
import { profileConfig } from '../data/profile';
import { projectsList } from '../data/projects';
import type { Theme } from '../hooks/useTheme';

interface HeaderProps {
  theme: Theme;
  onToggleTheme: () => void;
  onPrintPdf: () => void;
}

/**
 * 상단 고정 네비게이션 바
 * - 등록된 개인 프로젝트가 없을 경우 Projects 메뉴 항목을 자동으로 숨깁니다.
 */
export function Header({ theme, onToggleTheme, onPrintPdf }: HeaderProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeSection, setActiveSection] = useState<string>('home');

  const navItems = useMemo(() => {
    const items = [
      { id: 'about', label: '소개' },
      { id: 'career', label: '개발 경력' },
      { id: 'skills', label: '기술 역량' },
      { id: 'ai-automation', label: 'AI · 자동화' },
    ];
    if (projectsList.length > 0) {
      items.push({ id: 'projects', label: '프로젝트' });
    }
    items.push(
      { id: 'manufacturing', label: '제조 현장 경험' },
      { id: 'education', label: '학력 · 자격증' },
      { id: 'contact', label: '연락처' }
    );
    return items;
  }, []);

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

  const brandText = profileConfig.name ? `${profileConfig.name} 포트폴리오` : '개발자 포트폴리오';

  return (
    <header className="site-header no-print">
      <div className="container header-inner">
        <a href="#home" className="brand-logo" aria-label="홈으로 이동">
          <span className="brand-mark" aria-hidden="true">
            DEV
          </span>
          <span>{brandText}</span>
        </a>

        <nav className="desktop-nav" aria-label="주요 섹션 메뉴">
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
          <button
            type="button"
            className="btn btn--navy btn--sm"
            onClick={onPrintPdf}
            aria-label="포트폴리오 PDF 저장 및 인쇄"
          >
            <Printer size={15} aria-hidden="true" />
            <span className="header-pdf-text">PDF 저장</span>
          </button>

          <button
            type="button"
            className="btn btn--ghost-icon"
            onClick={onToggleTheme}
            aria-label={theme === 'dark' ? '라이트 모드로 전환' : '다크 모드로 전환'}
            title={theme === 'dark' ? '라이트 모드로 전환' : '다크 모드로 전환'}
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
            aria-label={mobileOpen ? '메뉴 닫기' : '메뉴 열기'}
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
