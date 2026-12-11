import { aboutConfig } from '../about';
import { additionalAiExperience, aiAutomationList } from '../aiAutomation';
import { careerList } from '../career';
import { certificationList, educationList } from '../education';
import { manufacturingConfig } from '../manufacturing';
import { profileConfig } from '../profile';
import { projectsList } from '../projects';
import { skillCategories } from '../skills';
import type { PortfolioLocaleData } from '../../i18n/types';

/** 한국어 포트폴리오 데이터 (기존 src/data/* 원본 파일 그대로 연동) */
export const koPortfolioData: PortfolioLocaleData = {
  profile: profileConfig,
  about: aboutConfig,
  career: careerList,
  skills: skillCategories,
  aiAutomation: aiAutomationList,
  additionalAi: additionalAiExperience,
  projects: projectsList,
  manufacturing: manufacturingConfig,
  education: educationList,
  certifications: certificationList,
};
