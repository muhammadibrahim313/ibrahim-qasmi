import { createRoot, hydrateRoot } from 'react-dom/client';
import Page from './own/Page';

// The finished page already holds its text (scripts/prerender.mjs). Then React only takes over, otherwise it draws the page.
const root = document.getElementById('root')!;
if (root.hasChildNodes()) hydrateRoot(root, <Page />); else createRoot(root).render(<Page />);
