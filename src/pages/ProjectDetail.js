import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { allProjects } from '../data/projects';
import { Button } from '../components/ui/Button';
import { ArrowLeft, Github, ExternalLink, CheckCircle } from 'lucide-react';

export default function ProjectDetail() {
    const { slug } = useParams();
    const project = allProjects.find(p => p.slug === slug);

    if (!project) {
        return (
            <div className="min-h-screen flex items-center justify-center text-white">
                <div className="text-center">
                    <h1 className="text-4xl font-bold mb-4">Project Not Found</h1>
                    <p className="text-gray-400 mb-8">The project you're looking for doesn't exist.</p>
                    <Link to="/projects">
                        <Button>Back to Projects</Button>
                    </Link>
                </div>
            </div>
        );
    }

    const { title, description, image, tags, github, live, caseStudy } = project;

    return (
        <div className="min-h-screen py-20 text-white">
            <div className="max-w-5xl mx-auto px-6">
                <motion.div
                    initial={{ opacity: 0, y: -20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5 }}
                >
                    <Link to="/projects" className="inline-flex items-center gap-2 text-purple-400 hover:text-purple-300 transition-colors mb-8">
                        <ArrowLeft size={20} />
                        <span>Back to All Projects</span>
                    </Link>

                    <h1 className="text-4xl md:text-6xl font-bold mb-4 font-serif">{title}</h1>
                    <p className="text-xl text-gray-400 mb-8">{description}</p>

                    <div className="flex flex-wrap gap-3 mb-8">
                        {tags.map(tag => (
                            <span key={tag} className="px-3 py-1 text-sm font-medium bg-purple-500/20 text-purple-400 rounded-full">
                                {tag}
                            </span>
                        ))}
                    </div>

                    <div className="flex items-center gap-6 mb-12">
                        <a href={github} target="_blank" rel="noopener noreferrer">
                            <Button variant="outline"><Github size={20} className="mr-2" />View Code</Button>
                        </a>
                        <a href={live} target="_blank" rel="noopener noreferrer">
                            <Button><ExternalLink size={20} className="mr-2" />Live Demo</Button>
                        </a>
                    </div>

                    <motion.img 
                        src={image} 
                        alt={title} 
                        className="w-full h-auto object-cover rounded-2xl mb-12 shadow-2xl shadow-purple-500/10"
                        initial={{ opacity: 0, scale: 0.95 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.5, delay: 0.2 }}
                    />

                    <div className="grid md:grid-cols-2 gap-12">
                        <div className="bg-gray-800/50 p-8 rounded-2xl">
                            <h2 className="text-2xl font-bold mb-4 font-serif">The Problem</h2>
                            <p className="text-gray-300 leading-relaxed">{caseStudy.problem}</p>
                        </div>
                        <div className="bg-gray-800/50 p-8 rounded-2xl">
                            <h2 className="text-2xl font-bold mb-4 font-serif">The Solution</h2>
                            <p className="text-gray-300 leading-relaxed">{caseStudy.solution}</p>
                        </div>
                    </div>

                    <div className="mt-12 bg-gray-800/50 p-8 rounded-2xl">
                        <h2 className="text-2xl font-bold mb-6 font-serif">Development Process</h2>
                        <ul className="space-y-4">
                            {caseStudy.process.map((step, index) => (
                                <motion.li 
                                    key={index} 
                                    className="flex items-start gap-4"
                                    initial={{ opacity: 0, x: -20 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    transition={{ duration: 0.5, delay: 0.2 + index * 0.1 }}
                                >
                                    <CheckCircle className="w-6 h-6 text-purple-400 mt-1 flex-shrink-0" />
                                    <span className="text-gray-300">{step}</span>
                                </motion.li>
                            ))}
                        </ul>
                    </div>

                    <div className="mt-12 bg-purple-900/20 border border-purple-500/30 p-8 rounded-2xl text-center">
                        <h2 className="text-2xl font-bold mb-4 font-serif">Results</h2>
                        <p className="text-xl text-purple-300 leading-relaxed">{caseStudy.results}</p>
                    </div>
                </motion.div>
            </div>
        </div>
    );
}
