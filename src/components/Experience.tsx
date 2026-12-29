import MoreList from '@/components/MoreList';
import SiteLink from '@/components/SiteLink';
import bluWhale from '@/assets/companies/blu-whale-studios.webp';
import grinda from '@/assets/companies/grinda.webp';

// The logos are the ones on the companies' own websites
const LOGO: Record<string, string> = { 'Blu Whale Studios': bluWhale, 'Grinda.ai': grinda };
const Experience = () => {
  const experiences = [
    {
      title: "Data Scientist",
      company: "Blu Whale Studios",
      website: "https://www.bluwhalestudios.com/",
      location: "USA (Remote)",
      period: "March 2025 – Present",
      type: "Full-time",
      description: "Building data analytics solutions and full-stack applications for USA-based startup.",
      responsibilities: [
        "Build and deploy data analytics solutions for business intelligence",
        "Develop full-stack applications with modern web technologies",
        "Create machine learning models for predictive analytics and automation",
        "Collaborate with cross-functional teams to deliver scalable solutions",
        "Optimize application performance and ensure code quality"
      ],
      skills: ["Python", "React", "Machine Learning", "Data Analytics", "Full-Stack Development"]
    },
    {
      title: "AI/ML Engineer",
      company: "reimagine.dev",
      location: "Remote",
      period: "June 2025 – December 2025",
      type: "Contract",
      description: "Built AI-powered web automation and assistance solutions at Reimagine. Developed cutting-edge technology that transforms how users interact with web content through intelligent AI agents.",
      responsibilities: [
        "Built production AI systems for web automation and intelligent assistance",
        "Developed AI agents that enhance user web browsing and interaction",
        "Contributed to marketing campaigns and user acquisition strategy",
        "Implemented cutting-edge AI/ML features for web-based solutions"
      ],
      skills: ["AI/ML", "Web Automation", "AI Agents", "Data Science", "Product Development"]
    },
    {
      title: "AI Engineer",
      company: "Grinda.ai",
      website: "https://grinda.ai/",
      location: "South Korea (Remote)",
      period: "October 2024 – March 2025",
      type: "Full-time",
      description: "Developed AI pipelines and conversational agents for South Korean startup focused on lead generation.",
      responsibilities: [
        "Developed and deployed AI pipelines for conversational agents",
        "Implemented lead generation systems using machine learning",
        "Built backend ML services with FastAPI and modern frameworks",
        "Integrated LangChain for advanced natural language processing",
        "Optimized AI model performance and scalability"
      ],
      skills: ["LangChain", "FastAPI", "Machine Learning", "NLP", "AI Pipelines"]
    },
    {
      title: "Health Data Analyst / AI Engineer",
      company: "Eminent Enterprise Pakistan",
      location: "Pakistan",
      period: "Jan 2023 – October 2024",
      type: "Full-time",
      description: "Led AI/ML initiatives in healthcare data analysis and developed scalable solutions for improved patient outcomes.",
      responsibilities: [
        "Analyzed complex health datasets to extract meaningful insights and patterns",
        "Built and deployed machine learning models for predictive healthcare analytics", 
        "Collaborated with cross-functional teams to implement AI-driven solutions",
        "Developed data pipelines and automated reporting systems",
        "Ensured data quality, security, and compliance with healthcare standards"
      ],
      skills: ["Python", "Machine Learning", "Healthcare Analytics", "Data Pipeline", "SQL"]
    }
  ];

  return (
    <section id="experience" className="section-padding">
      <div className="container-custom">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-10 fade-in">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
              Professional <span className="text-primary">Experience</span>
            </h2>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
              Where I have worked, and what I built there
            </p>
          </div>

          <div className="max-w-6xl mx-auto space-y-4">
            {experiences.slice(0, 1).map(job => (
              <article key={job.company} className="grid lg:grid-cols-[1fr_1.15fr] gap-x-12 gap-y-6 rounded-xl border border-border bg-card/50 p-6 sm:p-9 hover:border-primary transition-colors duration-500">
                <div>
                  <p className="text-primary font-semibold">{job.period}</p>
                  <h3 className="text-3xl lg:text-[2.4rem] text-foreground mt-2 leading-tight">{job.title}</h3>
                  <p className="flex items-center gap-3 text-lg text-foreground mt-4">{LOGO[job.company] && <img src={LOGO[job.company]} alt="" className="h-12 w-12 rounded-lg" />}<span>{job.company}, {job.location}</span></p>
                  <p className="text-muted-foreground mt-3">{job.description}</p>
                  {job.website && <SiteLink href={job.website} />}
                </div>
                <div>
                  <ul className="list-disc pl-5 space-y-1.5 text-muted-foreground marker:text-primary">{job.responsibilities.map(r => <li key={r}>{r}</li>)}</ul>
                  <ul className="flex flex-wrap gap-2 mt-5">{job.skills.map(k => <li key={k} className="rounded bg-muted/60 px-2 py-0.5 text-sm text-foreground">{k}</li>)}</ul>
                </div>
              </article>
            ))}
            <div className="grid md:grid-cols-3 gap-4 items-start">
              {experiences.slice(1).map(job => (
                <article key={job.company} className="flex flex-col rounded-lg border border-border bg-card/50 p-5 hover:border-primary transition-colors duration-500">
                  <p className="text-sm text-primary font-semibold">{job.period}</p>
                  <h3 className="text-xl text-foreground mt-1">{job.title}</h3>
                  <p className="flex items-center gap-2.5 min-h-[2rem] text-foreground">{LOGO[job.company] && <img src={LOGO[job.company]} alt="" loading="lazy" className="h-7 w-7 rounded" />}{job.company}</p>
                  <p className="text-sm text-muted-foreground mt-2 md:min-h-[8.75rem] lg:min-h-[6.25rem] xl:min-h-[5rem]">{job.description}</p>
                  <div className="pt-2">
                    {job.website ? <SiteLink href={job.website} /> : <span className="hidden md:block h-11" />}
                    <MoreList label="What I did" items={job.responsibilities} />
                  </div>
                </article>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Experience;