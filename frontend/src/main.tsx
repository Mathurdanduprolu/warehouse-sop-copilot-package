import { StrictMode } from 'react'; import { createRoot } from 'react-dom/client'; import App from './App'; import './styles.css'; import type { RuntimeConfig } from './types';
async function start() { const response = await fetch('/config.json', { cache: 'no-store' }); if (!response.ok) throw new Error('Runtime configuration is unavailable.'); const config = await response.json() as RuntimeConfig; createRoot(document.getElementById('root')!).render(<StrictMode><App config={config}/></StrictMode>); }
void start();
