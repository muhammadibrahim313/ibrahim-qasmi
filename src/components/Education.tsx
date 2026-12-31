import SiteLink from '@/components/SiteLink';
import bzu from '@/assets/companies/bzu.webp';
import cohere from '@/assets/companies/cohere.webp';
import aspire from '@/assets/companies/aspire.webp';
import ucIrvine from '@/assets/companies/uc-irvine.webp';
const Education = () => {
  const education: { degree: string; institution: string; location: string; period: string; status: string; focus: string; description: string; coursework?: string[]; achievements?: string[]; link?: [string, string]; project?: [string, string] }[] = [
    {
      degree: "BS Information Technology",
      institution: "Government Graduate College Sahiwal, Bahauddin Zakariya University",
      location: "Pakistan",
      period: "2022 – 2027",
      status: "Four-year degree, expected in 2027",
      focus: "Artificial Intelligence, Data Science & Software Engineering",
      description: "Comprehensive program covering modern IT concepts with specialization in AI and data science technologies.",
      coursework: [
        "Machine Learning & Deep Learning",
        "Data Structures & Algorithms", 
        "Database Management Systems",
        "Computer Networks & Cybersecurity",
        "Computer Vision & Natural Language Processing",
        "Statistical Analysis & Data Mining"
      ],
      achievements: [
        "Academic excellence in AI-related courses",
        "Active participant in university tech competitions",
        "Research focus on healthcare AI applications"
      ],
      link: ["", "https://www.bzu.edu.pk/"]
    },
    {
      degree: "Data Science with Bioengineering Applications",
      institution: "Program by professors of UC Irvine and UC San Diego",
      location: "Online",
      period: "Autumn 2024",
      status: "Five weeks",
      focus: "Data science for bioengineering research",
      description: "Taught by Prof. Chen Li, Prof. Faisal Nawab and Prof. Reem Khojah, with real bioengineering data. Our final project is a tool that finds, counts and measures cells in microscope photos.",
      coursework: [
        "Data science for engineers",
        "Bioengineering datasets"
      ],
      achievements: [
        "Wrote a summary of all five weeks for other students"
      ],
      link: ["Website of the program", "https://sites.google.com/uci.edu/datascience4bioengineering/home"],
      project: ["Open the cell tool", "https://huggingface.co/spaces/ibrahim313/Bioengineering_Query_Tool_image_based"]
    },
    {
      degree: "ML Summer School",
      institution: "Cohere Labs Open Science Community",
      location: "Online",
      period: "2 to 14 July 2025",
      status: "Two weeks",
      focus: "Machine learning",
      description: "From the math behind models to transformers, diffusion and web agents, with speakers from Google DeepMind, Meta AI, Adobe and MIT. It ended with a mentoring session by Sara Hooker.",
      link: ["See the certificate", "/certificates/cohere-ml-summer-school.jpg"]
    },
    {
      degree: "Aspire Leaders Program",
      institution: "Aspire Institute",
      location: "Online",
      period: "2026",
      status: "Nine weeks",
      focus: "Leadership",
      description: "40 hours about goals, communication and critical thinking, designed by professors of Harvard Business School. Of 50,284 students who were accepted, 10,588 finished. I am one of them.",
      link: ["See my post", "https://www.linkedin.com/feed/update/urn:li:ugcPost:7481250798665007105/"]
    }
  ];

  return (
    <section id="education" className="section-padding bg-card/30">
      <div className="container-custom">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-10 fade-in">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
              <span className="text-primary">Education</span>
            </h2>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
              Academic foundation in technology and artificial intelligence
            </p>
          </div>

          <div className="space-y-4">
            {education.slice(0, 1).map(edu => (
              <article key={edu.degree} className="grid lg:grid-cols-[1.15fr_1fr] gap-x-12 gap-y-6 rounded-xl border border-border bg-card/50 p-6 sm:p-9 hover:border-primary transition-colors duration-500">
                <div>
                  <p className="text-primary font-semibold">{edu.period} · {edu.status}</p>
                  <h3 className="text-3xl lg:text-[2.4rem] text-foreground mt-2 leading-tight">{edu.degree}</h3>
                  <p className="flex items-center gap-3 text-lg text-foreground mt-4"><img src={bzu} alt="" className="h-16 w-16 shrink-0 rounded-full" /><span>{edu.institution}, {edu.location}</span></p>
                  <p className="text-muted-foreground mt-3">{edu.focus}</p>
                  {edu.link && <SiteLink href={edu.link[1]} />}
                </div>
                <ul className="flex flex-wrap content-center gap-2">{edu.coursework?.map(c => <li key={c} className="rounded bg-muted/60 px-3 py-1.5 text-sm text-foreground">{c}</li>)}</ul>
              </article>
            ))}
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
              {education.slice(1).map(edu => (
                <article key={edu.degree} className="flex flex-col rounded-lg border border-border bg-card/50 p-5 pb-3 hover:border-primary transition-colors duration-500">
                  <p className="text-sm text-primary font-semibold">{edu.period} · {edu.status}</p>
                  <h3 className="text-xl text-foreground mt-1">{edu.degree}</h3>
                  <p className="flex items-center gap-2.5 min-h-[2rem] text-foreground"><img src={edu.institution.startsWith('Aspire') ? aspire : edu.institution.startsWith('Cohere') ? cohere : ucIrvine} alt="" loading="lazy" className="h-9 w-9 shrink-0 rounded-md" />{edu.institution}</p>
                  <p className="text-sm text-muted-foreground mt-2">{edu.description}</p>
                  <div className="mt-auto flex flex-wrap gap-x-5">
                    {[edu.project, edu.link].map(l => l?.[0] && <a key={l[1]} href={l[1]} target="_blank" rel="noopener noreferrer" className="inline-flex items-center min-h-[44px] text-sm font-semibold text-primary"><span className="grow-line">{l[0]}</span></a>)}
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

export default Education;