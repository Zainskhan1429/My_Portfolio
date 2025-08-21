import React from 'react';
import { Github, Linkedin, Twitter } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-gray-800/50 border-t border-gray-700 py-8">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center text-gray-400">
        <div className="flex justify-center space-x-6 mb-4">
          <a href="https://github.com/Zainskhan1429" target="_blank" rel="noopener noreferrer" className="hover:text-blue-400 transition-colors">
            <Github className="w-6 h-6" />
          </a>
                    <a href="https://www.linkedin.com/in/mudassir-alladatkhan-1599b434a" target="_blank" rel="noopener noreferrer" className="hover:text-blue-400 transition-colors">
            <Linkedin className="w-6 h-6" />
          </a>
                    <a href="https://x.com/Mudassir_k_017" target="_blank" rel="noopener noreferrer" className="hover:text-blue-400 transition-colors">
            <Twitter className="w-6 h-6" />
          </a>
        </div>
        <p>&copy; {new Date().getFullYear()} Mudassir Alladatkhan. All rights reserved.</p>
      </div>
    </footer>
  );
};

export default Footer;
