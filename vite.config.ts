import { defineConfig, loadEnv } from 'vite';
import react from '@vitejs/plugin-react';

/**
 * Vite 빌드 및 배포 설정
 * - GitHub Pages 배포 시 환경 변수(VITE_BASE_PATH)를 통해 base 경로를 자동 반영합니다.
 * - 사용자 페이지(<username>.github.io) 배포 시 '/'를,
 *   저장소 페이지(<username>.github.io/<repo-name>/) 배포 시 '/<repo-name>/'를 사용합니다.
 */
export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, '.', '');
  return {
    plugins: [react()],
    base: env.VITE_BASE_PATH || './',
  };
});
