import type {
  AboutConfig,
  AdditionalAiExperience,
  AiAutomationItem,
  CareerItem,
  CertificationItem,
  EducationItem,
  ManufacturingConfig,
  ProfileConfig,
  ProjectItem,
  SkillCategory,
} from '../types/portfolio';

/** 언어별 전체 포트폴리오 데이터 묶음 */
export interface PortfolioLocaleData {
  profile: ProfileConfig;
  about: AboutConfig;
  career: CareerItem[];
  skills: SkillCategory[];
  aiAutomation: AiAutomationItem[];
  additionalAi: AdditionalAiExperience;
  projects: ProjectItem[];
  manufacturing: ManufacturingConfig;
  education: EducationItem[];
  certifications: CertificationItem[];
}
