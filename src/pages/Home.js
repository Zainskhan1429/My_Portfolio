import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { createPageUrl } from "../utils";
import AnimatedCounter from '../components/ui/AnimatedCounter';
import { motion } from "framer-motion";
import AnimatedText from '../components/ui/AnimatedText';
import FeaturedProjectCard from '../components/ui/FeaturedProjectCard';
import ScrollReveal from '../components/ui/ScrollReveal';
import FloatingParticles from '../components/ui/FloatingParticles';
import { ArrowRight, Github, ExternalLink, ChevronDown } from "lucide-react";

const featuredProjects = [
  {
    id: 1,
    title: "CareHub",
    description: "A comprehensive healthcare management platform revolutionizing patient care coordination.",
    image: "https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/33005a62c_Health_Care.jpg",
    tags: ["Healthcare", "Full-Stack", "React"],
    github: "https://github.com/Zainskhan1429/CareHub",
    featured: true
  },
  {
    id: 2,
    title: "Border Surveillance System",
    description: "AI & IoT-based real-time border monitoring system with advanced threat detection.",
    image: "https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/0cbfe3913_BorderSurveillanceSystem.jpg",
    tags: ["AI/ML", "IoT", "Security"],
    github: "https://github.com/Zainskhan1429/border-surveillance-system",
    featured: true
  },
  {
    id: 3,
    title: "HydroScan",
    description: "Smart IoT-based water contamination monitoring system for environmental safety.",
    image: "https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/580ea596d_image.png",
    tags: ["IoT", "Environmental", "Monitoring"],
    github: "https://github.com/Zainskhan1429/HydroScan",
    featured: true
  }
];

const stats = [
  { number: 15, suffix: "+", label: "Projects Completed" },
  { number: 3, label: "AI Certifications" },
  { number: 2, suffix: "+", label: "Years Experience" },
  { number: 5, label: "Technologies Mastered" }
];

export default function Home() {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="min-h-screen flex items-center justify-center relative overflow-hidden -mt-20">
        <div className="absolute inset-0 bg-gradient-to-br from-gray-900 via-gray-900 to-blue-900/20"></div>
        <FloatingParticles count={40} />
        <div className="absolute inset-0">
          <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl animate-pulse"></div>
          <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-purple-500/10 rounded-full blur-3xl animate-pulse delay-2000"></div>
        </div>
        
        <div className="relative z-10 text-center px-6 max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h1 className="text-6xl md:text-8xl font-bold mb-6 leading-tight font-serif">
              <AnimatedText text="Mudassir" className="block !text-left text-white" />
              <AnimatedText text="Alladatkhan" className="block !text-left text-purple-400" />
            </h1>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.3 }}
              className="text-xl md:text-2xl text-gray-300 mb-8 max-w-3xl mx-auto font-light"
            >
              Developing intelligent systems to solve complex problems.
            </motion.p>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.6 }}
              className="flex flex-col sm:flex-row gap-4 justify-center items-center"
            >
              <Link
                to={createPageUrl("Projects")}
                className="px-8 py-4 bg-blue-500 text-white rounded-full hover:bg-blue-600 transition-all duration-300 flex items-center gap-2 text-lg font-medium shadow-2xl hover:shadow-blue-500/25"
              >
                View My Work
                <ArrowRight className="w-5 h-5" />
              </Link>
              <Link
                to={createPageUrl("About")}
                className="px-8 py-4 border border-gray-600 text-gray-300 rounded-full hover:border-blue-400 hover:text-blue-400 transition-all duration-300 text-lg font-medium"
              >
                Learn About Me
              </Link>
            </motion.div>
          </motion.div>
          
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 1 }}
            className="absolute bottom-8 left-1/2 transform -translate-x-1/2 text-gray-400"
          >
            <ChevronDown className="w-6 h-6 animate-bounce" />
          </motion.div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 bg-gray-800/50 relative">
        <div className="max-w-7xl mx-auto px-6">
          <ScrollReveal direction="scale" className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <ScrollReveal key={stat.label} direction="up" delay={index * 0.1}>
                <div className="text-center group hover:transform hover:scale-110 transition-all duration-300">
                  <div className="text-4xl md:text-5xl font-bold text-purple-400 mb-2 group-hover:text-purple-300">
                    <AnimatedCounter to={stat.number} />{stat.suffix}
                  </div>
                  <div className="text-gray-400 font-medium group-hover:text-gray-300">{stat.label}</div>
                </div>
              </ScrollReveal>
            ))}
          </ScrollReveal>
        </div>
      </section>

      {/* Featured Projects */}
      <section className="py-20 bg-gray-900 relative overflow-hidden">
        <FloatingParticles count={20} />
        <div className="max-w-7xl mx-auto px-6 relative z-10">
          <ScrollReveal direction="scale" className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-6 font-serif">
              Featured Projects
            </h2>
            <p className="text-xl text-gray-400 max-w-3xl mx-auto">
              A curated selection of my most impactful work in AI, machine learning, and full-stack development
            </p>
          </ScrollReveal>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {featuredProjects.slice(0, 3).map((project, index) => (
              <ScrollReveal key={project.id} direction="up" delay={index * 0.2}>
                <FeaturedProjectCard project={project} />
              </ScrollReveal>
            ))}
          </div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mt-12"
          >
            <Link
              to={createPageUrl("Projects")}
              className="inline-flex items-center gap-2 px-8 py-4 bg-transparent border border-blue-500 text-blue-400 rounded-full hover:bg-blue-500 hover:text-white transition-all duration-300 text-lg font-medium"
            >
              View All Projects
              <ArrowRight className="w-5 h-5" />
            </Link>
          </motion.div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-purple-600 to-blue-600">
        <div className="max-w-4xl mx-auto text-center px-6">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-6 font-serif">
              Ready to Build Something Amazing?
            </h2>
            <p className="text-xl text-blue-100 mb-8 max-w-2xl mx-auto">
              Let's collaborate on your next AI-powered project and create solutions that make a real difference.
            </p>
            <Link
              to={createPageUrl("Contact")}
              className="inline-flex items-center gap-2 px-8 py-4 bg-white text-blue-600 rounded-full hover:bg-gray-100 transition-all duration-300 text-lg font-medium shadow-2xl"
            >
              Start a Conversation
              <ArrowRight className="w-5 h-5" />
            </Link>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
