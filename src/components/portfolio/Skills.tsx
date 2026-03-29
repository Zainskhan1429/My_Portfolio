import React from "react";
import { motion } from "framer-motion";
import { Progress } from "@/components/ui/progress";

interface Skill {
  name: string;
  level: number;
}

interface SkillCategory {
  title: string;
  skills: Skill[];
  accent: string;
  description: string;
}

const skillCategories: SkillCategory[] = [
  {
    title: "Frontend Development",
    accent: "#00F0FF",
    description: "Building immersive user experiences with modern frameworks.",
    skills: [
      { name: "React", level: 95 },
      { name: "TypeScript", level: 90 },
      { name: "Next.js", level: 85 },
      { name: "Tailwind CSS", level: 95 },
      { name: "Three.js", level: 80 },
    ],
  },
  {
    title: "Backend Development",
    accent: "#39FF14",
    description: "Scalable server-side logic and database architecture.",
    skills: [
      { name: "Node.js", level: 85 },
      { name: "ASP.NET Core", level: 80 },
      { name: "Express", level: 85 },
      { name: "Database Design", level: 85 },
      { name: "REST APIs", level: 90 },
    ],
  },
  {
    title: "AI & Machine Learning",
    accent: "#FF6B35",
    description: "Agentic AI systems and LLM prompt engineering.",
    skills: [
      { name: "LangChain", level: 85 },
      { name: "LangGraph", level: 80 },
      { name: "CrewAI", level: 75 },
      { name: "TensorFlow", level: 70 },
      { name: "Prompt Eng", level: 90 },
    ],
  },
  {
    title: "Trading & Quant",
    accent: "#9D4EDD",
    description: "Algorithmic trading and financial market analysis.",
    skills: [
      { name: "MQL5", level: 90 },
      { name: "MetaTrader 5", level: 95 },
      { name: "Risk Management", level: 85 },
      { name: "Backtesting", level: 85 },
      { name: "Quant Analysis", level: 90 },
    ],
  },
  {
    title: "Cybersecurity",
    accent: "#FF6B35",
    description: "Defensive and offensive security implementation.",
    skills: [
      { name: "Pentesting", level: 75 },
      { name: "Web Security", level: 80 },
      { name: "OWASP Top 10", level: 85 },
      { name: "Vuln Assessment", level: 80 },
    ],
  },
  {
    title: "Cloud & DevOps",
    accent: "#00F0FF",
    description: "Infrastructure and continuous delivery systems.",
    skills: [
      { name: "AWS", level: 80 },
      { name: "Azure", level: 75 },
      { name: "Docker", level: 70 },
      { name: "CI/CD", level: 75 },
    ],
  },
];

const SkillBlock: React.FC<{ category: SkillCategory }> = ({ category }) => {
  return (
    <motion.div
      whileHover={{ scale: 1.02, translateY: -10 }}
      className="group relative h-full flex flex-col p-8 rounded-2xl bg-muted/20 border border-white/5 overflow-hidden"
    >
      {/* 3D Cube Perspective Background */}
      <div
        className="absolute -top-10 -right-10 w-40 h-40 opacity-10 group-hover:opacity-30 group-hover:scale-125 transition-all duration-700 pointer-events-none"
        style={{ color: category.accent }}
      >
        <div className="cube-small scale-50 md:scale-100">
          <div className="side-small front"></div>
          <div className="side-small back"></div>
          <div className="side-small left"></div>
          <div className="side-small right"></div>
          <div className="side-small top"></div>
          <div className="side-small bottom"></div>
        </div>
      </div>

      <h3
        className="text-2xl font-bold font-orbitron mb-2 tracking-tighter"
        style={{ color: category.accent }}
      >
        {category.title}
      </h3>
      <p className="text-sm text-muted-foreground font-rajdhani mb-8">
        {category.description}
      </p>

      <div className="space-y-6 flex-1">
        {category.skills.map((skill) => (
          <div key={skill.name}>
            <div className="flex justify-between items-center mb-2 font-jetbrains text-xs uppercase tracking-widest">
              <span>{skill.name}</span>
              <span style={{ color: category.accent }}>{skill.level}%</span>
            </div>
            <div className="h-1.5 w-full bg-white/5 rounded-full overflow-hidden">
              <motion.div
                initial={{ width: 0 }}
                whileInView={{ width: `${skill.level}%` }}
                transition={{ duration: 1, ease: "easeOut" }}
                viewport={{ once: true }}
                className="h-full rounded-full"
                style={{
                  backgroundColor: category.accent,
                  boxShadow: `0 0 10px ${category.accent}66`,
                }}
              />
            </div>
          </div>
        ))}
      </div>

      {/* Decorative Particle Network Lines (Pseudo) */}
      <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none">
        <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-white/10 to-transparent transform -translate-y-full group-hover:translate-y-0 transition-transform duration-700" />
        <div className="absolute bottom-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-white/10 to-transparent transform translate-y-full group-hover:translate-y-0 transition-transform duration-700" />
      </div>

      <style>{`
        .cube-small {
          width: 100px;
          height: 100px;
          position: relative;
          transform-style: preserve-3d;
          animation: rotate-small 10s infinite linear;
        }
        .side-small {
          position: absolute;
          width: 100px;
          height: 100px;
          border: 1px solid currentColor;
          background: transparent;
        }
        .front  { transform: translateZ(50px); }
        .back   { transform: rotateY(180deg) translateZ(50px); }
        .left   { transform: rotateY(-90deg) translateZ(50px); }
        .right  { transform: rotateY(90deg) translateZ(50px); }
        .top    { transform: rotateX(90deg) translateZ(50px); }
        .bottom { transform: rotateX(-90deg) translateZ(50px); }

        @keyframes rotate-small {
          from { transform: rotateX(0) rotateY(0) rotateZ(0); }
          to { transform: rotateX(360deg) rotateY(360deg) rotateZ(360deg); }
        }
      `}</style>
    </motion.div>
  );
};

const Skills: React.FC = () => {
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
          <h2 className="text-3xl md:text-5xl font-bold mb-4 tracking-tighter">
            SKILLS <span className="text-accent">MATRIX</span>
          </h2>
          <div className="w-24 h-1 bg-accent mx-auto mb-8" />
          <p className="text-muted-foreground max-w-2xl mx-auto font-rajdhani">
            A comprehensive mapping of my technical proficiency across different
            domains of technology and development.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {skillCategories.map((cat, idx) => (
            <motion.div
              key={cat.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.1, duration: 0.5 }}
              viewport={{ once: true }}
            >
              <SkillBlock category={cat} />
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Skills;
