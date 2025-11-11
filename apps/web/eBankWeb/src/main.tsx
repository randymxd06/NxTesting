import { StrictMode } from 'react';
import { BrowserRouter } from 'react-router-dom';
import * as ReactDOM from 'react-dom/client';
import App from './app/app';

console.log('[main.tsx] Starting application...');
console.log('[main.tsx] Looking for root element...');

const rootElement = document.getElementById('root');
console.log('[main.tsx] Root element found:', rootElement);

if (!rootElement) {
  console.error('[main.tsx] ERROR: Root element not found!');
  document.body.innerHTML = '<h1 style="color: red;">ERROR: Root element not found!</h1>';
} else {
  console.log('[main.tsx] Creating React root...');
  const root = ReactDOM.createRoot(rootElement as HTMLElement);

  console.log('[main.tsx] Rendering app...');
  root.render(
    <StrictMode>
      <BrowserRouter>
        <App />
      </BrowserRouter>
    </StrictMode>
  );
  console.log('[main.tsx] App rendered successfully!');
}
