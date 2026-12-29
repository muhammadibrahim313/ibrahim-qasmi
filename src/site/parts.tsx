import { ArrowUpRight } from 'lucide-react';
import { THINGS } from '@/data/everything';
import { useMark } from './Dots';

export { day } from './day';

/** Links to other sites open in a new tab. */
export const out = { target: '_blank', rel: 'noopener noreferrer' };
/** The number of a thing in the list, by its title. */
export const id = (title: string) => THINGS.findIndex(t => t.t === title);
export const kind = (k: string) => ({ ['--c' as string]: `var(--${k})` });

export const Out = ({ href, children }: { href: string; children: string }) => <a className="out" href={href} {...out}>{children}<ArrowUpRight aria-hidden="true" /></a>;

/** An empty place in a list, where the dot of this thing lands. */
export const Bullet = ({ i }: { i: number }) => <i className="dot" data-dot={i} aria-hidden="true" />;

/** For the lines of a list next to a picture: pointing at a line shows its dots. */
export const usePoint = () => {
  const mark = useMark();
  return (dots: number[]) => { const list = dots.filter(i => i >= 0), on = () => mark(list), off = () => mark([]); return { onPointerEnter: on, onPointerLeave: off, onFocus: on, onBlur: off }; };
};

/** Lines with a big word in front: a place, a number. */
export type Line = { big: string; name: string; href?: string; text: string; dots: number[] };
export const Lines = ({ lines }: { lines: Line[] }) => {
  const point = usePoint();
  return <ul className="lines">{lines.map(l => <li key={l.name} {...point(l.dots)}><b>{l.big}</b>{l.href ? <a href={l.href} {...out}>{l.name}</a> : <strong>{l.name}</strong>}<span>{l.text}</span></li>)}</ul>;
};
