import Go from '@/components/Go';
import { ArrowRight, BrainCircuit, Eye, Footprints, HeartPulse, Merge, ScanSearch, SlidersHorizontal, type LucideIcon } from 'lucide-react';
import CardLink from '@/components/CardLink';
import SkinSigns from '@/components/SkinSigns';
import phone from '@/assets/kaggle/unsplash/06-extremism.jpg';

// Each preprint is one question, the same words as on my research site
const PREPRINTS: { icon: LucideIcon; question: string; title: string; at: string; date: string; link: string }[] = [
  { icon: BrainCircuit, question: "What does a model forget when you teach it something new?", title: "LoRA Rank as a Plasticity-Stability Lever", at: "SSRN", date: "Aug 2026", link: "https://doi.org/10.2139/ssrn.7343678" },
  { icon: Merge, question: "When you merge two skills, does either one really carry over?", title: "Genuine Transfer or Regularization? A Study of LoRA Merging", at: "SSRN", date: "Aug 2026", link: "https://doi.org/10.2139/ssrn.7355022" },
  { icon: HeartPulse, question: "Can software read a heartbeat off a ruined photo?", title: "How Robust Are ECG Image Digitizers to Image Damage?", at: "engrXiv", date: "Aug 2026", link: "https://doi.org/10.31224/8013" },
  { icon: Footprints, question: "Can a video score how a child walks?", title: "Pose Encoding and Temporal Gait Modeling, CVPR 2026 challenge, 2nd in gait scoring", at: "engrXiv", date: "Aug 2026", link: "https://doi.org/10.31224/7975" },
  { icon: SlidersHorizontal, question: "Can you guess good settings for data you’ve never seen?", title: "Cross-dataset Prediction of Hyperparameter Performance", at: "SSRN", date: "Aug 2026", link: "https://doi.org/10.2139/ssrn.7358802" },
  { icon: Eye, question: "What is a model looking at when it reads a retina?", title: "Explainable AI Framework for Diabetic Retinopathy Detection", at: "Preprints.org", date: "May 2026", link: "https://doi.org/10.20944/preprints202605.1128.v2" },
  { icon: ScanSearch, question: "Which part of this research image was copied?", title: "Copy-Move Forgery Localisation in Biomedical Research Images", at: "Preprints.org", date: "May 2026", link: "https://doi.org/10.20944/preprints202605.0174.v1" },
];

const Publications = () => (
  <section id="publications" className="section-padding bg-card/30">
    <div className="container-custom">
      <div>
        <div className="text-center mb-10">
          <h2 className="text-3xl md:text-4xl text-foreground mb-4">Research Papers</h2>
          <p className="text-muted-foreground text-lg">Every paper starts with one question.</p>
        </div>

        {/* The published ones, each with a picture */}
        <article className="group relative grid md:grid-cols-[1fr_1.1fr] overflow-hidden rounded-xl border border-border bg-card/50 hover:border-primary transition-colors duration-500">
          <div className="aspect-[16/10] md:aspect-auto md:min-h-[21rem] overflow-hidden"><div className="w-full h-full group-hover:scale-105 transition-transform duration-700"><SkinSigns /></div></div>
          <div className="p-6 sm:p-9 flex flex-col justify-center">
            <p className="text-primary font-semibold">Published in the journal Information, January 2027</p>
            <h3 className="text-3xl lg:text-[2.6rem] text-foreground mt-3 leading-tight"><CardLink href="https://www.mdpi.com/2078-2489/18/1/32">Can a model explain a skin lesion the way a doctor would?</CardLink></h3>
            <p className="text-muted-foreground mt-4">It looks at a small photo and writes a short report with the five signs doctors use. This is research, not a tool for patients.</p>
            <p className="text-sm text-muted-foreground mt-4">First author, with Tayyab Sajjad, Abdullah Wahbeh and Omar El-Gayar</p>
          </div>
        </article>

        <article className="mt-6 group relative grid md:grid-cols-[1.1fr_1fr] overflow-hidden rounded-xl border border-border bg-card/50 hover:border-primary transition-colors duration-500">
          <div className="p-6 sm:p-9 flex flex-col justify-center max-md:order-last">
            <p className="text-primary font-semibold">Published in Scientific Reports, November 2026</p>
            <h3 className="text-3xl lg:text-[2.6rem] text-foreground mt-3 leading-tight"><CardLink href="https://doi.org/10.1038/s41598-026-80011-4">Can a model tell you when to trust it on extremist posts?</CardLink></h3>
            <p className="text-muted-foreground mt-4">Ten models vote together. It began as our first place among 164 teams on Kaggle.</p>
            <p className="text-sm text-muted-foreground mt-4">With Zulqarnain Ali and five others</p>
          </div>
          <div className="aspect-[16/9] md:aspect-auto md:min-h-[21rem] overflow-hidden"><img src={phone} alt="" loading="lazy" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" /></div>
        </article>

        <h3 className="sub mt-12 mb-5">Preprints</h3>
        <ul className="space-y-3">
          {PREPRINTS.map(({ icon: Icon, question, title, at, date, link }) => (
            <li key={link} className="group relative flex items-center gap-4 sm:gap-5 rounded-lg border border-border bg-card/50 px-4 sm:px-5 py-4 hover:border-primary hover:bg-card transition-colors duration-300">
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary"><Icon className="h-5 w-5" aria-hidden="true" /></span>
              <span className="flex-1 min-w-0">
                <h4 className="text-lg sm:text-xl text-foreground leading-snug"><CardLink href={link}>{question}</CardLink></h4>
                <span className="block text-sm text-muted-foreground mt-0.5">{title}</span>
                <span className="sm:hidden block text-sm text-primary mt-1">{at}, {date}</span>
              </span>
              <span className="hidden sm:block text-sm text-right shrink-0"><span className="block text-primary font-semibold">{at}</span><span className="text-muted-foreground">{date}</span></span>
              <Go className="max-sm:hidden" />
            </li>
          ))}
        </ul>

        <div className="flex flex-wrap items-center justify-between gap-4 mt-6">
          <p className="text-muted-foreground">Three more papers are in review.</p>
          <a href="https://research.ibrahimqasmi.com/" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 min-h-[48px] px-6 rounded-lg bg-primary text-primary-foreground font-semibold hover:bg-primary/90">See all my research <ArrowRight className="h-5 w-5" /></a>
        </div>
      </div>
    </div>
  </section>
);

export default Publications;
