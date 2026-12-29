import { Play, Github, Video } from 'lucide-react';
import { Card } from '@/components/ui/card';

const classes: {
  title: string;
  course: string;
  who: string;
  steps: string[];
  text: string;
  videos: { label: string; length: string; href: string }[];
  code: string;
  codeLabel?: string;
  slides?: string;
}[] = [
  {
    title: 'Building with advanced AI models',
    course: 'Pakistan Engineering Council, 31 August 2025',
    who: 'Taught with Hassan Mehmood. I led part 2.',
    steps: ['Your voice', 'Speech to text', 'A model answers', 'Text to speech'],
    text: 'We built an app you can talk to, live in Colab, and put it online on Hugging Face Spaces.',
    videos: [
      { label: 'Part 1', length: '1:14', href: 'https://www.youtube.com/watch?v=BGYUFq5274g' },
      { label: 'Part 2, my part', length: '0:41', href: 'https://www.youtube.com/watch?v=4gPhVVLUyEM' },
    ],
    code: 'https://github.com/HassanMehmood413/Develop-GenAI-Applications-Using-Advanced-Models',
  },
  {
    title: 'From raw text to a fine-tuned model',
    course: 'Pakistan Engineering Council, 1 September 2025',
    who: 'With Hassan Mehmood. I led the class.',
    steps: ['Film reviews from IMDb', 'Clean the text', 'Fine-tune DistilBERT', 'Good or bad review?'],
    text: 'Getting the data, cleaning it and fine-tuning a language model on it, from zero, in two hours. People ended with 87%+ accuracy and their own model online.',
    videos: [{ label: 'Watch the class', length: '1:59', href: 'https://www.youtube.com/watch?v=k9wvxjB7Y-I' }],
    code: 'https://github.com/muhammadibrahim313/genai-cohort-labs',
  },
  {
    title: 'AI agents that read your email',
    course: 'Higher Education Commission, 17 November 2025',
    who: 'Taught with Hassan Mehmood. I led the practical.',
    steps: ['Get your emails', 'An agent reads them', 'It writes a summary', 'A clean report'],
    text: 'What an agent is, then building one in n8n without code: it goes through a Gmail inbox and writes the report for you.',
    videos: [{ label: 'Watch the class', length: '2:05', href: 'https://www.youtube.com/watch?v=kHUx3yBPe6I' }],
    code: 'https://github.com/muhammadibrahim313/Genai-Class-n8n',
    codeLabel: 'Workflow',
    slides: 'https://github.com/HassanMehmood413/GenAI-Session-AgenticAI',
  },
];

const RecordedClasses = () => (
  <div className="mb-12 sm:mb-16">
    <h3 className="text-2xl font-bold mb-3 flex items-center gap-3">
      <Video className="h-6 w-6 text-primary flex-shrink-0" />
      Watch Me Teach
    </h3>
    <p className="text-muted-foreground mb-8 max-w-3xl">
      Classes I gave in Pakistan's national Generative AI courses. Open one and build along.
    </p>
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 sm:gap-6">
      {classes.map((c) => (
        <Card key={c.title} className="p-6 neon-border flex flex-col">
          <h4 className="text-xl font-semibold">{c.title}</h4>
          <p className="text-sm text-muted-foreground mt-1">{c.course}</p>
          <p className="text-primary font-medium mt-2">{c.who}</p>
          <ol className="grid grid-cols-2 gap-2 mt-5" aria-label="What we built, step by step">
            {c.steps.map((step, i) => (
              <li key={step} className="rounded-md bg-primary/10 px-3 py-2 text-sm leading-snug">
                <span className="block text-xs text-primary font-semibold">{i + 1}</span>
                {step}
              </li>
            ))}
          </ol>
          <p className="text-muted-foreground mt-5 mb-6">{c.text}</p>
          <div className="mt-auto flex flex-wrap items-center gap-3">
            {c.videos.map((v) => (
              <a
                key={v.href}
                href={v.href}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground hover:bg-primary/90 transition-colors"
              >
                <Play className="h-4 w-4" />
                {v.label}
                <span className="opacity-80">{v.length}</span>
              </a>
            ))}
            <a
              href={c.code}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-sm font-medium text-primary hover:underline"
            >
              <Github className="h-4 w-4" />
              {c.codeLabel ?? 'Notebooks'}
            </a>
            {c.slides && (
              <a href={c.slides} target="_blank" rel="noopener noreferrer" className="text-sm font-medium text-primary hover:underline">
                Slides
              </a>
            )}
          </div>
        </Card>
      ))}
    </div>
    <p className="mt-6 text-muted-foreground">
      All my classes, with the code and the steps, are in one place:{' '}
      <a href="https://github.com/muhammadibrahim313/teaching-sessions" target="_blank" rel="noopener noreferrer" className="text-primary font-medium hover:underline">
        teaching-sessions on GitHub
      </a>
      .
    </p>
  </div>
);

export default RecordedClasses;
