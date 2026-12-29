import { renderToString } from 'react-dom/server';
import Everything from './pages/Everything';
import Index from './pages/Index';

/** The pages as plain HTML, for scripts/prerender.mjs. */
export const pages: Record<string, () => string> = {
  'index.html': () => renderToString(<Index />),
  'everything/index.html': () => renderToString(<Everything />),
};
