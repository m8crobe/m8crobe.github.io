import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import './styles/variables.css';
import './styles/global.css';
import './styles/print.css';
import { App } from './App';
import { corePortfolioDataMap, coreUiMap } from './data/profiles/core-locales';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App
      customUiMap={coreUiMap}
      customDataMap={corePortfolioDataMap}
      portfolioUrl="https://m8crobe.github.io/core/"
    />
  </StrictMode>
);
