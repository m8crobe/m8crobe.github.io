import type { CertificationItem, EducationItem } from '../types/portfolio';

/**
 * 학력 데이터
 */
export const educationList: EducationItem[] = [
  {
    id: 'knou-cs',
    school: '한국방송통신대학교',
    major: '컴퓨터과학과',
    status: '재학',
  },
  {
    id: 'knou-biz',
    school: '한국방송통신대학교',
    major: '경영학과',
    status: '졸업',
  },
];

/**
 * 자격증 데이터
 */
export const certificationList: CertificationItem[] = [
  {
    id: 'eip',
    name: '정보처리기사',
    category: 'IT · 소프트웨어',
  },
  {
    id: 'sqld',
    name: 'SQL 개발자(SQLD)',
    category: '데이터베이스',
  },
  {
    id: 'bis',
    name: '경영정보시각화능력',
    category: 'BI · 데이터 시각화',
  },
  {
    id: 'com1',
    name: '컴퓨터활용능력 1급',
    category: 'OA · 데이터 활용',
  },
  {
    id: 'history1',
    name: '한국사능력검정시험 1급',
    category: '교양 · 역사',
  },
];
