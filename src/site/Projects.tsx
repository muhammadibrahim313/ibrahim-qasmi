import { THINGS } from '@/data/everything';
import ProjectPicture, { PictureName } from '@/components/ProjectPicture';
import Dotted from './Dotted';
import { Bullet, id, kind, Out, out } from './parts';
import { LINKS } from './texts';

type Best = { name: string; key?: string; line: string; pic: PictureName; repo: string; demo?: string; word?: string };
const BEST: Best[] = [
  { name: 'Legal Buddy', line: 'Reads a contract, scores the risk and answers your questions about it.', pic: 'legal-buddy', repo: 'legalbuddy-black-ponds-hack', demo: 'https://legal-buddy-v3-frontend-deployed.vercel.app/' },
  { name: 'dsbro', line: 'My Python package: the usual start of a data notebook in one import.', pic: 'dsbro', repo: 'dsbro', demo: 'https://pypi.org/project/dsbro/', word: 'PyPI' },
  { name: 'Nano Banana Studio', line: 'One product photo becomes a post, a story and a banner.', pic: 'nano-banana', repo: 'Nano-Banana-Product-Marketing', demo: 'https://nano-banana-appuct-marketing.streamlit.app/' },
  { name: 'EduNexus', line: 'A study plan, summaries and answers for students in one app.', pic: 'edunexus', repo: 'EDUNEXUS-2.0', demo: 'https://edunexus-2.streamlit.app/' },
  { name: 'Kaggle Kernel Clone', key: 'Kaggle kernel clone', line: 'Kaggle notebooks on your own servers, one pod for each notebook.', pic: 'kernel-clone', repo: 'k8s-kaggle-kernel-clone' },
  { name: 'Kaggle MCP', key: 'Kaggle Competitions MCP', line: 'Enter a Kaggle competition from a chat, without opening Kaggle.', pic: 'kaggle-mcp', repo: 'Kaggle-Competitions-mcp', demo: 'https://medium.com/@ibrahim313/how-to-submit-to-kaggle-competitions-using-mcp-vs-code-9003bbb5af63', word: 'Guide' },
];

const Projects = () => {
  const others = THINGS.map((t, i) => ({ t, i })).filter(({ t }) => t.k === 'build' && !BEST.some(b => (b.key || b.name) === t.t)).reverse();
  return (
    <section className="projects" id="projects" data-stage="list" style={kind('build')}>
      <h2><Dotted>Things I’ve built</Dotted></h2>
      <div className="three">
        {BEST.map(b => (
          <article key={b.name}>
            <ProjectPicture name={b.pic} />
            <h3><Bullet i={id(b.key || b.name)} />{b.name}</h3>
            <p>{b.line}</p>
            <p className="links">{b.demo && <Out href={b.demo}>{b.word || 'Demo'}</Out>}<Out href={LINKS.github + '/' + b.repo}>Code</Out></p>
          </article>
        ))}
      </div>
      <h3 className="more">And {others.length} more</h3>
      <ul className="names">{others.map(({ t, i }) => <li key={t.t}><a href={t.u} title={t.r} {...out}><Bullet i={i} />{t.t}</a></li>)}</ul>
    </section>
  );
};
export default Projects;
