import { MessageCircle } from 'lucide-react';
import Go from '@/components/Go';
import { SERVICES } from '@/data/services';

/** The way from the main page to /services: the visitor picks the sentence that fits */
const ServicesBand = () => (
  <section id="services" aria-labelledby="services-title" className="section-padding">
    <div className="container-custom">
      <div className="max-w-7xl mx-auto grid gap-x-14 gap-y-8 rounded-2xl border border-border bg-card/60 px-5 py-9 sm:p-12 lg:grid-cols-[1fr_1.5fr]">
        <div className="flex flex-col items-start">
          <h2 id="services-title" className="text-3xl md:text-4xl !leading-[1.12] text-foreground">What can I do for you?</h2>
          <p className="pt-4 text-lg text-muted-foreground">Kaggle, your career, research, data science, and an honest look at your CV. Pick the sentence that fits you.</p>
          <a href="/services" className="group mt-6 lg:mt-auto inline-flex min-h-[48px] items-center gap-3 font-semibold text-primary"><span className="grow-line">All my services</span><Go /></a>
        </div>
        <ul className="grid gap-x-8 sm:grid-cols-2">
          {SERVICES.map(({ id, icon: Icon, need, name }) => (
            <li key={id} className="border-t border-border">
              <a href={`/services#${id}`} className="group flex min-h-[5.5rem] items-center gap-4 py-3">
                <Icon className="h-6 w-6 shrink-0 text-primary" aria-hidden="true" />
                <span className="min-w-0"><span className="hand block text-2xl leading-tight text-foreground transition-colors duration-500 group-hover:text-primary">{need}</span><span className="block pt-0.5 text-sm text-muted-foreground">{name}</span></span>
              </a>
            </li>
          ))}
            <li className="border-t border-border">
              <a href="#contact" className="group flex min-h-[5.5rem] items-center gap-4 py-3">
                <MessageCircle className="h-6 w-6 shrink-0 text-primary" aria-hidden="true" />
                <span className="min-w-0"><span className="hand block text-2xl leading-tight text-foreground transition-colors duration-500 group-hover:text-primary">Something else?</span><span className="block pt-0.5 text-sm text-muted-foreground">Write to me</span></span>
              </a>
            </li>
        </ul>
      </div>
    </div>
  </section>
);

export default ServicesBand;
