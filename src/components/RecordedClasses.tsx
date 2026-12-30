import { Play } from 'lucide-react';
import CardLink from '@/components/CardLink';
import voice from '@/assets/classes/voice.webp';
import fineTuning from '@/assets/classes/fine-tuning.webp';
import agents from '@/assets/classes/agents.webp';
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

const link = 'relative z-10 inline-flex items-center min-h-[44px] text-sm font-semibold text-primary hover:underline underline-offset-4';

const RecordedClasses = () => (
  <div className="mb-12 sm:mb-16">
    <h3 className="sub mb-3">Watch My Lectures</h3>
    <p className="text-muted-foreground mb-8 max-w-3xl">Classes from Pakistan's national Generative AI courses, taught with Hassan Mehmood.</p>
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
      {classes.map((c) => (
        <Card key={c.title} className="group relative flex flex-col border-0 bg-card/50 hover:bg-card/70 transition-all duration-300 hover:scale-105 hover:shadow-xl">
          <div className="relative aspect-video overflow-hidden rounded-t-lg">
            <img src={c.image} alt="" loading="lazy" className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
            <span className="absolute right-3 bottom-3 h-12 w-12 rounded-full bg-primary text-primary-foreground flex items-center justify-center opacity-90 group-hover:scale-110 transition-transform duration-300"><Play className="h-5 w-5 ml-0.5 fill-current" /></span>
          </div>
          <div className="flex flex-1 flex-col p-6 pb-4">
            <h4 className="text-lg text-foreground"><CardLink href={c.videos[c.videos.length - 1].href} label={`${c.title}, watch the class`}>{c.title}</CardLink></h4>
            <p className="text-sm text-primary mt-1">{c.course}</p>
            <p className="text-sm text-muted-foreground mt-2">{c.text}</p>
            <div className="mt-auto pt-2 flex flex-wrap gap-x-5">
              {c.videos.map((v) => <a key={v.href} href={v.href} target="_blank" rel="noopener noreferrer" className={link}>{v.label}, {v.length}</a>)}
              <a href={c.code} target="_blank" rel="noopener noreferrer" className={link}>{c.codeLabel ?? 'Notebooks'}</a>
              {c.second && <a href={c.second[1]} target="_blank" rel="noopener noreferrer" className={link}>{c.second[0]}</a>}
              {c.slides && <a href={c.slides} target="_blank" rel="noopener noreferrer" className={link}>Slides</a>}
            </div>
          </div>
        </Card>
      ))}
    </div>
    <p className="mt-6 text-muted-foreground">
      All my classes, with the code and the steps, are in one place:{' '}
      <a href="https://github.com/muhammadibrahim313/teaching-sessions" target="_blank" rel="noopener noreferrer" className="text-primary font-medium hover:underline">teaching-sessions on GitHub</a>.
    </p>
  </div>
);

export default RecordedClasses;
