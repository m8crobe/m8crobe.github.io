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
        <HeroSection onPrintPdf={handlePrintPdf} />
        <AboutSection />
        <CareerSection />
        <SkillsSection />
        <AiAutomationSection />
        <ProjectsSection />
        <ManufacturingSection />
        <EducationCertSection />
        <ContactSection onPrintPdf={handlePrintPdf} />
      </main>
    </>
  );
}

/**
 * 경력 개발자 포트폴리오 루트 애플리케이션
 * - 한국어(KO) · 영어(EN) · 일본어(JA) 다국어 전환을 지원합니다.
 */
export function App() {
  return (
    <LanguageProvider>
      <PortfolioContent />
    </LanguageProvider>
  );
}

export default App;
