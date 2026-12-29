import { ReactNode, useEffect, useState } from 'react';
import ProjectPicture, { PictureName } from '@/components/ProjectPicture';
import * as C from './content';
import './plain.css';

const out = (u: string) => (/^#|^mailto/.test(u) ? {} : { target: '_blank', rel: 'noopener noreferrer' });
const A = ({ to, children }: { to: string; children: ReactNode }) => <a href={to} {...out(to)}>{children}</a>;
const Links = ({ l }: { l?: C.Link[] }) => (l ? <p className="links">{l.map(([t, u]) => <A key={u} to={u}>{t}</A>)}</p> : null);

const Box = ({ b, picture }: { b: C.Box; picture?: ReactNode }) => (
  <article className={b.pic || picture ? 'box pic' : 'box'}>
    {picture || (b.pic && <img src={C.img(b.pic)} alt={b.alt || ''} loading="lazy" />)}
    <div>
      {b.top && <p className="tag">{b.top}</p>}
      <h3 className="t">{b.t}</h3>
      {b.text && <p>{b.text}</p>}
      {b.list && <ul>{b.list.map(x => <li key={x}>{x}</li>)}</ul>}
      {b.tags && <p className="soft">{b.tags.join(', ')}</p>}
      <Links l={b.links} />
    </div>
  </article>
);
const Boxes = ({ of, n = 3 }: { of: C.Box[]; n?: 2 | 3 | 4 }) => <div className={`boxes n${n}`}>{of.map(b => <Box key={b.t + b.top} b={b} />)}</div>;
const Numbers = ({ of }: { of: C.Link[] }) => <dl className="numbers">{of.map(([a, b]) => <div key={b}><dt>{a}</dt><dd>{b}</dd></div>)}</dl>;
const Section = ({ id, title, line, children }: { id: string; title: string; line?: string; children: ReactNode }) => <section id={id}><header><h2>{title}</h2>{line && <p>{line}</p>}</header><div className="in">{children}</div></section>;

const PROJECTS: [string, string, PictureName, C.Link[]][] = [
  ['Legal Buddy', 'Reads a contract, scores the risk and answers your questions about it.', 'legal-buddy', [['Demo', 'https://legal-buddy-v3-frontend-deployed.vercel.app/'], ['Code', C.L.github + '/legalbuddy-black-ponds-hack']]],
  ['dsbro', 'My Python package: the usual start of a data notebook in one import.', 'dsbro', [['PyPI', 'https://pypi.org/project/dsbro/'], ['Code', C.L.github + '/dsbro']]],
  ['Nano Banana Studio', 'One product photo becomes a post, a story and a banner.', 'nano-banana', [['Demo', 'https://nano-banana-appuct-marketing.streamlit.app/'], ['Code', C.L.github + '/Nano-Banana-Product-Marketing']]],
  ['EduNexus', 'A study plan, summaries and answers for students in one app.', 'edunexus', [['Demo', 'https://edunexus-2.streamlit.app/'], ['Code', C.L.github + '/EDUNEXUS-2.0']]],
  ['Kaggle Kernel Clone', 'Kaggle notebooks on your own servers, one pod for each notebook.', 'kernel-clone', [['Code', C.L.github + '/k8s-kaggle-kernel-clone']]],
  ['Kaggle MCP', 'Enter a Kaggle competition from a chat, without opening Kaggle.', 'kaggle-mcp', [['Guide', 'https://medium.com/@ibrahim313/how-to-submit-to-kaggle-competitions-using-mcp-vs-code-9003bbb5af63'], ['Code', C.L.github + '/Kaggle-Competitions-mcp']]],
];
const NAV = [['news', 'News'], ['kaggle', 'Kaggle'], ['hackathons', 'Hackathons'], ['projects', 'Projects'], ['work', 'Work'], ['teaching', 'Teaching'], ['research', 'Research'], ['writing', 'Writing'], ['words', 'Words'], ['contact', 'Contact']];

const Page = () => {
  const [look, setLook] = useState(() => (new URLSearchParams(location.search).get('look') === 'list' ? 'list' : 'boxes')), [at, setAt] = useState(''), [news, setNews] = useState(C.NEWS);
  useEffect(() => { document.documentElement.dataset.look = look; history.replaceState(null, '', `?look=${look}${location.hash}`); }, [look]);
  useEffect(() => { fetch('https://research.ibrahimqasmi.com/news.json').then(r => r.json()).then(l => Array.isArray(l) && l.length > 2 && l.every(n => n.t && /^https:/.test(n.u)) && setNews(l.slice(0, 7))).catch(() => undefined); }, []);
  // the bar shows where you are
  useEffect(() => { const s = [...document.querySelectorAll('main section[id]')]; const f = () => setAt([...s].reverse().find(e => e.getBoundingClientRect().top < innerHeight * 0.35)?.id || ''); f(); addEventListener('scroll', f, { passive: true }); return () => removeEventListener('scroll', f); }, []);
  useEffect(() => { document.querySelector('.bar nav')?.scrollTo({ left: (document.querySelector<HTMLElement>(`.bar [href="#${at}"]`)?.offsetLeft || 0) - 90, behavior: 'smooth' }); }, [at]);
  return (
    <>
      <a className="skip" href="#main">Skip to content</a>
      <div className="bar"><a className="name" href="#top">Ibrahim Qasmi</a><nav aria-label="Sections">{NAV.map(([i, t]) => <a key={i} href={'#' + i} aria-current={at === i || undefined}>{t}</a>)}</nav></div>
      <main id="main">
        <div className="top" id="top">
          <div>
            <h1>Muhammad Ibrahim Qasmi</h1>
            <p className="lead">I’m a data scientist at Blue Whale Studios and a final-year IT student from Sahiwal, Pakistan. At 19 I became the first Pakistani to make <a href="#kaggle">Kaggle Grandmaster</a> in three categories, and in June 2026 I was first in the world in Kaggle Datasets.</p>
            <p>I build <a href="#projects">AI apps</a>, do <a href="#research">research</a> on medical images and language models, and <a href="#teaching">teach</a> what I learn. I’ve entered more than 50 <a href="#hackathons">hackathons</a> and competitions, and won prizes at seven hackathons.</p>
            <p className="go"><A to={C.L.book}>Book a session</A><A to={C.L.cv}>My CV</A><A to={'mailto:' + C.L.mail}>{C.L.mail}</A></p>
            <p className="profiles">{C.PROFILES.map(([n, u]) => <A key={n} to={u}>{n}</A>)}</p>
          </div>
          <img src={C.img('me')} width="1000" height="1000" alt="Portrait of Muhammad Ibrahim Qasmi" />
        </div>
        <Numbers of={C.FACTS} />

        <Section id="news" title="News"><ul className="rows">{news.map(n => <li key={n.t}><span>{n.y}</span><A to={n.u}>{n.t}</A></li>)}</ul></Section>

        <Section id="kaggle" title="Kaggle" line="From 392nd to first in the world.">
          <Boxes of={C.BIG} n={2} />
          <h3>How it went</h3>
          <ul className="rows">{C.JOURNEY.map(([d, t, r, u]) => <li key={t}><span>{d}</span><A to={u}>{t}</A><em>{r}</em></li>)}</ul>
          <h3>Competitions</h3>
          <Boxes of={C.KAGGLE} />
          <p className="all"><A to={C.L.kaggle}>All my notebooks, datasets and 71 competitions</A></p>
        </Section>

        <Section id="hackathons" title="Hackathons" line="Seven prizes, three rooms, and many long nights.">
          <div className="wins"><Boxes of={C.WINS} /></div>
          <h3>In the room</h3>
          <Boxes of={C.ROOMS} />
          <h3>{C.MORE.length} more</h3>
          <ul className="two">{C.MORE.map(([e, b, r, c]) => <li key={e}><b>{e}</b><span>{b && <A to={C.code(r)!}>{b}</A>}{c && <A to={c}>Certificate</A>}</span></li>)}</ul>
          <h3>Coding contests</h3>
          <ul className="rows contests">{C.CODING.map(([t, r, d]) => <li key={t}><b>{t}</b><span>{r}</span><em>{d}</em></li>)}</ul>
        </Section>

        <Section id="projects" title="Projects" line="What goes in and what comes out.">
          <div className="boxes n3">{PROJECTS.map(([t, text, p, links]) => <Box key={t} b={{ t, text, links }} picture={<ProjectPicture name={p} />} />)}</div>
          <p className="all"><A to={C.L.github + '?tab=repositories'}>All my projects on GitHub</A></p>
        </Section>

        <Section id="work" title="Work"><Boxes of={C.WORK} n={2} /></Section>

        <Section id="teaching" title="Teaching" line="From one person on a call to 2,000 engineers.">
          <Boxes of={C.LEAD} />
          <h3>Classes on video</h3>
          <Boxes of={C.VIDEOS} />
          <h3>Courses, talks and volunteering</h3>
          <Boxes of={C.COURSES} />
          <h3>One to one, on Topmate</h3>
          <div className="wide"><Box b={C.SQUARE} /></div>
          <Numbers of={C.TOPMATE} />
          <p className="all"><A to={C.L.book}>Book a session</A></p>
        </Section>

        <Section id="research" title="Research" line="One paper in Scientific Reports, seven preprints, four in review.">
          <Boxes of={C.PAPERS} n={2} />
          <p className="all"><A to={C.L.research}>Everything on my research site</A></p>
        </Section>

        <Section id="writing" title="Writing"><Boxes of={C.POSTS} /></Section>

        <Section id="study" title="Studies and skills"><Boxes of={C.STUDY} n={2} /><ul className="rows skills">{C.SKILLS.map(([a, b]) => <li key={a}><span>{a}</span><em>{b}</em></li>)}</ul></Section>

        <Section id="words" title="What people say">
          <h3>Teammates</h3>
          <div className="quotes">{C.TEAM.map(q => <blockquote key={q.name}><p>{q.quote}</p><footer><b>{q.name}</b> {q.role}</footer></blockquote>)}</div>
          <h3>After a session with me</h3>
          <div className="quotes">{C.MENTEES.map(q => <blockquote key={q.name}><p>{q.quote}</p><footer><b>{q.name}</b> {q.date}</footer></blockquote>)}</div>
        </Section>

        <Section id="contact" title="Contact" line="A project, a job, a paper or a question: write to me.">
          <p className="mail"><A to={'mailto:' + C.L.mail}>{C.L.mail}</A></p>
          <p className="profiles">{C.PROFILES.map(([n, u]) => <A key={n} to={u}>{n}</A>)}</p>
        </Section>
      </main>
      <aside className="switch" aria-label="Which design?"><button aria-pressed={look === 'boxes'} onClick={() => setLook('boxes')}>1 Boxes</button><button aria-pressed={look === 'list'} onClick={() => setLook('list')}>2 List</button></aside>
    </>
  );
};
export default Page;
