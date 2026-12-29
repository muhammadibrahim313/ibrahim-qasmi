import { Kind, THINGS } from '@/data/everything';
import Dotted from './Dotted';
import { Bullet, kind, Out, out } from './parts';
import { LINKS } from './texts';

const rows = (k: Kind, s?: string) => THINGS.map((t, i) => ({ t, i })).filter(({ t }) => t.k === k && (!s || t.s === s)).reverse().sort((a, b) => (b.t.w || 0) - (a.t.w || 0));
const List = ({ list, year = false }: { list: ReturnType<typeof rows>; year?: boolean }) => <ul>{list.map(({ t, i }) => <li key={i}><Bullet i={i} /><a href={t.u} {...out}>{t.t}</a><span>{year ? `${t.r}, ${t.d.slice(0, 4)}` : t.r}</span></li>)}</ul>;

const Reading = () => (
  <section className="reading" data-stage="list">
    <div id="research" style={kind('research')}><h2><Dotted>Research</Dotted></h2><List list={rows('research').slice(0, 9)} /><p><Out href={LINKS.research}>All of it on my research site</Out></p></div>
    <div id="writing" style={kind('write')}><h2><Dotted>Writing</Dotted></h2><List list={rows('write', 'Article')} year /></div>
  </section>
);
export default Reading;
