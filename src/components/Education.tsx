const Education = () => {
  const education: { degree: string; institution: string; location: string; period: string; status: string; focus: string; description: string; coursework: string[]; achievements: string[]; link?: string }[] = [
    {
      degree: "BS Information Technology",
      institution: "Bahauddin Zakariya University",
      location: "Multan, Pakistan",
      period: "2022 – 2027",
      status: "Four-year degree, expected in 2027",
      focus: "Artificial Intelligence, Data Science & Software Engineering",
      description: "Comprehensive program covering modern IT concepts with specialization in AI and data science technologies.",
      coursework: [
        "Machine Learning & Deep Learning",
        "Data Structures & Algorithms", 
        "Database Management Systems",
        "Software Engineering Principles",
        "Computer Vision & Natural Language Processing",
        "Statistical Analysis & Data Mining"
      ],
      achievements: [
        "Academic excellence in AI-related courses",
        "Active participant in university tech competitions",
        "Research focus on healthcare AI applications"
      ]
    },
    {
      degree: "Data Science with Bioengineering Applications",
      institution: "Program by professors of UC Irvine and UC San Diego",
      location: "Online",
      link: "https://sites.google.com/uci.edu/datascience4bioengineering/home",
      period: "Autumn 2024",
      status: "Five weeks",
      focus: "Data science for bioengineering research",
      description: "Taught by Prof. Chen Li and Prof. Faisal Nawab (UC Irvine) and Prof. Reem Khojah (UC San Diego). Weekly lectures and practice with real bioengineering data.",
      coursework: [
        "Data science for engineers",
        "Bioengineering datasets"
      ],
      achievements: [
        "Wrote a summary of all five weeks for other students"
      ]
    }
  ];

  return (
    <section id="education" className="section-padding bg-card/30">
      <div className="container-custom">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-10 fade-in">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
              <span className="text-primary">Education</span>
            </h2>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
              Academic foundation in technology and artificial intelligence
            </p>
          </div>

          <div className="grid lg:grid-cols-2 gap-4">
            {education.map(edu => (
              <article key={edu.degree} className="flex flex-col rounded-lg border border-border bg-card/50 p-5 hover:border-primary transition-colors duration-300">
                <h3 className="text-xl text-foreground">{edu.degree}</h3>
                <p className="text-primary">{edu.institution}</p>
                <p className="flex flex-wrap gap-x-4 mt-1 text-sm text-muted-foreground"><span>{edu.period}</span><span>{edu.status}</span><span>{edu.location}</span></p>
                <p className="text-sm text-muted-foreground mt-3">{edu.description}</p>
                <dl className="mt-3 space-y-2 text-sm text-muted-foreground">
                  {[['Focus', edu.focus], ['Coursework', edu.coursework.join(' · ')], ['Achievements', edu.achievements.join(' · ')]].map(([name, text]) => (
                    <div key={name} className="sm:grid sm:grid-cols-[6.5rem_minmax(0,1fr)]"><dt className="font-semibold text-foreground">{name}</dt><dd>{text}</dd></div>
                  ))}
                </dl>
                {edu.link && <a href={edu.link} target="_blank" rel="noopener noreferrer" className="self-start inline-flex items-center min-h-[44px] mt-auto text-sm font-semibold text-primary hover:underline underline-offset-4">Website of the program</a>}
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Education;