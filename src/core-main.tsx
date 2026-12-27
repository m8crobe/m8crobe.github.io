import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import './styles/variables.css';
import './styles/global.css';
import './styles/print.css';
import { App } from './App';
import { corePortfolioData, coreUi } from './data/profiles/core';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App customUi={coreUi} customData={corePortfolioData} showLangSwitcher={false} />
  </StrictMode>
);
