import { ReactNode } from 'react';
import { createRoot, hydrateRoot } from 'react-dom/client';
import './index.css';

/** The finished pages already hold their text (scripts/prerender.mjs). Then React only takes over, otherwise it draws them. */
export const start = (page: ReactNode) => {
  const root = document.getElementById('root')!;
  if (root.hasChildNodes()) hydrateRoot(root, page); else createRoot(root).render(page);
};
