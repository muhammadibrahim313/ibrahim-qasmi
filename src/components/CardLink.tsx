import { ReactNode } from 'react';

/** A link that covers its whole card, so a click anywhere on the card opens it.
    The card needs the class "relative". Other links inside the card need "relative z-10" to stay clickable. */
const CardLink = ({ href, label, children }: { href: string; label?: string; children: ReactNode }) => (
  <a href={href} target="_blank" rel="noopener noreferrer" aria-label={label} className="outline-none after:absolute after:inset-0 after:rounded-lg after:content-[''] focus-visible:after:ring-2 focus-visible:after:ring-primary">
    {children}
  </a>
);

export default CardLink;
