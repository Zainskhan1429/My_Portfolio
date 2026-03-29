import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Github, ExternalLink, Code, Layers } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

interface Project {
  id: string;
  title: string;
  description: string;
  image: string;
  tech: string[];
  category: string;
  github?: string;
  demo?: string;
  accent: string;
  metrics: string;
}

const projects: Project[] = [
  {
    id: "aspgoat",
    title: "AspGoat",
    description:
      "Intentionally Vulnerable ASP.NET Core App for security training. Learn web application security through hands-on exploitation.",
    image:
      "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?w=600&h=400&fit=crop",
    tech: ["ASP.NET Core", "C#", "SQLi", "XSS", "CSRF"],
    category: "Security",
    github: "https://github.com/mudassiralladatkhan/AspGoat",
    accent: "#FF6B35",
    metrics: "Security Education Tool",
  },
  {
    id: "civguard",
    title: "CivGuard AI",
    description:
      "Real-time emergency response platform powered by AI for disaster management and crisis coordination.",
    image:
      "https://images.unsplash.com/photo-1677442136019-21780ecad995?w=600&h=400&fit=crop",
    tech: ["TypeScript", "React", "AI Integration", "Real-time"],
    category: "Social Impact",
    github: "https://github.com/mudassiralladatkhan/civguard-ai-response",
    accent: "#00F0FF",
    metrics: "Emergency Response",
  },
  {
    id: "autobrain",
    title: "AutoBrain EA",
    description:
      "Multi-strategy algorithmic trading Expert Advisor for MetaTrader 5 with EMA/RSI/Bollinger confluence and ATR-adaptive risk.",
    image:
      "https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?w=600&h=400&fit=crop",
    tech: ["MQL5", "MetaTrader 5", "Quant Analysis", "Risk Management"],
    category: "Trading",
    accent: "#39FF14",
    metrics: "Multi-Symbol Trading",
  },
  {
    id: "hackaura",
    title: "HACKAURA 2026",
    description:
      "Official platform for 24-hour national-level hackathon with registration system, team management, and real-time leaderboard.",
    image:
      "https://images.unsplash.com/photo-1504384308090-c894fdcc538d?w=600&h=400&fit=crop",
    tech: ["React", "TypeScript", "Supabase", "Tailwind"],
    category: "Web",
    github: "https://github.com/mudassiralladatkhan/",
    accent: "#9D4EDD",
    metrics: "300+ Participants",
  },
  {
    id: "learnhub",
    title: "LearnHub Unlocked",
    description:
      "Educational technology platform for online learning and course management.",
    image:
      "https://images.unsplash.com/photo-1501504905252-473c47e087f8?w=600&h=400&fit=crop",
    tech: ["TypeScript", "React", "Database", "LMS"],
    category: "Web",
    github: "https://github.com/mudassiralladatkhan/learnhub-unlocked-academy",
    accent: "#00F0FF",
    metrics: "Educational Platform",
  },
  {
    id: "border-surveillance",
    title: "Border Surveillance",
    description:
      "Security and monitoring system leveraging AI and Computer Vision for automated threat detection.",
    image:
      "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?w=600&h=400&fit=crop",
    tech: ["AI/ML", "Computer Vision", "Real-time", "Security"],
    category: "AI",
    github: "https://github.com/mudassiralladatkhan/border-surveillance-system",
    accent: "#FF6B35",
    metrics: "Computer Vision AI",
  },
];

const categories = ["All", "Security", "AI", "Trading", "Web", "Social Impact"];

const Projects: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState("All");

  const filteredProjects = projects.filter(
    (project) =>
      activeCategory === "All" || project.category === activeCategory,
  );

  return (
    <div className="relative py-24 bg-background">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-5xl font-bold mb-4">
            PROJECT <span className="text-secondary">SHOWCASE</span>
          </h2>
          <div className="w-24 h-1 bg-secondary mx-auto mb-8" />

          {/* Category Filters */}
          <div className="flex flex-wrap justify-center gap-2 md:gap-4 mb-12">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-4 py-2 rounded-full border text-sm font-jetbrains transition-all duration-300 ${
                  activeCategory === cat
                    ? "bg-secondary text-secondary-foreground border-secondary shadow-[0_0_10px_rgba(57,255,20,0.4)]"
                    : "border-white/10 hover:border-secondary/50 text-muted-foreground"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project) => (
              <motion.div
                layout
                key={project.id}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.4 }}
                className="group relative h-full flex flex-col rounded-2xl overflow-hidden bg-muted/20 border border-white/5 hover:border-white/20 transition-all duration-500 hover:shadow-2xl"
              >
                {/* Image & Preview Overlay */}
                <div className="relative h-48 overflow-hidden">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-background/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center gap-4">
                    {project.demo && (
                      <Button
                        variant="secondary"
                        size="icon"
                        className="rounded-full shadow-lg transform translate-y-4 group-hover:translate-y-0 transition-transform"
                        asChild
                      >
                        <a
                          href={project.demo}
                          target="_blank"
                          rel="noopener noreferrer"
                        >
                          <ExternalLink size={20} />
                        </a>
                      </Button>
                    )}
                    {project.github && (
                      <Button
                        variant="secondary"
                        size="icon"
                        className="rounded-full shadow-lg transform translate-y-4 group-hover:translate-y-0 transition-transform delay-75"
                        asChild
                      >
                        <a
                          href={project.github}
                          target="_blank"
                          rel="noopener noreferrer"
                        >
                          <Github size={20} />
                        </a>
                      </Button>
                    )}
                  </div>
                  <div
                    className="absolute top-4 right-4 px-3 py-1 text-[10px] font-bold uppercase tracking-widest rounded-full bg-background/80 backdrop-blur-md border border-white/10"
                    style={{ color: project.accent }}
                  >
                    {project.category}
                  </div>
                </div>

                {/* Content */}
                <div className="p-6 flex-1 flex flex-col">
                  <div className="flex justify-between items-start mb-2">
                    <h3 className="text-xl font-bold font-orbitron group-hover:text-primary transition-colors">
                      {project.title}
                    </h3>
                    <div className="text-[10px] text-muted-foreground uppercase font-jetbrains">
                      {project.metrics}
                    </div>
                  </div>
                  <p className="text-sm text-muted-foreground mb-4 line-clamp-3 font-rajdhani">
                    {project.description}
                  </p>

                  <div className="mt-auto">
                    <div className="flex flex-wrap gap-2 mb-4">
                      {project.tech.map((t) => (
                        <Badge
                          key={t}
                          variant="outline"
                          className="text-[10px] border-white/10 text-muted-foreground font-jetbrains"
                        >
                          {t}
                        </Badge>
                      ))}
                    </div>
                    <div className="flex items-center gap-4">
                      <Button
                        variant="link"
                        className="p-0 text-primary text-xs uppercase font-jetbrains tracking-widest group-hover:underline"
                        asChild
                      >
                        <a
                          href={project.github || "#"}
                          target="_blank"
                          rel="noopener noreferrer"
                        >
                          View Code <Code className="ml-2 w-3 h-3" />
                        </a>
                      </Button>
                      <div
                        className="h-[1px] flex-1 transition-all duration-500 scale-x-0 group-hover:scale-x-100 origin-left"
                        style={{ backgroundColor: project.accent }}
                      />
                    </div>
                  </div>
                </div>

                {/* Glowing border effect */}
                <div
                  className="absolute inset-0 pointer-events-none border-2 border-transparent group-hover:border-opacity-100 transition-all duration-500 rounded-2xl opacity-0 group-hover:opacity-100"
                  style={{
                    borderColor: `${project.accent}33`,
                    boxShadow: `0 0 20px ${project.accent}22 inset`,
                  }}
                />
              </motion.div>
            ))}
          </AnimatePresence>
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
          viewport={{ once: true }}
          className="mt-16 text-center"
        >
          <Button
            size="lg"
            variant="outline"
            className="border-primary text-primary hover:bg-primary/10 font-bold group"
            asChild
          >
            <a
              href="https://github.com/mudassiralladatkhan"
              target="_blank"
              rel="noopener noreferrer"
            >
              View All on GitHub{" "}
              <Github className="ml-2 group-hover:rotate-12 transition-transform" />
            </a>
          </Button>
        </motion.div>
      </div>
    </div>
  );
};

export default Projects;
