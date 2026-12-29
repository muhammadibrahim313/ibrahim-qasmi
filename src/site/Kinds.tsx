import { count, Kind, THINGS } from '@/data/everything';
import Dotted from './Dotted';
import { kind, out } from './parts';
import { LINKS } from './texts';

const KINDS: [Kind, string, string, string][] = [
  ['compete', 'contests', 'Kaggle competitions, hackathons and coding contests.', '#contests'],
  ['share', 'notebooks and datasets', 'Free to use. In June 2026 I was number one in the world in Kaggle Datasets.', LINKS.kaggle],
  ['build', 'projects', 'Apps, agents and tools, from a contract reader to a Python package.', '#projects'],
  ['teach', 'classes, talks and juries', 'From one person on a call to 2,000 engineers.', '#teaching'],
  ['write', 'articles and write-ups', 'What worked, written down for the next person.', '#writing'],
  ['research', 'papers and awards', 'One in Scientific Reports, seven preprints, four in review.', '#research'],
];

const Kinds = () => (
  <section className="kinds" id="kinds">
    <h2><Dotted>What the dots are</Dotted></h2>
    <div className="six" data-stage="kinds">
      {KINDS.map(([k, name, text, href]) => (
        <a key={k} href={href} {...(href[0] === '#' ? {} : out)} style={kind(k)}>
          <span className="disc" data-kind={k} aria-hidden="true" />
          <b>{count(k)}</b> <strong>{name}</strong>
          <span>{text}</span>
        </a>
      ))}
    </div>
    <p className="aside">The bigger dots are wins, medals and other big days. You can also <a href="/everything">read all {THINGS.length} as a list</a>, with dates and links.</p>
  </section>
);
export default Kinds;
