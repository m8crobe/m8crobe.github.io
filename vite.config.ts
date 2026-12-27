import { defineConfig, loadEnv } from 'vite';
import react from '@vitejs/plugin-react';

/**
 * Vite 빌드 및 배포 설정
 * - 멀티 엔트리 구성을 통해 기본 경로(/)와 핵심 업무 시스템 분기 경로(/core/)를 함께 빌드합니다.
 * - GitHub Pages 배포 시 환경 변수(VITE_BASE_PATH)를 통해 base 경로를 자동 반영합니다.
 */
export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, '.', '');
  return {
    plugins: [react()],
    base: env.VITE_BASE_PATH || './',
    build: {
      rollupOptions: {
        input: {
          main: 'index.html',
          core: 'core/index.html',
        },
      },
    },
  };
});
