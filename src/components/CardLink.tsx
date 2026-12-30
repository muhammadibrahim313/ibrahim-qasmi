import { ReactNode, useEffect } from 'react';

/** The link of a card. A click anywhere on the card opens it (CardClicks), and its words can still be marked and copied.
    The card needs the class "relative": it is the nearest positioned element around the link. */
const CardLink = ({ href, label, children }: { href: string; label?: string; children: ReactNode }) => (
  <a href={href} target="_blank" rel="noopener noreferrer" aria-label={label} data-card="" className="outline-none after:pointer-events-none after:absolute after:inset-0 after:rounded-lg after:content-[''] focus-visible:after:ring-2 focus-visible:after:ring-primary">
    {children}
  </a>
);

/** Once per page. It passes a click on a card to its link, but not when words were marked or another link or button was meant */
export const CardClicks = () => {
  useEffect(() => {
    const open = (e: MouseEvent) => {
      const start = e.target as Element;
      if (e.defaultPrevented || e.button || start.closest?.('a,button,input,textarea,select,label,summary')) return;
      if (window.getSelection()?.toString().trim()) return;
      for (let box: Element | null = start; box && box !== document.body; box = box.parentElement) {
        const link = box.querySelector<HTMLAnchorElement>('a[data-card]');
        if (!link) continue;
        if (link.offsetParent?.contains(start)) link.dispatchEvent(new MouseEvent('click', { bubbles: true, cancelable: true, ctrlKey: e.ctrlKey, metaKey: e.metaKey, shiftKey: e.shiftKey }));
        return;
      }
    };
    document.addEventListener('click', open);
    return () => document.removeEventListener('click', open);
  }, []);
  return null;
};

export default CardLink;
