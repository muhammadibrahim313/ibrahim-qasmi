import { ArrowUpRight } from 'lucide-react';
import CardLink from '@/components/CardLink';
import { ExternalLink } from 'lucide-react';
import { Button } from '@/components/ui/button';

import deployMlApi from '@/assets/blogs/deploy-ml-api.webp';
import kaggleMcp from '@/assets/blogs/kaggle-mcp.webp';
import nlp from '@/assets/blogs/nlp.webp';
import revupPython from '@/assets/blogs/revup-python.webp';
import deadline from '@/assets/blogs/deadline.webp';
import pasture from '@/assets/blogs/pasture.webp';

const Blogs = () => {

  const blogs = [
    {
      title: "CSIRO Image2Biomass Prediction: 33rd Place Silver Medal Solution",
      description: "Fine-tuning DINOv3 Huge and combining it with SigLIP for pasture biomass prediction",
      date: "Jan 31, 2026",
      tags: ["Kaggle", "Computer Vision"],
      readTime: "4 min",
      link: "https://medium.com/@ibrahim313/csiro-image2biomass-prediction-33rd-place-silver-medal-solution-b34f6c349e06",
      image: pasture,
      featured: true,
    },
    {
      title: "Deploy Your First Machine Learning Model as a Public API",
      description: "A step-by-step guide for data science students who want to take their models from notebooks to production",
      date: "Jan 25, 2026",
      tags: ["Python", "ML"],
      readTime: "8 min",
      link: "https://medium.com/python-in-plain-english/deploy-your-first-machine-learning-model-as-a-public-api-f992ac422f69",
      image: deployMlApi,
      featured: true,
    },
    {
      title: "How to Submit to Kaggle Competitions Using MCP (VS Code)",
      description: "A practical guide for Kaggle users who want to go from MCP setup to real competition submissions",
      date: "Apr 1, 2026",
      tags: ["Kaggle", "MCP"],
      readTime: "7 min",
      link: "https://medium.com/@ibrahim313/how-to-submit-to-kaggle-competitions-using-mcp-vs-code-9003bbb5af63",
      image: kaggleMcp,
      featured: true,
    },
    {
      title: "NLP | Where Machines Meet Meaning",
      description: "The Heart of Human-AI Communication",
      date: "Oct 22, 2024",
      tags: ["Natural Language Processing", "AI"],
      readTime: "6 min",
      link: "https://medium.com/@ibrahim313/nlp-where-machines-meet-meaning-1bc57b1d90d1",
      image: nlp,
      featured: true,
    },
    {
      title: "Rev Up 🚀 Your Python Installation: Achieve 100x Faster Speeds ⚡",
      description: "Meet uv, a revolutionary tool designed to make your package management lightning fast",
      date: "Jul 16, 2024",
      tags: ["Python", "Tools"],
      readTime: "6 min",
      link: "https://medium.com/@ibrahim313/rev-up-your-python-installation-achieve-100x-faster-speeds-0cd3277352bd",
      image: revupPython,
      featured: true,
    },
    {
      title: "Set a Deadline and Watch Your Productivity Skyrocket!",
      description: "Deadlines are the arrows that guide you from intention to action",
      date: "Feb 13, 2025",
      tags: ["Productivity"],
      readTime: "2 min",
      link: "https://medium.com/@ibrahim313/set-a-deadline-and-watch-your-productivity-skyrocket-eefdf50605e8",
      image: deadline,
      featured: true,
    },
  ];

  

  return (
    <section id="blogs" className="section-padding">
      <div className="container-custom">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-10 fade-in">
            <h2 className="font-playfair text-3xl md:text-4xl font-bold text-foreground mb-4">
              Featured <span className="text-primary">Articles</span>
            </h2>
            <p className="font-playfair text-muted-foreground text-lg max-w-2xl mx-auto">
              Sharing strategies, tutorials, and lessons from the data science trenches
            </p>
          </div>

          {/* Two columns of boxes: the picture on the left, the words on the right */}
          <div className="grid md:grid-cols-2 gap-4 mb-8">
            {blogs.map(blog => (
              <article key={blog.title} className="group relative flex items-center gap-4 rounded-lg border border-border bg-card/50 p-3 hover:border-primary hover:bg-card transition-colors duration-300">
                <span className="w-32 sm:w-48 shrink-0 aspect-video overflow-hidden rounded-md"><img src={blog.image} alt="" loading="lazy" className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-500" /></span>
                <div className="min-w-0 flex-1">
                  <h3 className="flex items-start justify-between gap-3 text-base sm:text-lg text-foreground leading-snug"><CardLink href={blog.link}>{blog.title}</CardLink><ArrowUpRight className="h-4 w-4 mt-1 shrink-0 text-muted-foreground group-hover:text-primary transition-colors duration-300" aria-hidden="true" /></h3>
                  <p className="hidden sm:block text-sm text-muted-foreground mt-1 line-clamp-1">{blog.description}</p>
                  <p className="text-xs text-muted-foreground mt-1.5"><span className="text-primary font-semibold">{blog.tags[0]}</span> · {blog.readTime} · {blog.date}</p>
                </div>
              </article>
            ))}
          </div>

          <div className="flex justify-center">
            <Button 
              variant="default"
              asChild
              className="bg-primary hover:bg-primary/90 shadow-[0_0_20px_rgba(0,206,209,0.3)]"
            >
              <a href="https://medium.com/@ibrahim313" target="_blank" rel="noopener noreferrer">
                <ExternalLink className="h-4 w-4 mr-2" />
                View All on Medium
              </a>
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Blogs;
