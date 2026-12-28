import { useCallback, useEffect } from 'react';
import { AboutSection } from './components/AboutSection';
import { AiAutomationSection } from './components/AiAutomationSection';
import { CareerSection } from './components/CareerSection';
import { ContactSection } from './components/ContactSection';
import { EducationCertSection } from './components/EducationCertSection';
import { Header } from './components/Header';
import type { PrintMode } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { ManufacturingSection } from './components/ManufacturingSection';
import { ProjectsPrintSheet } from './components/ProjectsPrintSheet';
import { ProjectsSection } from './components/ProjectsSection';
import { SkillsSection } from './components/SkillsSection';
import { useTheme } from './hooks/useTheme';
import { LanguageProvider, useLanguage } from './i18n/LanguageContext';
import type { PortfolioLocaleData } from './i18n/types';
import type { Language, UiDictionary } from './i18n/ui';

function PortfolioContent({ portfolioUrl }: { portfolioUrl: string }) {
  const { theme, toggleTheme } = useTheme();
  const { ui } = useLanguage();

  // URL 쿼리(?print=projects)로 진입한 경우 포트폴리오 2페이지 전용 인쇄 모드 유지
  useEffect(() => {
    try {
      const params = new URLSearchParams(window.location.search);
      if (params.get('print') === 'projects') {
        document.documentElement.dataset.printMode = 'projects';
      }
    } catch {
      // 무시
    }
  }, []);

  const handlePrintPdf = useCallback((mode: PrintMode) => {
    const rootEl = document.documentElement;
    if (mode === 'projects') {
      rootEl.dataset.printMode = 'projects';
      const cleanup = () => {
        delete rootEl.dataset.printMode;
        window.removeEventListener('afterprint', cleanup);
      };
      window.addEventListener('afterprint', cleanup, { once: true });
      window.requestAnimationFrame(() => {
        window.requestAnimationFrame(() => {
          window.print();
        });
      });
      return;
    }

    delete rootEl.dataset.printMode;
    window.print();
  }, []);

  return (
    <>
      <a href="#main-content" className="skip-link">
        {ui.skipToMain}
      </a>

      <Header theme={theme} onToggleTheme={toggleTheme} onPrintPdf={handlePrintPdf} />

      <main id="main-content">
        <HeroSection />
        <AboutSection />
        <CareerSection />
        <SkillsSection />
        <ProjectsSection />
        <AiAutomationSection />
        <ManufacturingSection />
        <EducationCertSection />
        <ContactSection />
      </main>

      <ProjectsPrintSheet portfolioUrl={portfolioUrl} />
    </>
  );
}

interface AppProps {
  customUiMap?: Record<Language, UiDictionary>;
  customDataMap?: Record<Language, PortfolioLocaleData>;
  showLangSwitcher?: boolean;
  /** 포트폴리오 전용 PDF 하단에 표시할 라이브 URL */
  portfolioUrl?: string;
}

/**
 * 경력 개발자 포트폴리오 루트 애플리케이션
 * - 기본 경로(/)에서는 한국어(KO) · 영어(EN) · 일본어(JA) 다국어 전환을 지원합니다.
 * - /core 등 분기 경로에서는 전용 다국어 맵(customUiMap/customDataMap)을 주입해 독립적으로 렌더링합니다.
 */
export function App({
  customUiMap,
  customDataMap,
  showLangSwitcher = true,
  portfolioUrl = 'https://m8crobe.github.io/',
}: AppProps = {}) {
  return (
    <LanguageProvider
      customUiMap={customUiMap}
      customDataMap={customDataMap}
      showLangSwitcher={showLangSwitcher}
    >
      <PortfolioContent portfolioUrl={portfolioUrl} />
    </LanguageProvider>
  );
}

export default App;
