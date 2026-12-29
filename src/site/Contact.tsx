import Dotted from './Dotted';
import { out } from './parts';
import { LINKS, PROFILES } from './texts';

const Contact = () => (
  <section className="contact" id="contact">
    <h2><Dotted>Say salaam</Dotted></h2>
    <div className="salaam" data-stage="salaam" role="img" aria-label="The dots write salaam, سلام" />
    <p className="lead">A project, a job, a paper, or a question about Kaggle: write to me. I read everything.</p>
    <p className="cta"><a className="btn" href={`mailto:${LINKS.mail}`}>{LINKS.mail}</a><a className="btn line" href={LINKS.book} {...out}>Book a session</a></p>
    <nav aria-label="Profiles">{PROFILES.map(([n, u]) => <a key={n} href={u} {...out}>{n}</a>)}</nav>
    <p className="end" suppressHydrationWarning>© {new Date().getFullYear()} Muhammad Ibrahim Qasmi</p>
  </section>
);
export default Contact;
