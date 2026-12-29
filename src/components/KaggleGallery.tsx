import { ArrowUpRight, Medal } from 'lucide-react';
import { Card } from '@/components/ui/card';
import CardLink from './CardLink';
import amazon from '@/assets/kaggle/unsplash/08-amazon.jpg';
import wids from '@/assets/kaggle/unsplash/02-wids.jpg';
import eyes from '@/assets/notebooks/eyes.webp';
import extremism from '@/assets/kaggle/unsplash/06-extremism.jpg';
import birds from '@/assets/kaggle/unsplash/09-birdclef.jpg';
import santa from '@/assets/kaggle/unsplash/13-santa.jpg';

const SITE = 'https://kaggle.ibrahimqasmi.com/';
// Six fields, one gold medal notebook from each: field, name, one line, upvotes, picture, page on my Kaggle site
const NOTEBOOKS: [string, string, string, string, string, string][] = [
  ['Data analysis', 'Amazon Sales', 'Prices, discounts and ratings of products on Amazon.', '7,800', amazon, 'amazon-sales-dataset-eda'],
  ['Machine learning', 'WiDS 2026 Wildfires', 'When a fire starts, will it reach people, and how soon?', '130', wids, 'wids-2026-complete-eda-cat-lgbm-xgb-ensemble'],
  ['Deep learning', 'Eye Disease', 'MobileNetV2 looks at photos of the retina.', '470', eyes, 'eye-disease-mobilenetv2-model'],
  ['NLP', 'Extremism in Social Media', 'Finds extremist posts in short texts.', '77', extremism, 'social-media-extremism-detection-top-5-sol'],
  ['Audio', 'BirdCLEF 2026', 'Tells animals apart by the sounds they make.', '122', birds, 'birdclef-26-acoustic-species-identification-eda'],
  ['Optimisation', 'Santa 2025', 'Packs Christmas trees into the smallest box.', '94', santa, 'santa-2025-optimal-polygon-packing-solution'],
];

const KaggleGallery = () => (
  <section id="kaggle-site" className="section-padding">
    <div className="container-custom max-w-7xl mx-auto">
      <div className="text-center mb-10">
        <h2 className="text-3xl md:text-4xl text-foreground mb-3">Kaggle <span className="text-primary">Notebooks</span></h2>
        <p className="text-muted-foreground text-lg">Six fields, one gold medal notebook from each.</p>
      </div>
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
        {NOTEBOOKS.map(([field, name, line, votes, image, page]) => (
          <Card key={page} className="group relative border-0 bg-card/50 hover:bg-card/70 transition-all duration-300 hover:scale-105 hover:shadow-xl">
            <div className="aspect-video overflow-hidden rounded-t-lg"><img src={image} alt="" loading="lazy" className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" /></div>
            <div className="p-6">
              <p className="text-sm font-semibold text-primary mb-1">{field}</p>
              <h3 className="text-lg text-foreground"><CardLink href={`${SITE}code/${page}`}>{name}</CardLink></h3>
              <p className="text-sm text-muted-foreground mt-2">{line}</p>
              <p className="flex items-center gap-2 text-sm text-muted-foreground mt-2"><Medal className="h-4 w-4 text-[#FFD700]" /> {votes} upvotes</p>
            </div>
          </Card>
        ))}
      </div>
      <div className="text-center mt-8">
        <a href={SITE} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 min-h-[48px] px-6 rounded-lg bg-primary text-primary-foreground font-semibold hover:bg-primary/90 transition-colors">See more on my Kaggle site <ArrowUpRight className="h-5 w-5" /></a>
      </div>
    </div>
  </section>
);

export default KaggleGallery;
