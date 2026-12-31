import { ExternalLink } from 'lucide-react';
import { Card } from '@/components/ui/card';

/** Word for word from the recommendations on LinkedIn. "…" marks where a part is left out. */
const recommendations = [
  {
    name: 'Sahir Maharaj',
    role: 'Lead Data Scientist, Google',
    date: 'July 2025',
    quote:
      'He’s not only a top Kaggle competitor, but also an excellent communicator. Every notebook he shares is well structured and full of insight. … Whether it’s SQL-heavy analysis or machine learning pipelines, Muhammad brings a level of precision and creativity that elevates the work.',
  },
  {
    name: 'Rosanna Mannan',
    role: 'Associate Attorney, Gallagher Huie + Blum. My teammate at the Stanford hackathon',
    date: 'June 2025',
    quote:
      'I highly recommend Muhammad Ibrahim Qasmi as a developer and team leader. … What’s especially impressive is that Muhammad is still an undergraduate, yet he demonstrates the technical ability and maturity of a seasoned developer.',
  },
  {
    name: 'Saheed Tijani',
    role: 'Software Engineer, Huawei',
    date: 'November 2024',
    quote:
      'He’s a force when it comes to data analysis and machine learning. He’ll work tirelessly, often staying up all night, to find the best solution.',
  },
  {
    name: 'Jaswir Raghoe',
    role: 'AI Engineer, Kaizo',
    date: 'April 2025',
    quote:
      'Muhammad Ibrahim is a very positive and motivated teammate who you can rely on to find a solution no matter how big the challenge.',
  },
  {
    name: 'Yashwanth Doraswamy',
    role: 'Teammate at my hackathons',
    date: 'December 2024',
    quote:
      'What stands out the most is his patience and willingness to explain complex concepts, ensuring every teammate is on the same page.',
  },
];

const Recommendations = () => (
  <section id="recommendations" className="section-padding">
    <div className="container-custom">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold mb-4 bg-gradient-to-r from-primary to-cyan-400 bg-clip-text text-transparent">
            What Teammates Say
          </h2>
          <p className="text-base sm:text-lg text-muted-foreground max-w-2xl mx-auto">
            Recommendations from people I have built things with
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-6 gap-4 sm:gap-6">
          {recommendations.map((r, i) => (
            <Card key={r.name} className={`p-6 sm:p-7 neon-border flex flex-col ${i < 2 ? 'md:col-span-3' : 'md:col-span-2'}`}>
              <blockquote className={`flex-1 leading-relaxed ${i < 2 ? 'text-base sm:text-lg' : 'text-sm sm:text-base'}`}>“{r.quote}”</blockquote>
              <div className="mt-6">
                <p className="font-semibold text-primary">{r.name}</p>
                <p className="text-sm text-muted-foreground">{r.role}</p>
                <p className="text-sm text-muted-foreground">{r.date}</p>
              </div>
            </Card>
          ))}
        </div>

        <p className="text-center mt-8">
          <a
            href="https://www.linkedin.com/in/ibrahimqasmi313/details/recommendations/"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-sm font-medium text-primary"
          >
            <span className="grow-line">Read them in full on LinkedIn</span>
            <ExternalLink className="h-3.5 w-3.5" />
          </a>
        </p>
      </div>
    </div>
  </section>
);

export default Recommendations;
