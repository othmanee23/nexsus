import {StrictMode} from 'react';
import {createRoot} from 'react-dom/client';
import App, {loadFrenchServicePage} from './App.tsx';
import {TEMARA_SEO_ROUTE} from './serviceRoutes';
import './index.css';
import './components/RabatWebPage.css';
import './components/services/FrenchServicePage.css';

const root = document.getElementById('root')!;
const mount = (servicePage?: Awaited<ReturnType<typeof loadFrenchServicePage>>['default']) => {
  createRoot(root).render(
    <StrictMode>
      <App initialServicePage={servicePage} />
    </StrictMode>,
  );
};

if (window.location.pathname.replace(/\/+$/, '') === TEMARA_SEO_ROUTE) {
  // Keep the prerendered page visible until its interactive component is ready.
  void loadFrenchServicePage().then(({default: servicePage}) => mount(servicePage));
} else {
  mount();
}
