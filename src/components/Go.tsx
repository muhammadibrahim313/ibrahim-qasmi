import { ArrowUpRight } from 'lucide-react';

/** The sign of a box that opens: a small ring. Under the mouse it fills, and a new arrow flies in while the old one leaves. The box needs the class "group". */
const Go = ({ className = '' }: { className?: string }) => (
  <span aria-hidden="true" className={`relative flex h-8 w-8 shrink-0 items-center justify-center overflow-hidden rounded-full border border-border text-muted-foreground transition-colors duration-500 ease-out group-hover:border-primary group-hover:bg-primary group-hover:text-primary-foreground ${className}`}>
    <ArrowUpRight className="h-4 w-4 transition-transform duration-500 ease-out group-hover:translate-x-7 group-hover:-translate-y-7" />
    <ArrowUpRight className="absolute h-4 w-4 -translate-x-7 translate-y-7 transition-transform duration-500 ease-out group-hover:translate-x-0 group-hover:translate-y-0" />
  </span>
);

export default Go;
