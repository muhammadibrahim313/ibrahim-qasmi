import { THINGS } from '@/data/everything';
import Dotted from './Dotted';
import { Out, out } from './parts';
import { LINKS } from './texts';

const WORK: [string, string, string, string][] = [
  ['March 2025 to now', 'Data scientist', 'Blue Whale Studios, USA, remote', 'Models, data tools and full-stack apps for a startup.'],
  ['June to December 2025', 'AI engineer', 'reimagine.dev, remote, contract', 'Agents that help people browse and work on the web.'],
  ['October 2024 to March 2025', 'AI engineer', 'Grinda.ai, South Korea, remote', 'Conversational agents and pipelines that find customers.'],
  ['January 2023 to October 2024', 'Health data analyst', 'Eminent Enterprise Pakistan', 'Health data, predictions and automatic reports.'],
  ['2022 to 2026', 'BS Information Technology', 'Bahauddin Zakariya University', 'My final project looks for aneurysms in brain scans.'],
];

const YEARS = [2024, 2025, 2026], SHORT = ['Jan', '', '', 'Apr', '', '', 'Jul', '', '', 'Oct', '', ''], NAMES = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
const months: Record<string, number> = {}; for (const t of THINGS) if (t.d.length > 4) months[t.d.slice(0, 7)] = (months[t.d.slice(0, 7)] || 0) + 1;
const [full, most] = Object.entries(months).sort((a, b) => b[1] - a[1])[0];
/** Three days to remember: month, headline, a second line, link. */
const FLAGS: [string, string, string, string?][] = [
  ['2024-05', 'Three-time Kaggle Grandmaster', 'May 2024, 50 days after my first title, and the first from Pakistan', 'https://lnkd.in/p/drrpbY5U'],
  [full, `${most} things in one month`, `${NAMES[+full.slice(5) - 1]} ${full.slice(0, 4)}`],
  ['2026-06', 'Number one in the world', 'June 2026, in Kaggle Datasets', 'https://www.linkedin.com/posts/ibrahimqasmi313_rank-1-globally-on-kaggle-i-am-a-youngest-activity-7468230944433340419-kPrz'],
];

const Months = () => (
  <section className="months" id="work">
    <h2><Dotted>Three years, month by month</Dotted></h2>
    <div className="chart" data-stage="months" role="group" aria-label={`${THINGS.length} dots, sorted by month from January 2024 to December 2026`}>
      {YEARS.map((y, n) => (
        <div className="year" key={y} aria-hidden="true">{SHORT.map((m, i) => <i key={i} data-month={n * 12 + i}>{m}</i>)}<b data-year={y}>{y}</b></div>
      ))}
      {FLAGS.map(([m, head, line, href]) => <p key={m} className="flag" style={{ ['--y' as string]: +m.slice(0, 4) - YEARS[0], ['--n' as string]: +m.slice(5) - 1 }}>{href ? <a href={href} {...out}>{head}</a> : <strong>{head}</strong>}<span>{line}</span></p>)}
    </div>
    <p className="aside">Dots next to a year: I know the year, but not the month.</p>
    <ol className="jobs">{WORK.map(([when, what, where, text]) => <li key={when}><span>{when}</span><b>{what}</b><i>{where}</i><p>{text}</p></li>)}</ol>
    <div className="tools"><p><b>I work with</b> Python, PyTorch, TensorFlow, scikit-learn, Hugging Face, LangChain, OpenCV, SQL, FastAPI, Django, React, Next.js, TypeScript, Streamlit, Docker, AWS and GCP.</p><Out href={LINKS.cv}>My CV</Out></div>
  </section>
);
export default Months;
