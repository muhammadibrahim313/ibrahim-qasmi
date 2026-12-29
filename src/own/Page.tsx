import { CSSProperties, ReactNode, useEffect, useState } from 'react';
import { flushSync } from 'react-dom';
import * as C from './content';
import { Icon, IconName, Mark, Out } from './icons';
import { NAME, SIGN } from './sign';
import './own.css';

const out = (u: string) => (/^#|^mailto/.test(u) ? {} : { target: '_blank', rel: 'noopener noreferrer' });
/** A link that covers its whole card: a click anywhere on the card opens it */
const Big = ({ to, children }: { to: string; children: ReactNode }) => <a className="big" href={to} {...out(to)}>{children}</a>;
const Links = ({ l }: { l?: (C.Link | undefined)[] }) => (l?.some(Boolean) ? <p className="links">{l.map(x => x && <a key={x[0] + x[1]} href={x[1]} {...out(x[1])}>{x[0]}<Out /></a>)}</p> : null);
const Art = ({ n }: { n: string }) => <img className="art" src={C.art(n)} alt="" width="800" height="629" loading="lazy" decoding="async" />;
const isLight = (hex: string) => [1, 3, 5].reduce((sum, at, i) => sum + parseInt(hex.slice(at, at + 2), 16) * [0.3, 0.59, 0.11][i], 0) > 150;
const vars = (v: Record<string, string | number>) => v as CSSProperties;

/** My name in Urdu script. It writes itself once, and again when the mouse is on it. */
const Sign = ({ id }: { id: string }) => {
  const [x, y, w, h] = SIGN.box.split(' '); let at = 0.3;
  return (
    <svg className="sign" viewBox={SIGN.box} role="img" aria-label="Ibrahim, written in Urdu script">
      <defs>{SIGN.strokes.map(([, pen, width, time], i) => { const start = at; at += time * 1.25; return <mask key={i} id={id + i} maskUnits="userSpaceOnUse" x={x} y={y} width={w} height={h}><path d={pen} pathLength={1} fill="none" stroke="#fff" strokeWidth={width} strokeLinejoin="round" style={{ animationDuration: `${time * 1.25}s`, animationDelay: `${start}s` }} /></mask>; })}</defs>
      {SIGN.strokes.map(([d], i) => <path key={i} d={d} mask={`url(#${id}${i})`} />)}
    </svg>
  );
};

const bar = (light: boolean) => document.querySelector('meta[name="theme-color"]')?.setAttribute('content', light ? '#f7f5f0' : '#131926');
/** Sections of the earlier page, and where their content is now */
const OLD: Record<string, string> = { home: 'top', about: 'story', skills: 'studies', experience: 'work', mentorship: 'teaching', 'community-leadership': 'teaching', publications: 'research', blogs: 'articles', testimonials: 'words', achievements: 'kaggle', 'kaggle-competitions': 'kaggle', 'kaggle-site': 'kaggle', 'competitive-programming': 'hackathons' };
const TABS: [string, string, IconName, number][] = [
  ['story', 'My story', 'story', 5], ['kaggle', 'Kaggle', 'kaggle', 1], ['hackathons', 'Hackathons', 'hackathons', 1], ['projects', 'Projects', 'projects', 2], ['work', 'Work', 'work', 2],
  ['teaching', 'Teaching', 'teaching', 3], ['mentoring', 'Mentoring', 'mentoring', 3], ['crew', 'BTAJI Crew', 'crew', 3], ['research', 'Papers', 'research', 4], ['articles', 'Articles', 'articles', 4], ['studies', 'Studies', 'studies', 5], ['words', 'Words', 'words', 5], ['contact', 'Contact', 'contact', 5],
];
const Section = ({ id, title, line, side, first, children }: { id: string; title: string; line?: ReactNode; side?: ReactNode; first?: boolean; children: ReactNode }) => (
  <section id={id} className={`sec ${id}`} aria-labelledby={id + '-t'}>
    <header><Icon name={TABS.find(t => t[0] === id)![2]} size={38} /><div>{first ? <h2 id={id + '-t'}>{title}</h2> : <h3 id={id + '-t'}>{title}</h3>}{line && <p>{line}</p>}</div>{side}</header>
    {children}
  </section>
);
const Chapter = ({ n, title, line, children }: { n: number; title: ReactNode; line: string; children: ReactNode }) => <div className={`chapter c${n}`}><div className="verb"><h2>{title}</h2><p>{line}</p></div>{children}</div>;
/** One of the four words of the first sentence. With the mouse on it, its drawing appears beside my photo. */
const Word = ({ to, n, children }: { to: string; n: number; children: ReactNode }) => <a className={`word c${n}`} href={to}>{children}</a>;
const HELD = ['cup', 'dsbro', 'g8', 'date'];

const Cards = ({ of, compact }: { of: C.Card[]; compact?: boolean }) => (
  <div className={compact ? 'cards compact' : 'cards'}>
    {of.map(c => (
      <article key={c.t} className="card">
        {c.art && <div className="stage"><Art n={c.art} />{c.mark === 'play' && <span className="playing" aria-hidden="true" />}</div>}
        <h4><Big to={c.to}>{c.t}</Big></h4>
        {c.text && <p>{c.text}</p>}
        {(c.top || c.links) && <div className="foot">{c.top && <p className="meta">{c.mark && c.mark !== 'play' && <Mark name={c.mark} />}{c.top}</p>}<Links l={c.links} /></div>}
      </article>
    ))}
  </div>
);

const News = () => {
  const [list, setList] = useState(C.NEWS), [stop, setStop] = useState(false);
  useEffect(() => { fetch('https://research.ibrahimqasmi.com/news.json').then(r => r.json()).then(l => Array.isArray(l) && l.length > 2 && l.every(n => n.t && n.y && /^https:/.test(n.u)) && setList(l.slice(0, 7))).catch(() => undefined); }, []);
  const row = (copy: boolean) => <ul aria-hidden={copy || undefined}>{list.map(n => <li key={n.t}><a href={n.u} {...out(n.u)} tabIndex={copy ? -1 : undefined}>{n.t}</a><span>{n.y}</span></li>)}</ul>;
  return (
    <div className={stop ? 'news stop' : 'news'} role="region" aria-label="News">
      <b>News</b>
      <div className="track"><div className="run" style={{ animationDuration: `${list.length * 9}s` }}>{row(false)}{row(true)}</div></div>
      <button type="button" onClick={() => setStop(!stop)} aria-label={stop ? 'Let the news move' : 'Stop the news'}><svg viewBox="0 0 12 12" width="12" height="12" aria-hidden="true">{stop ? <path d="M3 1.5v9l7-4.5z" /> : <path d="M2.5 1.5h2.4v9H2.5zM7.1 1.5h2.4v9H7.1z" />}</svg></button>
    </div>
  );
};

const Story = () => {
  const [long, setLong] = useState(false);
  return (
    <Section id="story" title="My story" first side={<div className="switch" role="group" aria-label="How long should the story be?"><button type="button" aria-pressed={!long} onClick={() => setLong(false)}>Short</button><button type="button" aria-pressed={long} onClick={() => setLong(true)}>Long</button></div>}>
      <div className="tell">
        <div className="page">
          {long ? C.LONG.map(([h, t]) => <p key={h}><b>{h}.</b> {t}</p>) : C.SHORT.map(t => <p key={t}>{t}</p>)}
          {!long && <p><button type="button" className="more" onClick={() => setLong(true)}>Read the long version</button></p>}
          <svg className="full" viewBox={NAME.box} role="img" aria-label="Muhammad Ibrahim Qasmi, written in Urdu script"><path d={NAME.d} /></svg>
        </div>
        <blockquote className="note"><p>{C.QUOTE.text}</p><footer><Big to={C.QUOTE.to}>{C.QUOTE.from}</Big></footer></blockquote>
      </div>
    </Section>
  );
};

/** The tabs. They change while you scroll, the page beside them does not have to. */
const Rail = () => {
  const [at, setAt] = useState(''), [light, setLight] = useState(false);
  // the script in index.html has set the colours already, the button only has to know which
  useEffect(() => { const is = document.documentElement.dataset.theme === 'light'; setLight(is); bar(is); }, []);
  const turn = () => {
    const go = () => { document.documentElement.dataset.theme = light ? 'dark' : 'light'; bar(!light); flushSync(() => setLight(!light)); };
    try { localStorage.setItem('theme', light ? 'dark' : 'light'); } catch { /* private window */ }
    if ('startViewTransition' in document && !matchMedia('(prefers-reduced-motion: reduce)').matches) (document as Document & { startViewTransition: (f: () => void) => void }).startViewTransition(go); else go();
  };
  // links from other sites to the sections of the earlier page
  useEffect(() => { const now = OLD[location.hash.slice(1)]; if (now) document.getElementById(now)?.scrollIntoView(); }, []);
  // the tabs show where you are
  useEffect(() => {
    const all = [...document.querySelectorAll<HTMLElement>('main .sec')];
    const see = () => setAt(innerHeight + scrollY > document.documentElement.scrollHeight - 8 ? 'contact' : [...all].reverse().find(s => s.getBoundingClientRect().top < innerHeight * 0.4)?.id || '');
    see(); addEventListener('scroll', see, { passive: true }); addEventListener('resize', see);
    return () => { removeEventListener('scroll', see); removeEventListener('resize', see); };
  }, []);
  useEffect(() => { const nav = document.querySelector<HTMLElement>('.rail nav'), a = nav?.querySelector<HTMLElement>('[aria-current]'); if (nav && nav.scrollWidth > nav.clientWidth) nav.scrollTo({ left: a ? a.offsetLeft - nav.clientWidth / 2 + a.offsetWidth / 2 : 0, behavior: 'smooth' }); }, [at]);

  return (
    <aside className="rail">
      <a className="home" href="#top" aria-label="Ibrahim Qasmi, back to the top"><Sign id="r" /></a>
      <nav aria-label="Sections">{TABS.map(([id, name, icon, n], i) => <a key={id} href={'#' + id} className={`c${n}${i && TABS[i - 1][3] !== n ? ' next' : ''}`} aria-current={at === id || undefined}><Icon name={icon} /><span>{name}</span></a>)}</nav>
      <div className="low">
        <a className="book" href={C.L.book} {...out(C.L.book)}>Book a session</a>
        <button type="button" className="theme" onClick={turn} aria-label={light ? 'Switch to dark mode' : 'Switch to light mode'}><Icon name={light ? 'moon' : 'sun'} size={20} /><span>{light ? 'Dark mode' : 'Light mode'}</span></button>
      </div>
    </aside>
  );
};

const Page = () => (
    <div className="own">
      <a className="skip" href="#main">Skip to content</a>
      <Rail />
      <main id="main">
        <News />
        <div className="hero" id="top">
          <div>
            <h1><b>Ibrahim</b> <Word to="#kaggle" n={1}>competes</Word>, <Word to="#projects" n={2}>builds</Word>, <Word to="#teaching" n={3}>teaches</Word> and <Word to="#research" n={4}>writes</Word>.</h1>
            <p className="lead">I’m Muhammad Ibrahim Qasmi, a data scientist at Blue Whale Studios, from Sahiwal in Pakistan. At 19 I became a three-time Kaggle Grandmaster, and in June 2026 I was number one in the world in Kaggle Datasets.</p>
            <p className="go"><a className="book" href={C.L.book} {...out(C.L.book)}>Book a session</a><a className="cv" href={C.L.cv} {...out(C.L.cv)}>My CV</a><a className="mail" href={'mailto:' + C.L.mail}>{C.L.mail}</a></p>
          </div>
          <figure><svg viewBox={SIGN.box} aria-hidden="true"><path d={SIGN.strokes.map(s => s[0]).join('')} /></svg><img src={C.pic('me')} width="1000" height="1000" alt="Muhammad Ibrahim Qasmi" />{HELD.map((n, i) => <span key={n} className={`held h${i + 1}`}><Art n={n} /></span>)}</figure>
        </div>
        <div className="chapter c5 first"><Story /></div>

        <Chapter n={1} title={<>I <b>compete</b></>} line="On Kaggle, at hackathons and in coding contests.">
          <Section id="kaggle" title="Kaggle" line="Datasets, notebooks, discussions and competitions.">
            <div className="climb">
              <p>From 392nd to first in the world</p>
              <ol>{C.JOURNEY.map(([day, title, place, post, where], i) => <li key={day} style={vars({ '--i': i })}>{i === C.JOURNEY.length - 1 && <Art n="cup" />}<a href={post} {...out(post)}><strong>{place}</strong><b>{title}</b><span>{where ?? 'in Datasets'}</span><time>{day}</time></a></li>)}</ol>
            </div>
            <h4 className="sub">Six competitions</h4>
            <Cards of={C.KAGGLE} compact />
            <h4 className="sub">Four of my notebooks</h4>
            <div className="books4">{C.NOTEBOOKS.map(([t, votes, p, u]) => <article key={t} className="nb"><img src={C.pic(p)} alt="" width="640" height="360" loading="lazy" /><h5><Big to={u}>{t}</Big></h5><p className="meta"><Mark name="gold" />{votes} upvotes</p></article>)}</div>
            <a className="band" href={C.L.kaggle} {...out(C.L.kaggle)}><span>My whole Kaggle, on my own site</span><small>Read 85 notebooks, open 17 datasets, see all 71 competitions</small><Out /></a>
          </Section>

          <Section id="hackathons" title="Hackathons" line="More than fifty hackathons and competitions, and prizes at seven hackathons.">
            <div className="passes">
              {C.WINS.map((w, i) => (
                <article key={w.app} className={i % 6 ? 'pass' : 'pass wide'}>
                  <div className="stage"><Art n={w.art} /></div>
                  <div className="stub"><p className="result"><Mark name={/^1st/.test(w.result) ? 'cup' : /^2nd/.test(w.result) ? 'silver' : 'star'} />{w.result}</p><h4><Big to={w.to}>{w.app}</Big></h4><p>{w.text}</p><p className="event">{w.event}</p><Links l={[['See the proof', w.to], w.code ? ['Code', w.code] : undefined]} /></div>
                </article>
              ))}
            </div>
            <h4 className="sub">In the room</h4>
            <div className="prints">{C.ROOMS.map(r => <figure key={r.t}><div className="print"><img src={C.pic(r.pic)} alt={r.alt} loading="lazy" /></div><figcaption><h5><Big to={r.to}>{r.t}</Big></h5><p>{r.text}</p><div className="foot"><p className="meta">{r.top}</p><Links l={r.links} /></div></figcaption></figure>)}</div>
            <h4 className="sub">{C.MORE.length} more, with what we built</h4>
            <ul className="tickets">{C.MORE.map(([e, b, r, c]) => <li key={e}><span>{e}</span><b>{b ? <a href={C.code(r)} {...out('x')}>{b}<Out /></a> : 'Took part'}</b>{c && <a className="cert" href={c} {...out(c)}>Certificate</a>}</li>)}</ul>
            <div className="shell"><p aria-hidden="true"><i /><i /><i /></p><h4>Coding contests</h4><ul>{C.CODING.map(([t, r, u]) => <li key={t}><a href={u} {...out(u)}><span>{t}</span><b>{r}</b></a></li>)}</ul></div>
          </Section>
        </Chapter>

        <Chapter n={2} title={<>I <b>build</b></>} line="Apps, tools for my own work, and software for companies.">
          <Section id="projects" title="Projects" line="Each picture says what the app does.">
            <Cards of={C.PROJECTS} />
            <a className="band" href={C.L.github + '?tab=repositories'} {...out('x')}><span>All my projects on GitHub</span><small>The code, and many more projects</small><Out /></a>
          </Section>
          <Section id="work" title="Work" line="Since January 2023.">
            <ol className="jobs">{C.WORK.map(([a, b, role, where, did]) => <li key={role + a}><time>{a} <span>to</span> {b}</time><div><h4>{role}</h4><p>{where}</p></div><ul>{did.map(d => <li key={d}>{d}</li>)}</ul></li>)}</ol>
          </Section>
        </Chapter>

        <Chapter n={3} title={<>I <b>teach</b></>} line="From one person on a call to 2,000 engineers in one course.">
          <Section id="teaching" title="Teaching" line="National programmes, classes to watch, and courses with their material.">
            <div className="sheets three">{C.LEAD.map(l => <article key={l.t} className="sheet award"><p className="big-n"><b>{l.n}</b> {l.what}</p><h4><Big to={l.to}>{l.t}</Big></h4><p>{l.text}</p><Links l={l.links} /></article>)}</div>
            <h4 className="sub">Classes on video</h4>
            <Cards of={C.VIDEOS} />
            <h4 className="sub">Grow with my courses, step by step</h4>
            <ol className="path">{C.PATH.map(([t, time, text, a, b], i) => <li key={t}><Art n={`g${i + 1}`} /><h5><Big to={a[1]}>{t}</Big></h5><p>{text}</p><div className="foot"><p className="meta"><Mark name="leaf" />{time}</p><Links l={[a, b]} /></div></li>)}</ol>
            <ul className="also">{C.ALSO.map(([t, x, l]) => <li key={t}><b>{t}</b><span>{x}</span><Links l={l} /></li>)}</ul>
          </Section>
          <Section id="mentoring" title="Mentoring" line="One to one, like over a cup of chai.">
            <div className="chai">
              <Art n="chai" />
              <div><p>Bring a question about Kaggle, a career in data, a hackathon or a paper.</p><dl>{C.TOPMATE.map(([a, b]) => <div key={b}><dt>{a}</dt><dd>{b}</dd></div>)}</dl><p className="go"><a className="book" href={C.L.book} {...out(C.L.book)}>Book a session</a><a className="cv" href="#words">What people say after it</a></p></div>
              <figure><div className="print"><img src={C.pic('times-square')} alt="Billboards in Times Square, one of them shows my Topmate profile" loading="lazy" /></div><figcaption>August 2025: Topmate showed me on a billboard in Times Square, New York</figcaption></figure>
            </div>
          </Section>
          <Section id="crew" title="BTAJI Crew" line="The community I started. Learn with friends, not alone.">
            <div className="crewbox">
              <div className="invite"><Art n="crew" /><div><h4>Come and learn with us</h4><p>More than 400 people who learn data science and AI together: Kaggle competitions, research sessions and shared projects. Bring a question, or share what you know.</p><p className="go"><a className="book" href={C.L.join} {...out(C.L.join)}>Join on WhatsApp</a><a className="cv" href={C.L.crew} {...out(C.L.crew)}>See the crew’s site</a></p></div></div>
              <div className="crewrow">
                <article className="card flat"><Art n="urdu" /><h5><Big to={C.L.crew + 'research-lab'}>Our research school, in Urdu</Big></h5><p>Seven free lessons: read papers, find a gap, run your first experiment, publish.</p></article>
                <article className="card flat plain"><h5>We host competitions</h5>{C.CREW.hosted.map(([t, x, u]) => <p key={t}><a href={u} {...out(u)}>{t}<Out /></a> {x}</p>)}</article>
                <article className="card flat plain"><h5>The team</h5><p>{C.CREW.team.map(([n, u]) => <a key={n} href={u} {...out(u)}>{n}<Out /></a>)}</p><p>Alumni: {C.CREW.alumni}.</p></article>
              </div>
            </div>
          </Section>
        </Chapter>

        <Chapter n={4} title={<>I <b>write</b></>} line="Papers for researchers, and articles for everyone who starts.">
          <Section id="research" title="Papers" line="One in Scientific Reports, seven preprints, and four more in review.">
            <div className="sheets">{C.PAPERS.map(p => <article key={p.t} className="sheet paper"><p className="journal"><span>{p.where}</span><time>{p.when}</time></p><Art n={p.art} /><h4><Big to={p.to}>{p.t}</Big></h4><p className="by">{p.by}</p><p>{p.text}</p><div className="foot"><p className="meta"><Mark name={p.done ? 'check' : 'page'} />{p.done ? 'Published, peer reviewed' : 'Preprint'}</p><Links l={p.links} /></div></article>)}</div>
            <a className="band" href={C.L.research} {...out(C.L.research)}><span>Everything on my research site</span><small>All papers, apps, awards and certificates</small><Out /></a>
          </Section>
          <Section id="articles" title="Articles" line="Each one explains one thing.">
            <div className="shelf">{C.BOOKS.map(([t, a, when, color, u]) => <article key={t} className={isLight(color) ? 'cover pale' : 'cover'} style={vars({ '--cover': color })}><div className="book3d"><div className="front"><h4><Big to={u}>{t}</Big></h4><Art n={a} /></div></div><p className="meta"><span>{when}</span><em>{/linkedin/.test(u) ? 'Read on LinkedIn' : 'Read on Medium'}<Out /></em></p></article>)}
              <a className="all" href={C.L.medium} {...out(C.L.medium)}><span>All articles on Medium</span><Out /></a></div>
          </Section>
        </Chapter>

        <Chapter n={5} title="More about me" line="What I study, what I work with, and what others say.">
          <Section id="studies" title="Studies and skills">
            <div className="study">
              <article className="card flat degree"><Art n="brain" /><h4>BS Information Technology</h4><p>Bahauddin Zakariya University, 2022 to 2026. My final project looks for aneurysms, small bulges in the blood vessels, in brain scans.</p><h4>Data Science for Bioengineering</h4><p>Five weeks online in autumn 2024, with Prof. Chen Li and Prof. Faisal Nawab (UC Irvine) and Prof. Reem Khojah (UC San Diego).</p></article>
              <dl className="skills">{C.SKILLS.map(([a, b]) => <div key={a}><dt>{a}</dt><dd>{b}</dd></div>)}</dl>
            </div>
          </Section>
          <Section id="words" title="What people say">
            <h4 className="sub">Teammates</h4>
            <div className="says">{C.TEAM.map(q => <blockquote key={q.name}><p>{q.quote}</p><footer><b>{q.name}</b> {q.role}</footer></blockquote>)}</div>
            <h4 className="sub">After a session with me</h4>
            <div className="says small">{C.MENTEES.map(q => <blockquote key={q.name}><p>{q.quote}</p><footer><b>{q.name}</b> {q.date}</footer></blockquote>)}</div>
          </Section>
          <Section id="contact" title="Write to me" line="A project, a job, a paper or a question.">
            <p className="post"><a href={'mailto:' + C.L.mail}>{C.L.mail}</a></p>
            <p className="profiles">{C.PROFILES.map(([n, u]) => <a key={n} href={u} {...out(u)}>{n}<Out /></a>)}</p>
          </Section>
        </Chapter>
      </main>
    </div>
);
export default Page;
