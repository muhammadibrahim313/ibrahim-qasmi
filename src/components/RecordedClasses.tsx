import { Play } from 'lucide-react';
import CardLink from '@/components/CardLink';
import voice from '@/assets/classes/voice.webp';
import fineTuning from '@/assets/classes/fine-tuning.webp';
import agents from '@/assets/classes/agents.webp';
import numpyPandas from '@/assets/classes/numpy-pandas.webp';
import gitGithub from '@/assets/classes/git-github.webp';
import lab1 from '@/assets/lab/1.webp';
import lab2 from '@/assets/lab/2.webp';
import lab3 from '@/assets/lab/3.webp';
import lab4 from '@/assets/lab/4.webp';
import lab5 from '@/assets/lab/5.webp';
import lab6 from '@/assets/lab/6.webp';
import lab7 from '@/assets/lab/7.webp';
import { Card } from '@/components/ui/card';

const classes: {
  title: string;
  course: string;
  image: string;
  text: string;
  videos: { label: string; length: string; href: string }[];
  code: string;
  codeLabel?: string;
  /** One more link: its text and its address */
  second?: [string, string];
  slides?: string;
}[] = [
  {
    title: 'Building with advanced AI models',
    course: 'Pakistan Engineering Council, 31 August 2025',
    image: voice,
    text: 'We built an app you can talk to, live in Colab, and put it online on Hugging Face Spaces.',
    videos: [
      { label: 'Part 1', length: '1 h 14 min', href: 'https://www.youtube.com/watch?v=BGYUFq5274g' },
      { label: 'Part 2', length: '41 min', href: 'https://www.youtube.com/watch?v=4gPhVVLUyEM' },
    ],
    code: 'https://github.com/HassanMehmood413/Develop-GenAI-Applications-Using-Advanced-Models',
  },
  {
    title: 'From raw text to a fine-tuned model',
    course: 'Pakistan Engineering Council, 1 September 2025',
    image: fineTuning,
    text: 'From film reviews to your own language model in two hours. People ended with 87%+ accuracy and their model online.',
    videos: [{ label: 'Watch', length: '1 h 59 min', href: 'https://www.youtube.com/watch?v=k9wvxjB7Y-I' }],
    code: 'https://kaggle.ibrahimqasmi.com/code/distilbert-fine-tuning-on-imdb-50k-nlp-tutorial',
    codeLabel: 'Fine-tuning notebook',
    second: ['Cleaning notebook', 'https://kaggle.ibrahimqasmi.com/code/imdb-50k-reviews-cleaning-tutorial-beginner-level'],
    slides: 'https://docs.google.com/presentation/d/1TEmqvzENlDClR8lWQ3naNp6eG4zYiJnK6x946FGuup4/edit?usp=sharing',
  },
  {
    title: 'AI agents that read your email',
    course: 'Higher Education Commission, 17 November 2025',
    image: agents,
    text: 'An agent built in n8n without code. It goes through a Gmail inbox and writes the report for you.',
    videos: [{ label: 'Watch', length: '2 h 5 min', href: 'https://www.youtube.com/watch?v=kHUx3yBPe6I' }],
    code: 'https://github.com/muhammadibrahim313/Genai-Class-n8n',
    codeLabel: 'Workflow',
    slides: 'https://github.com/HassanMehmood413/GenAI-Session-AgenticAI',
  },
];

const link = 'relative z-10 inline-flex items-center min-h-[44px] text-sm font-semibold text-primary';

/** The last two evenings of the Python course of BioSkillz */
const CODESTART = [
  { name: 'NumPy and pandas', length: '1 h 43 min', href: 'https://www.youtube.com/watch?v=wmUevNzP288', image: numpyPandas },
  { name: 'Git and GitHub', length: '1 h 29 min', href: 'https://www.youtube.com/watch?v=d5ui4u4qlUk', image: gitGithub },
];

/** Seven evenings, in the order to watch them */
const LAB = [
  { name: 'Read a paper', length: '1 h 46', href: 'https://www.youtube.com/watch?v=IMJx7ECaIEk', image: lab1 },
  { name: 'Find a gap', length: '1 h 49', href: 'https://www.youtube.com/watch?v=fiJni4jwVuo', image: lab2 },
  { name: 'Is the gap real?', length: '1 h 53', href: 'https://www.youtube.com/watch?v=lGJdD1jZDdo', image: lab3 },
  { name: 'Plan the paper', length: '1 h 45', href: 'https://www.youtube.com/watch?v=ln9pncI2niw', image: lab4 },
  { name: 'Extra: LaTeX', length: '1 h 10', href: 'https://www.youtube.com/watch?v=2XXJIIBPfok', image: lab5 },
  { name: 'The first experiment', length: '1 h 10', href: 'https://www.youtube.com/watch?v=-VfKmHZJ5I0', image: lab6 },
  { name: 'Publish it', length: '1 h 21', href: 'https://www.youtube.com/watch?v=vVOQ_LU0WZc', image: lab7 },
];

const PLAYLIST = 'https://www.youtube.com/playlist?list=PLJPlXj5tLhiE';

/** "Watch", or "Watch part 2" where a class has more than one video */
const watch = (label: string) => label === 'Watch' ? label : `Watch ${label.toLowerCase()}`;

const RecordedClasses = () => (
  <div className="mb-12 sm:mb-16">
    <h3 className="sub mb-3">Watch My Lectures</h3>
    <p className="text-muted-foreground mb-8 max-w-3xl">Classes from Pakistan's national Generative AI courses, taught with Hassan Mehmood, two evenings of a Python course, and my own research series.</p>
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
      {classes.map((c) => (
        <Card key={c.title} className="group relative flex flex-col overflow-hidden border-border bg-card/50 hover:border-primary hover:bg-card transition-colors duration-500">
          <div className="relative aspect-video overflow-hidden rounded-t-lg">
            <img src={c.image} alt="" loading="lazy" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
            {/* Where a click goes. It comes only under a mouse: on a phone the links below say it */}
            <span aria-hidden="true" className="absolute inset-0 hidden items-center justify-center bg-black/55 opacity-0 transition-opacity duration-500 group-hover:opacity-100 [@media(hover:hover)]:flex">
              <span className="inline-flex translate-y-2 items-center gap-2.5 rounded-full bg-white px-5 py-2.5 text-sm font-semibold text-neutral-900 shadow-lg transition-transform duration-500 ease-out group-hover:translate-y-0"><Play className="h-4 w-4 fill-current text-[#e11d1d]" /> {watch(c.videos[c.videos.length - 1].label)} on YouTube</span>
            </span>
          </div>
          <div className="flex flex-1 flex-col p-6 pb-4">
            <h4 className="text-lg text-foreground"><CardLink href={c.videos[c.videos.length - 1].href} label={`${c.title}, ${watch(c.videos[c.videos.length - 1].label).toLowerCase()} on YouTube`}>{c.title}</CardLink></h4>
            <p className="text-sm text-primary mt-1">{c.course}</p>
            <p className="text-sm text-muted-foreground mt-2">{c.text}</p>
            <div className="mt-auto pt-2 flex flex-wrap gap-x-5">
              {c.videos.map((v) => <a key={v.href} href={v.href} target="_blank" rel="noopener noreferrer" className={link}><Play className="mr-1.5 h-3.5 w-3.5 fill-current" aria-hidden="true" /><span className="grow-line">{v.label}, {v.length}</span></a>)}
              <a href={c.code} target="_blank" rel="noopener noreferrer" className={link}><span className="grow-line">{c.codeLabel ?? 'Notebooks'}</span></a>
              {c.second && <a href={c.second[1]} target="_blank" rel="noopener noreferrer" className={link}><span className="grow-line">{c.second[0]}</span></a>}
              {c.slides && <a href={c.slides} target="_blank" rel="noopener noreferrer" className={link}><span className="grow-line">Slides</span></a>}
            </div>
          </div>
        </Card>
      ))}
    </div>
    {/* Two videos in one wide box, each picture opens its own */}
    <Card className="group relative mt-4 sm:mt-6 grid lg:grid-cols-[1fr_1.35fr] items-center overflow-hidden border-border bg-card/50 hover:border-primary hover:bg-card transition-colors duration-500">
      <div className="grid sm:grid-cols-2 gap-3 p-3 lg:order-last lg:pl-0">
        {CODESTART.map(v => (
          <a key={v.href} href={v.href} target="_blank" rel="noopener noreferrer" aria-label={`Watch ${v.name} on YouTube`} className="group/video relative z-10 block aspect-video overflow-hidden rounded-md">
            <img src={v.image} alt="" loading="lazy" className="h-full w-full object-cover transition-transform duration-700 group-hover/video:scale-105" />
            <span aria-hidden="true" className="absolute inset-0 hidden items-center justify-center bg-black/55 opacity-0 transition-opacity duration-500 group-hover/video:opacity-100 [@media(hover:hover)]:flex"><span className="inline-flex items-center gap-2.5 rounded-full bg-white px-5 py-2.5 text-sm font-semibold text-neutral-900 shadow-lg"><Play className="h-4 w-4 fill-current text-[#e11d1d]" /> Watch on YouTube</span></span>
          </a>
        ))}
      </div>
      <div className="p-6 lg:px-8">
        <h4 className="text-xl text-foreground"><CardLink href={CODESTART[0].href} label="Python for beginners, watch NumPy and pandas on YouTube">Python for beginners: data and GitHub</CardLink></h4>
        <p className="text-sm text-primary mt-1">BioSkillz CodeStart, December 2026</p>
        <p className="text-sm text-muted-foreground mt-2">I taught the last two of eight sessions: explore and clean real data, then put your own project on GitHub.</p>
        <div className="pt-2 flex flex-wrap gap-x-5">
          {CODESTART.map(v => <a key={v.href} href={v.href} target="_blank" rel="noopener noreferrer" className={link}><Play className="mr-1.5 h-3.5 w-3.5 fill-current" aria-hidden="true" /><span className="grow-line">{v.name}, {v.length}</span></a>)}
          <a href="https://www.youtube.com/playlist?list=PLOMPeCDSq-kc" target="_blank" rel="noopener noreferrer" className={link}><span className="grow-line">Whole course</span></a>
          <a href="https://github.com/YasirQurashi/bioskillz_codestart_batch_01/tree/main/week_04" target="_blank" rel="noopener noreferrer" className={link}><span className="grow-line">Notebooks</span></a>
        </div>
      </div>
    </Card>
    {/* My own series: every evening has its cover, and the last field opens all of them */}
    <Card className="mt-4 sm:mt-6 border-border bg-card/50 p-5 sm:p-7">
      <div className="flex flex-wrap items-end justify-between gap-x-10 gap-y-2">
        <div>
          <h4 className="text-2xl text-foreground">Research from Zero, in Urdu</h4>
          <p className="text-sm text-primary mt-1">BTAJI Crew Research Lab, June and July 2026, with Zulqarnain Ali</p>
          <p className="text-sm text-muted-foreground mt-2 max-w-2xl">Six Saturdays, free for everyone: from your first paper to your own. With one extra session on LaTeX, by Naima Yaqub.</p>
        </div>
        <a href="https://github.com/muhammadibrahim313/btaji-crew-research-lab" target="_blank" rel="noopener noreferrer" className={link}><span className="grow-line">Slides and notebooks</span></a>
      </div>
      <ol className="mt-5 grid grid-cols-2 gap-x-3 gap-y-4 md:grid-cols-4 sm:gap-x-4">
        {LAB.map(v => (
          <li key={v.href}><a href={v.href} target="_blank" rel="noopener noreferrer" aria-label={`Watch ${v.name}, ${v.length} minutes, on YouTube`} className="group/video block">
            <span className="relative block aspect-video overflow-hidden rounded-md">
              <img src={v.image} alt="" loading="lazy" className="h-full w-full object-cover object-left transition-transform duration-700 group-hover/video:scale-105" />
              <span aria-hidden="true" className="absolute inset-0 hidden items-center justify-center bg-black/45 opacity-0 transition-opacity duration-500 group-hover/video:opacity-100 [@media(hover:hover)]:flex"><span className="flex h-12 w-12 items-center justify-center rounded-full bg-white shadow-lg"><Play className="h-5 w-5 translate-x-px fill-current text-[#e11d1d]" /></span></span>
            </span>
            <span className="mt-2 flex items-baseline justify-between gap-2 text-sm"><span className="font-semibold text-foreground transition-colors group-hover/video:text-primary">{v.name}</span><span className="shrink-0 text-muted-foreground">{v.length}</span></span>
          </a></li>
        ))}
        <li><a href={PLAYLIST} target="_blank" rel="noopener noreferrer" className="group/video flex aspect-video flex-col items-center justify-center gap-2 rounded-md border border-primary/50 text-center font-semibold text-primary transition-colors duration-500 hover:bg-primary hover:text-primary-foreground"><Play className="h-6 w-6 fill-current" aria-hidden="true" />Watch all seven</a></li>
      </ol>
    </Card>
    <p className="mt-6 text-muted-foreground">
      All my classes, with the code and the steps, are in one place:{' '}
      <a href="https://github.com/muhammadibrahim313/teaching-sessions" target="_blank" rel="noopener noreferrer" className="text-primary font-medium grow-line">teaching-sessions on GitHub</a>.
    </p>
  </div>
);

export default RecordedClasses;
