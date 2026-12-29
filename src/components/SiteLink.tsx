import { ArrowUpRight, Globe } from 'lucide-react';

/** The website of a company or school, written out so that everybody sees where to click. */
const SiteLink = ({ href }: { href: string }) => (
  <a href={href} target="_blank" rel="noopener noreferrer" className="group/site inline-flex items-center gap-1.5 min-h-[44px] text-sm font-semibold text-primary hover:underline underline-offset-4">
    <Globe className="h-4 w-4" aria-hidden="true" />{new URL(href).hostname.replace(/^www\./, '')}
    <ArrowUpRight className="h-4 w-4 transition-transform duration-300 ease-out group-hover/site:translate-x-0.5 group-hover/site:-translate-y-0.5" aria-hidden="true" />
  </a>
);

export default SiteLink;
