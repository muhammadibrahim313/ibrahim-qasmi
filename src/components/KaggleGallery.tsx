import { ArrowRight, ArrowUpRight } from 'lucide-react';
import CardLink from './CardLink';
import netflix from '@/assets/notebooks/netflix.webp';
import wine from '@/assets/notebooks/wine.webp';
import ncaa from '@/assets/notebooks/ncaa.webp';
import polyp from '@/assets/notebooks/polyp.webp';
import dinov2 from '@/assets/notebooks/dinov2.webp';
import imdb from '@/assets/notebooks/imdb.webp';
import films from '@/assets/notebooks/films.webp';
import rl from '@/assets/notebooks/rl.webp';
import protein from '@/assets/notebooks/protein.webp';

const SITE = 'https://kaggle.ibrahimqasmi.com/';
// Nine notebooks, each about something else: field, name, one line, photo from Unsplash, page on my Kaggle site
const NOTEBOOKS: [string, string, string, string, string][] = [
  ['Data analysis', 'Netflix Content', '8,807 titles: where they come from and how the catalogue grew.', netflix, 'netflix-content-intelligence-global-analytics'],
  ['Machine learning', 'Wine Quality', 'Which chemistry makes a wine good? From the data to the model.', wine, 'wine-chemistry-to-quality-ml-guide'],
  ['Sports', 'NCAA 2026 Basketball', 'Ratings and models that forecast the college tournaments.', ncaa, 'ncaa-2026-eda-elo-ratings-and-gradient-esemble'],
  ['Medical images', 'Polyp Segmentation', 'UNet and ResNet mark polyps in pictures from a colonoscopy.', polyp, 'polyp-segmentation-unet-resnet-custom'],
  ['Computer vision', 'DINOv2 Features', 'What a vision model sees before anyone tells it the labels.', dinov2, 'dinov2-visual-features-end-to-end-feature-extract'],
  ['Natural language processing', 'Fine-tuning DistilBERT', '50,000 film reviews, from the first step to your own model.', imdb, 'distilbert-fine-tuning-on-imdb-50k-nlp-tutorial'],
  ['Recommendation', 'Film Recommender', 'Four ways to suggest a film, joined into one.', films, 'enterprise-recommendation-engine'],
  ['Reinforcement learning', 'Deep RL Guide', 'Step by step from Q-learning on a frozen lake to PPO.', rl, 'deep-rl-complete-guide'],
  ['Biology', 'Retroviral Wall', 'Which enzymes work for editing genes? 75 features give a hint.', protein, 'phase-1-retroviral-wall-challenge'],
];

const KaggleGallery = () => (
  <section id="kaggle-site" className="section-padding">
    <div className="container-custom">
      <div className="text-center mb-10">
        <h2 className="text-3xl md:text-4xl text-foreground mb-3">Kaggle <span className="text-primary">Gallery</span></h2>
        <p className="text-muted-foreground text-lg">Some of my Kaggle work that you can check out.</p>
      </div>
      {/* The same card as the projects: a photo on top, the words below */}
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {NOTEBOOKS.map(([field, name, line, image, page]) => (
          <article key={page} className="group relative flex flex-col overflow-hidden rounded-lg border border-border bg-card/50 hover:border-primary hover:bg-card transition-colors duration-500">
            <div className="aspect-[2/1] overflow-hidden"><img src={image} alt="" loading="lazy" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" /></div>
            <div className="flex flex-1 flex-col p-4 pb-3">
              <p className="text-sm font-semibold text-primary">{field}</p>
              <h3 className="mt-0.5 text-lg text-foreground"><CardLink href={`${SITE}code/${page}`} label={`${name}, open the notebook`}>{name}</CardLink></h3>
              <p className="text-sm text-muted-foreground mt-1 mb-3">{line}</p>
              <div aria-hidden="true" className="mt-auto border-t border-border/70 pt-2"><p className="group/open inline-flex items-center gap-1.5 py-1.5 font-semibold text-primary"><span className="grow-line">Open notebook</span><ArrowUpRight className="h-[1.15rem] w-[1.15rem] transition-transform duration-500 ease-out group-hover/open:translate-x-1 group-hover/open:-translate-y-1" /></p></div>
            </div>
          </article>
        ))}
      </div>
      <div className="text-center mt-8">
        <a href={SITE} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 min-h-[48px] px-6 rounded-lg bg-primary text-primary-foreground font-semibold hover:bg-primary/90 transition-colors">See more on my Kaggle site <ArrowRight className="h-5 w-5" aria-hidden="true" /></a>
      </div>
    </div>
  </section>
);

export default KaggleGallery;
