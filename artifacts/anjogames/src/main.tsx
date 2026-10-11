import { createRoot } from 'react-dom/client';

import App from './App';
import { ErrorBoundary } from '@/components/error-boundary';

import './index.css';

if ('serviceWorker' in navigator && window.isSecureContext) {
  window.addEventListener(
    'load',
    () => {
      const baseUrl = import.meta.env.BASE_URL;
      navigator.serviceWorker
        .register(`${baseUrl}sw.js`, {
          scope: baseUrl,
          updateViaCache: 'none',
        })
        .catch((error: unknown) => {
          console.error('Não foi possível ativar o suporte de instalação.', error);
        });
    },
    { once: true },
  );
}

createRoot(document.getElementById('root')!, {
  // Keeps caught errors off reportError(), which would raise the dev overlay.
  onCaughtError: (error, errorInfo) => {
    console.error(error, errorInfo.componentStack);
  },
}).render(
  <ErrorBoundary>
    <App />
  </ErrorBoundary>,
);
