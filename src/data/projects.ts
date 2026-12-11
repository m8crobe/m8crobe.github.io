import type { ProjectItem } from '../types/portfolio';

/**
 * 개인 프로젝트(Projects) 데이터 설정 파일
 * - 등록된 항목이 없으면 화면 및 PDF에서 Projects 섹션 전체가 자동으로 숨겨집니다.
 * - 향후 개인 프로젝트가 완료되어 아래 배열에 항목을 추가하면
 *   상단 메뉴, Projects 섹션, 상세 모달이 자동으로 표시됩니다.
 */
export const projectsList: ProjectItem[] = [];
