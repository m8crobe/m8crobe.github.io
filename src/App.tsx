import { useCallback } from 'react';
import { AboutSection } from './components/AboutSection';
import { AiAutomationSection } from './components/AiAutomationSection';
import { CareerSection } from './components/CareerSection';
import { ContactSection } from './components/ContactSection';
import { EducationCertSection } from './components/EducationCertSection';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { ManufacturingSection } from './components/ManufacturingSection';
import { ProjectsSection } from './components/ProjectsSection';
import { SkillsSection } from './components/SkillsSection';
import { useTheme } from './hooks/useTheme';
import { LanguageProvider, useLanguage } from './i18n/LanguageContext';
import type { PortfolioLocaleData } from './i18n/types';
import type { Language, UiDictionary } from './i18n/ui';

function PortfolioContent() {
  const { theme, toggleTheme } = useTheme();
  const { ui } = useLanguage();

  const handlePrintPdf = useCallback(() => {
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
    </>
  );
}

interface AppProps {
  customUiMap?: Record<Language, UiDictionary>;
  customDataMap?: Record<Language, PortfolioLocaleData>;
  showLangSwitcher?: boolean;
}

/**
 * 경력 개발자 포트폴리오 루트 애플리케이션
 * - 기본 경로(/)에서는 한국어(KO) · 영어(EN) · 일본어(JA) 다국어 전환을 지원합니다.
 * - /core 등 분기 경로에서는 전용 다국어 맵(customUiMap/customDataMap)을 주입해 독립적으로 렌더링합니다.
 */
export function App({ customUiMap, customDataMap, showLangSwitcher = true }: AppProps = {}) {
  return (
    <LanguageProvider
      customUiMap={customUiMap}
      customDataMap={customDataMap}
      showLangSwitcher={showLangSwitcher}
    >
      <PortfolioContent />
    </LanguageProvider>
  );
}

export default App;
