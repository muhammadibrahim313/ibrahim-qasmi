import { useId, useState } from 'react';
import { ChevronDown } from 'lucide-react';

/** A list that opens and closes softly. */
const MoreList = ({ label, items }: { label: string; items: string[] }) => {
  const [open, setOpen] = useState(false), id = useId();
  return (
    <div>
      <button type="button" onClick={() => setOpen(!open)} aria-expanded={open} aria-controls={id} className="group/more inline-flex items-center gap-2 min-h-[44px] text-sm font-semibold text-foreground hover:text-primary transition-colors duration-300">
        <span className={`flex h-6 w-6 items-center justify-center rounded-full border transition-colors duration-300 ${open ? 'border-primary bg-primary text-primary-foreground' : 'border-border text-primary group-hover/more:border-primary'}`}><ChevronDown className={`h-3.5 w-3.5 transition-transform duration-500 ease-out ${open ? 'rotate-180' : ''}`} aria-hidden="true" /></span>
        {label}
      </button>
      <div id={id} className={`grid transition-[grid-template-rows,opacity,visibility] duration-500 ease-out ${open ? 'grid-rows-[1fr] opacity-100 visible' : 'grid-rows-[0fr] opacity-0 invisible'}`}>
        <div className="overflow-hidden"><ul className="list-disc pl-5 pt-1 pb-2 space-y-1.5 text-sm text-muted-foreground marker:text-primary">{items.map(i => <li key={i}>{i}</li>)}</ul></div>
      </div>
    </div>
  );
};

export default MoreList;
