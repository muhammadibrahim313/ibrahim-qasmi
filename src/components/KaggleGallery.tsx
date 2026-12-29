import { ArrowUpRight, Medal } from 'lucide-react';
import { Card } from '@/components/ui/card';
import CardLink from './CardLink';
import amazon from '@/assets/notebooks/amazon.webp';
import telco from '@/assets/notebooks/telco.webp';
import fruits from '@/assets/notebooks/fruits.webp';
import potato from '@/assets/notebooks/potato.webp';
import superstore from '@/assets/notebooks/superstore.webp';
import eyes from '@/assets/notebooks/eyes.webp';

const SITE = 'https://kaggle.ibrahimqasmi.com/';
// My six notebooks with the most upvotes: name, upvotes, a chart from it, page on my Kaggle site
const NOTEBOOKS: [string, string, string, string][] = [
  ['Amazon Sales Analysis', '7,800', amazon, 'amazon-sales-dataset-eda'],
  ['Telco Customer Churn', '633', telco, 'telco-customer-churn-97-acc'],
  ['Fruits 360 with ResNet', '504', fruits, 'fruits-360-classified-by-resnet-acc-99-99'],
  ['Potato Disease Detection', '496', potato, 'advanced-potato-disease-detection-efficientnetb3'],
  ['SuperStore Sales and Profit', '480', superstore, 'superstore-sales-profit-discount-predict'],
  ['Eye Disease with MobileNetV2', '470', eyes, 'eye-disease-mobilenetv2-model'],
];

const KaggleGallery = () => (
  <section id="kaggle-site" className="section-padding">
    <div className="container-custom max-w-7xl mx-auto">
      <div className="text-center mb-10">
        <h2 className="text-3xl md:text-4xl text-foreground mb-3">Kaggle <span className="text-primary">Notebooks</span></h2>
        <p className="text-muted-foreground text-lg">Six gold medal notebooks, with a chart from each.</p>
      </div>
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
        {NOTEBOOKS.map(([name, votes, image, page]) => (
          <Card key={page} className="group relative border-0 bg-card/50 hover:bg-card/70 transition-all duration-300 hover:scale-105 hover:shadow-xl">
            <div className="aspect-video overflow-hidden rounded-t-lg bg-white"><img src={image} alt="" width="640" height="360" loading="lazy" className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" /></div>
            <div className="p-6">
              <h3 className="text-lg text-foreground"><CardLink href={`${SITE}code/${page}`}>{name}</CardLink></h3>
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
