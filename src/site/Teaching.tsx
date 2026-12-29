import { THINGS } from '@/data/everything';
import { ROOMS } from '@/dots/layouts';
import square from '@/assets/times-square.webp';
import Dotted from './Dotted';
import { kind, Line, Lines, Out, out } from './parts';
import { LINKS } from './texts';

const which = (test: RegExp) => THINGS.flatMap((t, i) => (t.k === 'teach' && test.test(t.t + ' ' + t.r) ? [i] : [])), PROOF = 'https://research.ibrahimqasmi.com/assets/proof-';
const PLACES: Line[] = [
  { big: '2,000+', name: 'Pakistan Engineering Council', text: 'engineers. I taught, mentored and judged', href: PROOF + 'pec.jpg', dots: which(/Pakistan Engineering Council/) },
  { big: '900+', name: 'Higher Education Commission', text: 'projects. Instructor, mentor and judge', href: 'https://quiz.ideagist.com/ideagist-certificate/?cert_hash=215c0ff5a37accd3', dots: which(/HEC|Higher Education/) },
  { big: '500+', name: 'iCodeGuru', text: 'students in six courses and workshops', href: LINKS.github + '/teaching-sessions', dots: which(/iCodeGuru/) },
  { big: '256', name: 'WebMind Innovation Hackathon', text: 'participants. I organised and judged it', href: 'https://webmind-innovation-hackathon.devpost.com/', dots: which(/WebMind/) },
  { big: '200+', name: 'Data Fest 2024', text: 'guests at my keynote about Kaggle', href: PROOF + 'data-seekho.jpg', dots: which(/Data Fest/) },
  { big: '7', name: 'BTAJI Crew, the community I started', text: 'lessons in Urdu, from reading a paper to publishing one', href: 'https://btaji-crew.ibrahimqasmi.com/', dots: which(/In Urdu/) },
  { big: '2', name: 'UET and ITU, Lahore', text: 'guest talks about AI agents', href: PROOF + 'uet.jpg', dots: which(/UET|ITU/) },
];
const CLASSES: [string, string, string[], [string, string][]][] = [
  ['An app you can talk to', 'Pakistan Engineering Council, with Hassan Mehmood', ['Your voice', 'Text', 'The model answers', 'A voice'], [['Part 1', 'https://www.youtube.com/watch?v=BGYUFq5274g'], ['Part 2, mine', 'https://www.youtube.com/watch?v=4gPhVVLUyEM']]],
  ['Your own fine-tuned model', 'Pakistan Engineering Council', ['Film reviews', 'Clean the text', 'Fine-tune', 'Good or bad?'], [['Watch, 1:59 hours', 'https://www.youtube.com/watch?v=k9wvxjB7Y-I']]],
  ['An agent that reads your email', 'Higher Education Commission, with Hassan Mehmood', ['Your inbox', 'An agent', 'A summary', 'One report'], [['Watch, 2:05 hours', 'https://www.youtube.com/watch?v=kHUx3yBPe6I']]],
];
const radius = (n: number) => 415 * Math.sqrt(n / 2000);

const Teaching = () => (
  <section className="teaching" id="teaching" style={kind('teach')}>
    <div className="two">
      <div className="head">
        <h2><Dotted>I teach what I learn</Dotted></h2>
        <p className="lead">Some days it’s one person on a call, some days it’s a course for 2,000 engineers. The bigger the circle, the more people. On the dotted one nobody counted: juries, talks and videos.</p>
      </div>
      <figure className="people" data-stage="people" aria-label="Circles of people: the biggest course had more than 2,000 engineers">
        <svg viewBox="-500 -500 1000 1000" aria-hidden="true">
          <circle r="485" className="far" />
          {ROOMS.map(([n]) => <circle key={n} r={radius(n)} />)}
          {ROOMS.map(([n, t]) => <text key={t} y={-radius(n) + 9} textAnchor="middle">{t}</text>)}
          <text y="-476" textAnchor="middle">Not counted</text><text y="9" textAnchor="middle" className="mid">You</text>
        </svg>
      </figure>
      <div className="body"><Lines lines={PLACES} /></div>
    </div>
    <h3>Three classes on video</h3>
    <ul className="three classes">
      {CLASSES.map(([t, who, steps, links]) => (
        <li key={t}><ol>{steps.map(s => <li key={s}>{s}</li>)}</ol><b>{t}</b><span>{who}</span><p className="links">{links.map(([w, u]) => <Out key={u} href={u}>{w}</Out>)}</p></li>
      ))}
    </ul>
    <figure className="square">
      <img src={square} width="1300" height="731" alt="Billboards in Times Square, New York. One of them shows my Topmate mentor profile" loading="lazy" />
      <figcaption>
        <h3><Dotted>Stuck? Bring it to me</Dotted></h3>
        <p>We talk one to one, and you leave with a plan. I’ve done 70+ of these sessions. In August 2025 Topmate put me on this billboard in Times Square, as one of its top 0.1% mentors.</p>
        <a className="btn" href={LINKS.book} {...out}>Book a session</a>
      </figcaption>
    </figure>
  </section>
);
export default Teaching;
