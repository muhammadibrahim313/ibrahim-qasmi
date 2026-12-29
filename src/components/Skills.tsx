import { Card } from '@/components/ui/card';

const Skills = () => {
  const skillCategories = [
    { title: "Languages", skills: ["Python", "SQL", "JavaScript", "TypeScript", "R", "Java", "C++"] },
    { title: "Machine Learning & AI", skills: ["Deep Learning", "Computer Vision", "Natural Language Processing", "Time Series", "Reinforcement Learning", "MLOps"] },
    { title: "AI Agents & LLMs", skills: ["LangGraph", "LangChain", "CrewAI", "MCP", "Fine-tuning", "RAG", "n8n"] },
    { title: "Libraries", skills: ["PyTorch", "TensorFlow", "Scikit-learn", "Hugging Face", "OpenCV", "Pandas", "NumPy"] },
    { title: "Full Stack", skills: ["React", "Next.js", "Node.js", "FastAPI", "Django", "Flask", "Streamlit", "Gradio"] },
    { title: "Databases", skills: ["PostgreSQL", "SQLite", "Redis", "Supabase"] },
    { title: "Data Visualization", skills: ["Matplotlib", "Seaborn", "Plotly", "Tableau", "Power BI", "D3.js"] },
    { title: "Cloud & Tools", skills: ["Docker", "Kubernetes", "AWS", "GCP", "Git", "Linux", "Jupyter", "VS Code"] },
  ];

  return (
    <section id="skills" className="section-padding">
      <div className="container-custom">
        <div className="max-w-7xl mx-auto">
          {/* Section Header */}
          <div className="text-center mb-10 fade-in">
            <h2 className="font-playfair text-3xl md:text-4xl font-bold text-foreground mb-4">
              Technical <span className="text-primary">Skills</span>
            </h2>
            <p className="font-playfair text-muted-foreground text-lg max-w-2xl mx-auto">
              A comprehensive toolkit for building intelligent solutions
            </p>
          </div>

          {/* Skills Grid */}
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {skillCategories.map((category) => (
              <Card 
                key={category.title} 
                className="p-4 neon-border hover:border-primary transition-colors"
              >
                <h3 className="text-lg font-semibold text-primary mb-3">
                  {category.title}
                </h3>
                <div className="flex flex-wrap gap-1.5">
                  {category.skills.map((skill) => (
                    <span
                      key={skill}
                      className="rounded bg-muted/60 px-2 py-0.5 text-sm text-foreground"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Skills;