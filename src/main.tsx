import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import { HelmetProvider } from 'react-helmet-async';
import App from './App';
import { LanguageProvider } from './hooks/useLanguage';
import './styles/global.css';
import './styles/animations.css';

/**
 * Links antigos usavam hash (`/#/projects`). Quem tiver um salvo continua
 * chegando ao lugar certo: o hash é convertido em caminho antes do React montar.
 */
const legacyHash = window.location.hash;
if (/^#\/[a-z-]*/i.test(legacyHash)) {
  const base = import.meta.env.BASE_URL.replace(/\/+$/, '');
  const target = legacyHash.slice(1).replace(/^\/home$/, '/');
  window.history.replaceState(null, '', `${base}${target}${window.location.search}`);
}

const container = document.getElementById('root');

if (!container) {
  throw new Error('Elemento #root não encontrado no documento.');
}

createRoot(container).render(
  <StrictMode>
    <HelmetProvider>
      <LanguageProvider>
        {/* Caminhos limpos, sem hash. O 404.html gerado no build devolve esta
            mesma aplicação para qualquer rota aberta diretamente. */}
        <BrowserRouter basename={import.meta.env.BASE_URL}>
          <App />
        </BrowserRouter>
      </LanguageProvider>
    </HelmetProvider>
  </StrictMode>,
);
