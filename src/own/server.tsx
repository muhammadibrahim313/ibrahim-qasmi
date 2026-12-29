import { renderToString } from 'react-dom/server';
import Page from './Page';

/** The page as plain HTML, for scripts/prerender.mjs. */
export const html = () => renderToString(<Page />);
