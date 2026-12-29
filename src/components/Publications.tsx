import CardLink from '@/components/CardLink';
import { BookOpen } from 'lucide-react';

type Publication = { title: string; authors: string; date: string; publisher: string; tags: string[]; description: string; link: string; reviewed?: boolean; also?: { text: string; link: string } };

const Publications = () => {
  const publications: Publication[] = [
    {
      title: "DATE: Domain-Aware Transformer Ensembles for Reliable Extremism Detection in Social Media",
      authors: "Zulqarnain Ali, Muhammad Ibrahim Qasmi and five others",
      date: "November 2026",
      publisher: "Scientific Reports",
      reviewed: true,
      tags: ["Natural Language Processing", "Transformers", "Calibration", "Online Safety"],
      description:
        "When can you trust a model that flags extremist posts? Ten BERTweet models vote together, and on held-out posts their calibration error drops to 0.030, against 0.064 for a single model. It began as our first-place entry among 164 teams on Kaggle.",
      link: "https://doi.org/10.1038/s41598-026-80011-4",
    },
    {
      title: "A Clinically-Aligned Multi-Family Explainable AI Framework for Diabetic Retinopathy Detection on Fundus Images",
      authors: "Muhammad Ibrahim Qasmi, Aqib Rehman Pirzada, Saira Akram Mughal",
      date: "May 21, 2026",
      publisher: "Preprints.org",
      tags: ["Explainable AI", "Healthcare", "Deep Learning", "DenseNet121"],
      description:
        "DenseNet121-based binary classifier trained on 3,662 APTOS 2019 retinal fundus images, achieving 95.45% test accuracy and 0.9881 AUC-ROC. Benchmarks six XAI techniques (Occlusion Sensitivity, LIME, RISE, Integrated Gradients, Grad-CAM++, Score-CAM) for clinically meaningful explanations.",
      link: "https://www.preprints.org/manuscript/202605.1128",
    },
    {
      title: "Exploiting Frozen Self-Supervised Features for Copy-Move Forgery Localisation in Biomedical Research Images",
      authors: "Muhammad Ibrahim Qasmi",
      date: "May 2026",
      publisher: "Preprints.org",
      tags: ["Self-Supervised Learning", "Image Forensics", "Biomedical AI"],
      description:
        "A novel approach leveraging frozen self-supervised feature representations to detect and localise copy-move forgery in biomedical research imagery — addressing research integrity at scale.",
      link: "https://www.preprints.org/manuscript/202605.0174",
    },
    {
      title: "Patient-Level Biomechanical Pose Encoding and Temporal Gait Modeling for Pediatric EVGS Assessment",
      authors: "Muhammad Ibrahim Qasmi",
      date: "August 17, 2026",
      publisher: "Engineering Archive",
      tags: ["Biomechanics", "Healthcare", "Gait Analysis", "Temporal Modeling"],
      description:
        "My report on the AI for Children Challenge at CVPR 2026. A temporal convolutional network predicts gait subtypes from multi-view pose sequences, and an ensemble on clinical features predicts 34 EVGS labels per child. In the organisers' final evaluation it came 2nd of 7 teams in gait scoring and 4th overall. Their CVPR workshop paper describes the method.",
      link: "https://engrxiv.org/preprint/view/7975/version/10268",
      also: { text: "The organisers' paper", link: "https://arxiv.org/abs/2608.00356" },
    },
    {
      title: "How Robust Are ECG Image Digitizers to Image Damage? A Per-Type, Per-Method Study",
      authors: "Muhammad Ibrahim Qasmi, Zulqarnain Ali",
      date: "August 21, 2026",
      publisher: "Engineering Archive",
      tags: ["ECG Digitization", "Robustness", "PhysioNet", "Healthcare AI"],
      description:
        "Per-damage-type robustness benchmark of ECG image digitizers on the PhysioNet 2024 dataset. A full neural pipeline reaches ~25.6 dB overall SNR and holds tight variance (~0.46 dB) across all nine image damage types, outperforming classical baselines that fail uniformly.",
      link: "https://engrxiv.org/preprint/view/8013",
    },
    {
      title: "LoRA Rank as a Plasticity-Stability Lever: A Systematic Study of Catastrophic Forgetting in Sequential Fine-Tuning of Llama-3.1-8B",
      authors: "Muhammad Ibrahim Qasmi",
      date: "August 26, 2026",
      publisher: "SSRN",
      tags: ["LoRA", "LLMs", "Continual Learning", "Catastrophic Forgetting"],
      description:
        "Controlled factorial study across five tasks and 21 training runs showing LoRA rank acts as a plasticity-stability dial. Final accuracy peaks at r=16, while 5% experience replay at r=4 matches full fine-tuning using only 0.13% of trainable parameters.",
      link: "https://papers.ssrn.com/sol3/papers.cfm?abstract_id=7343678",
    },
  ];

  return (
    <section id="publications" className="py-16 px-4 sm:px-6 lg:px-8 bg-card/30">
      <div className="container-custom">
        <div className="max-w-6xl mx-auto">
          {/* Header */}
          <div className="text-center mb-8 fade-in">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-primary/30 bg-primary/5 mb-4">
              <BookOpen className="h-4 w-4 text-primary" />
              <span className="text-sm font-semibold text-primary">Research</span>
            </div>
            <h2 className="font-playfair text-3xl md:text-4xl font-bold text-foreground mb-4">
              Research <span className="text-primary">Papers</span>
            </h2>
            <p className="text-muted-foreground text-base md:text-lg max-w-2xl mx-auto">
              One paper in Scientific Reports, seven preprints, and four more papers in review.
            </p>
            <a href="https://research.ibrahimqasmi.com/" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 min-h-[48px] mt-6 px-6 rounded-lg border border-primary text-primary font-semibold hover:bg-primary/10">See more of my research on my research site →</a>
          </div>

          {/* One small box below the other, so the list reads from top to bottom */}
          <div className="space-y-3">
            {publications.map(pub => (
              <article key={pub.title} className="group relative rounded-lg border border-border bg-card/50 px-4 py-3.5 sm:px-5 hover:border-primary hover:bg-card transition-colors duration-300">
                <div className="grid lg:grid-cols-[minmax(0,1fr)_12rem] gap-x-8 gap-y-1">
                  <h3 className="text-lg text-foreground leading-snug"><CardLink href={pub.link}>{pub.title}</CardLink></h3>
                  <p className="text-sm lg:text-right"><span className="text-primary font-semibold">{pub.publisher}</span><span className="lg:block text-muted-foreground max-lg:before:content-['_·_']">{pub.date}</span></p>
                </div>
                <p className="text-sm text-muted-foreground mt-1.5 line-clamp-2 max-w-4xl">{pub.description}</p>
                <div className="flex flex-wrap items-center gap-x-4 gap-y-1 mt-2 text-xs text-muted-foreground">
                  {pub.reviewed && <span className="rounded bg-primary px-2 py-0.5 font-semibold text-primary-foreground">Peer reviewed</span>}
                  <span>{pub.authors}</span>
                  <span className="text-primary">{pub.tags.slice(0, 3).join(' · ')}</span>
                  {pub.also && <a href={pub.also.link} target="_blank" rel="noopener noreferrer" className="relative z-10 py-1 font-semibold text-primary hover:underline underline-offset-4">{pub.also.text}</a>}
                </div>
              </article>
            ))}
          </div>

          {/* Footer note */}
          <p className="text-center text-sm text-muted-foreground/70 mt-8 italic">
            Additional manuscripts are currently in progress — stay tuned for upcoming work
            in agricultural AI, healthcare imaging, and large-scale model interpretability.
          </p>
        </div>
      </div>
    </section>
  );
};

export default Publications;
