import React from "react";
import { motion } from "framer-motion";
import Card3D from "../components/ui/Card3D";
import ScrollReveal from "../components/ui/ScrollReveal";
import FloatingParticles from "../components/ui/FloatingParticles";
import { Code, Database, Brain, Zap, Award, Target, Users, Lightbulb } from "lucide-react";

const skills = [
  {
    category: "Programming & Development",
    items: ["Python", "Java", "React.js", "Frontend UI", "Backend Development", "Software Development", "Web Development"],
    icon: Code,
    color: "text-blue-400"
  },
  {
    category: "AI/ML Tools & Frameworks",
    items: ["TensorFlow", "Scikit-learn", "Pandas", "NumPy"],
    icon: Brain,
    color: "text-purple-400"
  },
  {
    category: "Database Management",
    items: ["MySQL", "MongoDB"],
    icon: Database,
    color: "text-green-400"
  },
  {
    category: "Other Skills",
    items: ["Coding", "API Integration", "Basic Cloud (AWS)"],
    icon: Zap,
    color: "text-orange-400"
  },
  {
    category: "Soft Skills",
    items: ["Problem-Solving", "Critical Thinking", "Team Collaboration", "Communication Skills", "Time Management"],
    icon: Users,
    color: "text-pink-400"
  }
];

const certifications = [
  {
    title: "Python for Data Science",
    provider: "Coursera",
    year: "2024"
  },
  {
    title: "Introduction to Machine Learning",
    provider: "Google AI",
    year: "2024"
  },
  {
    title: "AWS Cloud Practitioner Essentials",
    provider: "AWS Training",
    year: "2023"
  }
];

const achievements = [
  {
    title: "Bharatiya Antariksh Hackathon 2025",
    organization: "ISRO",
    description: "Participated in India's premier space technology hackathon."
  },
  {
    title: "AI-Powered Prototypes",
    organization: "College Hackathons",
    description: "Developed multiple innovative AI solutions during competitive events."
  }
];

const workflowSteps = [
  {
    step: "01",
    title: "Research & Analysis",
    description: "Deep dive into problem understanding and requirement analysis",
    icon: Target
  },
  {
    step: "02",
    title: "Design & Architecture",
    description: "Create scalable system designs with user-centric approach",
    icon: Lightbulb
  },
  {
    step: "03",
    title: "Development & Testing",
    description: "Implement solutions with rigorous testing and optimization",
    icon: Code
  },
  {
    step: "04",
    title: "Deployment & Monitoring",
    description: "Deploy with continuous monitoring and iterative improvements",
    icon: Award
  }
];

export default function About() {
  return (
    <div className="min-h-screen py-20 relative overflow-hidden">
      <FloatingParticles count={25} />
      {/* Hero Section */}
      <section className="max-w-7xl mx-auto px-6 mb-20 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <ScrollReveal direction="left">
            <h1 className="text-4xl md:text-6xl font-bold text-white mb-6 font-serif">
              About Me
            </h1>
            <p className="text-xl text-gray-300 mb-8 leading-relaxed">
              I'm a motivated and detail-oriented Artificial Intelligence & Machine Learning undergraduate, passionate about developing intelligent systems. My journey in technology is driven by a commitment to creating impactful solutions that solve real-world problems.
            </p>
            <div className="space-y-4">
              <div className="flex items-center gap-4">
                <div className="w-2 h-2 bg-purple-400 rounded-full"></div>
                <p className="text-gray-400">Currently pursuing AI & ML specialization</p>
              </div>
              <div className="flex items-center gap-4">
                <div className="w-2 h-2 bg-purple-400 rounded-full"></div>
                <p className="text-gray-400">15+ projects across various domains</p>
              </div>
              <div className="flex items-center gap-4">
                <div className="w-2 h-2 bg-purple-400 rounded-full"></div>
                <p className="text-gray-400">Active participant in hackathons and competitions</p>
              </div>
            </div>
          </ScrollReveal>
          
          <ScrollReveal direction="right" delay={0.2}>
            <Card3D className="relative" intensity={0.15}>
              <div className="relative z-10 bg-gradient-to-br from-gray-800 to-gray-900 rounded-2xl p-8 border border-gray-700 backdrop-blur-sm">
                <img
                  src="https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/30772dd70_image.png"
                  alt="Mudassir Alladatkhan"
                  className="w-full h-80 object-cover rounded-xl mb-6 transition-transform duration-500 hover:scale-105"
                />
                <h3 className="text-2xl font-bold text-white mb-2">Mudassir Alladatkhan</h3>
                <p className="text-purple-400 text-lg mb-4">AI & ML Developer</p>
                <p className="text-gray-400 text-sm">
                  "Innovation distinguishes between a leader and a follower. I strive to lead through intelligent solutions."
                </p>
              </div>
              <div className="absolute inset-0 bg-purple-500/20 rounded-2xl blur-xl transform translate-x-2 translate-y-2"></div>
            </Card3D>
          </ScrollReveal>
        </div>
      </section>

      {/* Skills Section */}
      <section className="max-w-7xl mx-auto px-6 mb-20 relative z-10">
        <ScrollReveal direction="scale" className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6 font-serif">Skills & Expertise</h2>
          <p className="text-xl text-gray-400 max-w-3xl mx-auto">
            A comprehensive toolkit spanning artificial intelligence, machine learning, and full-stack development
          </p>
        </ScrollReveal>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {skills.map((skillGroup, index) => (
            <ScrollReveal key={skillGroup.category} direction="up" delay={index * 0.1}>
              <Card3D intensity={0.1}>
                <div className="bg-gray-800/50 p-6 rounded-2xl border border-gray-700 h-full hover:border-purple-500/50 transition-all duration-300">
                  <div className="flex items-center gap-4 mb-6">
                    <div className={`p-3 rounded-xl bg-gray-700 ${skillGroup.color}`}>
                      <skillGroup.icon className="w-6 h-6" />
                    </div>
                    <h3 className="text-lg font-semibold text-white">{skillGroup.category}</h3>
                  </div>
                  
                  <div className="space-y-3">
                    {skillGroup.items.map((skill) => (
                      <div
                        key={skill}
                        className="flex items-center gap-3 p-2 rounded-lg hover:bg-gray-700/30 transition-colors group"
                      >
                        <div className="w-2 h-2 bg-purple-400 rounded-full group-hover:scale-125 transition-transform"></div>
                        <span className="text-gray-300 group-hover:text-white transition-colors">{skill}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </Card3D>
            </ScrollReveal>
          ))}
        </div>
      </section>

      {/* Workflow Section */}
      <section className="bg-gray-800/30 py-20">
        <div className="max-w-7xl mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl font-bold text-white mb-6 font-serif">My Workflow</h2>
            <p className="text-xl text-gray-400 max-w-3xl mx-auto">
              A systematic approach to problem-solving that ensures quality and efficiency in every project
            </p>
          </motion.div>

          <div className="relative">
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
              {workflowSteps.map((step, index) => (
                <ScrollReveal key={step.step} direction="up" delay={index * 0.2}>
                  <div className="relative text-center group">
                    <div className="relative inline-block mb-6">
                      <div className="w-20 h-20 bg-purple-500 rounded-2xl flex items-center justify-center mb-4 mx-auto group-hover:bg-purple-400 transition-all duration-300 group-hover:scale-110">
                        <step.icon className="w-8 h-8 text-white" />
                      </div>
                      <div className="absolute -top-2 -right-2 w-8 h-8 bg-white text-purple-600 rounded-full flex items-center justify-center text-sm font-bold group-hover:scale-125 transition-transform">
                        {step.step}
                      </div>
                    </div>
                    <h3 className="text-lg font-semibold text-white mb-3 group-hover:text-purple-300 transition-colors">{step.title}</h3>
                    <p className="text-gray-400 text-sm group-hover:text-gray-300 transition-colors">{step.description}</p>
                    
                    {index < workflowSteps.length - 1 && (
                      <div className="hidden lg:block absolute top-10 left-full w-full">
                        <div className="w-full h-0.5 bg-gradient-to-r from-purple-500 to-transparent"></div>
                      </div>
                    )}
                  </div>
                </ScrollReveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Certifications & Achievements */}
      <section className="max-w-7xl mx-auto px-6 py-20 relative z-10">
        <ScrollReveal direction="scale" className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6 font-serif">Achievements</h2>
          <p className="text-xl text-gray-400 max-w-3xl mx-auto">
            Recognition and certifications that validate my expertise and commitment to excellence
          </p>
        </ScrollReveal>

        <div className="relative">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {certifications.map((cert, index) => (
              <ScrollReveal key={cert.title} direction="up" delay={index * 0.1}>
                <Card3D intensity={0.08}>
                  <div className="bg-gray-800/50 rounded-xl p-6 border border-gray-700 h-full hover:border-purple-500/50 transition-all duration-300 group">
                    <h3 className="text-lg font-semibold text-white mb-2 group-hover:text-purple-300 transition-colors">{cert.title}</h3>
                    <div className="flex items-center gap-4 text-sm text-gray-400">
                      <span>{cert.provider}</span>
                      <span>•</span>
                      <span>{cert.year}</span>
                    </div>
                  </div>
                </Card3D>
              </ScrollReveal>
            ))}
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {achievements.map((achievement, index) => (
              <ScrollReveal key={achievement.title} direction="up" delay={index * 0.1}>
                <Card3D intensity={0.08}>
                  <div className="bg-gray-800/50 rounded-xl p-6 border border-gray-700 h-full hover:border-purple-500/50 transition-all duration-300 group">
                    <h3 className="text-lg font-semibold text-white mb-2 group-hover:text-purple-300 transition-colors">{achievement.title}</h3>
                    <p className="text-purple-400 text-sm mb-3 group-hover:text-purple-300 transition-colors">{achievement.organization}</p>
                    <p className="text-gray-400 text-sm group-hover:text-gray-300 transition-colors">{achievement.description}</p>
                  </div>
                </Card3D>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
