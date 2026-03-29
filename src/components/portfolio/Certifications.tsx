import React, { useState, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Search,
  ExternalLink,
  Award,
  Filter,
  ArrowUpRight,
} from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

interface Certification {
  id: number;
  name: string;
  provider: string;
  date: string;
  verify: string;
  category: string;
  border: string;
  highlight?: boolean;
}

const certifications: Certification[] = [
  // Cloud & Infrastructure
  {
    id: 1,
    name: "AWS Cloud Practitioner (CLF-C02)",
    provider: "KodeKloud",
    date: "Feb 14, 2026",
    verify: "https://coursera.org/verify/QZE6NFLXYMID",
    category: "Cloud",
    border: "#00F0FF",
    highlight: true,
  },
  {
    id: 2,
    name: "Microsoft Azure for AI and Machine Learning",
    provider: "Microsoft",
    date: "Feb 11, 2026",
    verify: "https://coursera.org/verify/YPCMCA2U90XM",
    category: "Cloud",
    border: "#00F0FF",
    highlight: true,
  },

  // AI & Machine Learning
  {
    id: 3,
    name: "Agentic AI with LangGraph, CrewAI, AutoGen",
    provider: "IBM",
    date: "Feb 12, 2026",
    verify: "https://coursera.org/verify/GTU12BE8F9EH",
    category: "AI",
    border: "#9D4EDD",
    highlight: true,
  },
  {
    id: 4,
    name: "Agentic AI with LangChain and LangGraph",
    provider: "IBM",
    date: "Feb 12, 2026",
    verify: "https://coursera.org/verify/OE3XW0K80667",
    category: "AI",
    border: "#9D4EDD",
  },
  {
    id: 5,
    name: "Fundamentals of Building AI Agents",
    provider: "IBM",
    date: "Feb 12, 2026",
    verify: "https://coursera.org/verify/G4MXYVJZFG0P",
    category: "AI",
    border: "#9D4EDD",
  },
  {
    id: 6,
    name: "Advanced AI and Machine Learning",
    provider: "Microsoft",
    date: "Feb 11, 2026",
    verify: "https://coursera.org/verify/AO069AABPH6B",
    category: "AI",
    border: "#39FF14",
  },
  {
    id: 7,
    name: "Foundations of AI and Machine Learning",
    provider: "Microsoft",
    date: "Feb 10, 2026",
    verify: "https://coursera.org/verify/EO8EVKT4KQO8",
    category: "AI",
    border: "#39FF14",
  },
  {
    id: 8,
    name: "Building Intelligent Troubleshooting Agents",
    provider: "Microsoft",
    date: "Feb 11, 2026",
    verify: "https://coursera.org/verify/2N4IM32E52DM",
    category: "AI",
    border: "#39FF14",
  },
  {
    id: 9,
    name: "Start Writing Prompts like a Pro",
    provider: "Google",
    date: "Feb 10, 2026",
    verify: "https://coursera.org/verify/TBMYA3T0UQ5C",
    category: "AI",
    border: "#FF6B35",
    highlight: true,
  },
  {
    id: 10,
    name: "Use AI as a Creative or Expert Partner",
    provider: "Google",
    date: "Feb 11, 2026",
    verify: "https://coursera.org/verify/UXIXOTE5VQUR",
    category: "AI",
    border: "#FF6B35",
  },
  {
    id: 11,
    name: "Speed Up Data Analysis with AI",
    provider: "Google",
    date: "Feb 11, 2026",
    verify: "https://coursera.org/verify/JM8DMITLPDPO",
    category: "AI",
    border: "#FF6B35",
  },
  {
    id: 12,
    name: "Design Prompts for Everyday Tasks",
    provider: "Google",
    date: "Feb 11, 2026",
    verify: "https://coursera.org/verify/TXVWIAEEKNCC",
    category: "AI",
    border: "#FF6B35",
  },

  // Frontend Development
  {
    id: 13,
    name: "React Basics",
    provider: "Meta",
    date: "Feb 14, 2026",
    verify: "https://coursera.org/verify/E1II8PYBG9I5",
    category: "Frontend",
    border: "#00F0FF",
  },
  {
    id: 14,
    name: "HTML and CSS in Depth",
    provider: "Meta",
    date: "Feb 13, 2026",
    verify: "https://coursera.org/verify/6D6C8BNPMFX7",
    category: "Frontend",
    border: "#00F0FF",
  },
  {
    id: 15,
    name: "Programming with JavaScript",
    provider: "Meta",
    date: "Feb 12, 2026",
    verify: "https://coursera.org/verify/3DDTKGG70Y2U",
    category: "Frontend",
    border: "#00F0FF",
  },
  {
    id: 16,
    name: "Introduction to Front-End Development",
    provider: "Meta",
    date: "Feb 12, 2026",
    verify: "https://coursera.org/verify/VFTTY9OP68JU",
    category: "Frontend",
    border: "#00F0FF",
  },
  {
    id: 17,
    name: "Version Control",
    provider: "Meta",
    date: "Feb 13, 2026",
    verify: "https://coursera.org/verify/MUR6VOF81EXX",
    category: "Frontend",
    border: "#00F0FF",
  },

  // Core CS
  {
    id: 18,
    name: "Data Structures and Algorithms",
    provider: "Amazon",
    date: "Feb 15, 2026",
    verify: "https://coursera.org/verify/T527BB2AP2IP",
    category: "CS Fundamentals",
    border: "#FF6B35",
  },
  {
    id: 19,
    name: "Programming with Java",
    provider: "Amazon",
    date: "Feb 14, 2026",
    verify: "https://coursera.org/verify/STUFZ0IW0DNC",
    category: "CS Fundamentals",
    border: "#FF6B35",
  },
  {
    id: 20,
    name: "Introduction to Software Development",
    provider: "Amazon",
    date: "Feb 14, 2026",
    verify: "https://coursera.org/verify/3XX8P4BPO1GY",
    category: "CS Fundamentals",
    border: "#FF6B35",
  },
];

const categories = [
  "All Certifications",
  "Cloud",
  "AI",
  "Frontend",
  "CS Fundamentals",
];

const Certifications: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState("All Certifications");
  const [searchQuery, setSearchQuery] = useState("");

  const filteredCerts = useMemo(() => {
    return certifications.filter((cert) => {
      const matchesCategory =
        activeCategory === "All Certifications" ||
        cert.category === activeCategory;
      const matchesSearch =
        cert.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        cert.provider.toLowerCase().includes(searchQuery.toLowerCase());
      return matchesCategory && matchesSearch;
    });
  }, [activeCategory, searchQuery]);

  return (
    <div className="relative py-24 bg-background/50 overflow-hidden">
      {/* Background patterns */}
      <div className="absolute inset-0 z-0 opacity-10 pointer-events-none">
        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-primary/20 blur-[120px] rounded-full" />
        <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-deep-purple/20 blur-[120px] rounded-full" />
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-5xl font-bold mb-4 tracking-tighter">
            ACHIEVEMENT <span className="text-deep-purple">VAULT</span>
          </h2>
          <div className="w-24 h-1 bg-deep-purple mx-auto mb-8" />

          <div className="bg-deep-purple/10 border border-deep-purple/20 p-4 rounded-xl inline-block mb-12">
            <p className="text-deep-purple font-bold tracking-widest text-sm font-orbitron">
              GOOGLE PROMPT ENGINEERING + IBM AGENTIC AI + AWS CLOUD
            </p>
          </div>
        </motion.div>

        {/* Search & Sort */}
        <div className="max-w-4xl mx-auto mb-12 flex flex-col md:flex-row gap-4 items-center">
          <div className="relative w-full">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground w-4 h-4" />
            <Input
              placeholder="Search certifications..."
              className="pl-10 bg-muted/20 border-white/5 font-jetbrains"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>
          <div className="flex gap-2 overflow-x-auto w-full md:w-auto pb-2 md:pb-0 scrollbar-hide">
            {categories.map((cat) => (
              <Button
                key={cat}
                variant={activeCategory === cat ? "default" : "outline"}
                size="sm"
                onClick={() => setActiveCategory(cat)}
                className={`whitespace-nowrap font-jetbrains text-xs ${
                  activeCategory === cat
                    ? "bg-deep-purple text-white"
                    : "border-white/5"
                }`}
              >
                {cat}
              </Button>
            ))}
          </div>
        </div>

        {/* Certificates Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          <AnimatePresence mode="popLayout">
            {filteredCerts.map((cert) => (
              <motion.div
                layout
                key={cert.id}
                initial={{ opacity: 0, scale: 0.9, y: 20 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.9, y: 20 }}
                transition={{ duration: 0.4 }}
                whileHover={{ y: -8, scale: 1.02 }}
                className="group relative h-64 cursor-pointer perspective-1000"
              >
                <div
                  className="w-full h-full rounded-xl p-6 flex flex-col justify-between bg-muted/20 border-2 transition-all duration-500 overflow-hidden"
                  style={{
                    borderColor: `${cert.border}33`,
                    boxShadow: `0 0 15px ${cert.border}11`,
                  }}
                >
                  {/* Holographic effect */}
                  <div className="absolute inset-0 bg-gradient-to-br from-white/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />

                  <div className="relative z-10">
                    <div className="flex justify-between items-start mb-4">
                      <div
                        className="w-10 h-10 rounded-lg flex items-center justify-center bg-background/50 border border-white/10"
                        style={{ color: cert.border }}
                      >
                        <Award size={20} />
                      </div>
                      <Badge
                        variant="outline"
                        className="text-[10px] font-jetbrains tracking-widest border-white/10 uppercase"
                      >
                        {cert.provider}
                      </Badge>
                    </div>

                    <h3 className="text-sm font-bold font-orbitron line-clamp-2 leading-tight group-hover:text-primary transition-colors">
                      {cert.name}
                    </h3>
                  </div>

                  <div className="relative z-10 mt-auto">
                    <div className="flex justify-between items-end">
                      <div className="text-[10px] font-jetbrains text-muted-foreground uppercase">
                        {cert.date}
                      </div>
                      <Button
                        variant="link"
                        size="sm"
                        className="p-0 h-auto text-deep-purple text-[10px] uppercase font-bold tracking-widest flex items-center gap-1"
                        asChild
                      >
                        <a
                          href={cert.verify}
                          target="_blank"
                          rel="noopener noreferrer"
                        >
                          VERIFY <ArrowUpRight size={10} />
                        </a>
                      </Button>
                    </div>
                  </div>

                  {/* Highlight Glow */}
                  {cert.highlight && (
                    <div
                      className="absolute -top-12 -right-12 w-24 h-24 blur-[30px] opacity-20 group-hover:opacity-50 transition-opacity"
                      style={{ backgroundColor: cert.border }}
                    />
                  )}
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>

        {/* Empty state */}
        {filteredCerts.length === 0 && (
          <div className="text-center py-24 text-muted-foreground font-jetbrains">
            NO CERTIFICATIONS FOUND_
          </div>
        )}

        {/* Stats Display */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          className="mt-24 grid grid-cols-2 md:grid-cols-4 gap-8 border-t border-white/5 pt-12 text-center"
        >
          <div>
            <div className="text-3xl font-bold font-orbitron text-primary">
              20
            </div>
            <div className="text-xs uppercase tracking-widest text-muted-foreground mt-2">
              Verified Credentials
            </div>
          </div>
          <div>
            <div className="text-3xl font-bold font-orbitron text-secondary">
              70 DAYS
            </div>
            <div className="text-xs uppercase tracking-widest text-muted-foreground mt-2">
              Earned Duration
            </div>
          </div>
          <div>
            <div className="text-3xl font-bold font-orbitron text-accent">
              7+
            </div>
            <div className="text-xs uppercase tracking-widest text-muted-foreground mt-2">
              Top Providers
            </div>
          </div>
          <div>
            <div className="text-3xl font-bold font-orbitron text-deep-purple">
              RARE
            </div>
            <div className="text-xs uppercase tracking-widest text-muted-foreground mt-2">
              Combination AI/Cloud
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default Certifications;
