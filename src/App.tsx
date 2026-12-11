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

/**
 * 경력 개발자 포트폴리오 루트 애플리케이션
 * - 섹션 단위로 컴포넌트화되어 있으며, 각 데이터는 src/data/* 에서 독립적으로 관리합니다.
 */
export function App() {
  const { theme, toggleTheme } = useTheme();

  /** 브라우저 인쇄 대화상자를 호출하여 PDF 저장을 지원합니다. */
  const handlePrintPdf = useCallback(() => {
    window.print();
  }, []);

  return (
    <>
      <a href="#main-content" className="skip-link">
        본문으로 바로가기
      </a>

      <Header
        theme={theme}
        onToggleTheme={toggleTheme}
        onPrintPdf={handlePrintPdf}
      />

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

export default App;
