import { Globe } from 'lucide-react';

/** The website of a company or school, written out so that everybody sees where to click. */
const SiteLink = ({ href, label }: { href: string; label?: string }) => (
  <a href={href} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 min-h-[44px] text-sm font-semibold text-primary ">
    <Globe className="h-4 w-4" aria-hidden="true" /><span className="grow-line">{label ?? new URL(href).hostname.replace(/^www\./, '')}</span>
  </a>
);

export default SiteLink;
