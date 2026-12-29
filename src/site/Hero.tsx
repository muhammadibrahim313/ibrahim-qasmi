import { THINGS } from '@/data/everything';
import me from '@/assets/me.webp';
import Dotted from './Dotted';
import { out } from './parts';
import { LINKS } from './texts';

const Hero = () => (
  <section className="hero" id="top" data-stage="rings">
    <div className="say">
      <h1 data-keep><Dotted>Muhammad Ibrahim Qasmi</Dotted></h1>
      <p className="lead" data-keep>I’m a data scientist from Sahiwal, Pakistan. I became a three-time Kaggle Grandmaster at 19, I’ve won prizes at seven hackathons, and I teach what I learn.</p>
      <p className="cta" data-keep><a className="btn" href={LINKS.book} {...out}>Book a session</a><a className="btn line" href="#projects">My projects</a></p>
      <p className="key" data-keep>Every dot is one thing I’ve done, {THINGS.length} so far. The further out, the newer. <span className="fine">Point at one.</span><span className="coarse">Tap one.</span></p>
    </div>
    <img className="me" src={me} {...{ fetchpriority: 'high' }} width="1000" height="1000" alt="Portrait of Muhammad Ibrahim Qasmi" />
  </section>
);
export default Hero;
