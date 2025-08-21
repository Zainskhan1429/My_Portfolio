import React, { useContext } from 'react';
import { CursorContext } from '../context/CursorContext';
import { NavLink } from 'react-router-dom';
import { createPageUrl } from '../utils';

const navLinks = [
  { name: 'Home', path: createPageUrl('home') },
  { name: 'About', path: createPageUrl('about') },
  { name: 'Projects', path: createPageUrl('projects') },
  { name: 'Contact', path: createPageUrl('contact') },
];

const Header = () => {
  const { textEnter, textLeave } = useContext(CursorContext);
  return (
    <header className="bg-gray-800/50 backdrop-blur-sm sticky top-0 z-40 w-full border-b border-gray-700">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <div className="flex-shrink-0">
            <NavLink to={createPageUrl('home')} onMouseEnter={textEnter} onMouseLeave={textLeave} className="text-2xl font-bold text-white hover:text-blue-400 transition-colors">
              Mudassir
            </NavLink>
          </div>
          <nav className="hidden md:flex md:items-center md:space-x-8">
            {navLinks.map((link) => (
              <NavLink
                key={link.name}
                to={link.path}
                onMouseEnter={textEnter}
                onMouseLeave={textLeave}
                className={({ isActive }) =>
                  `text-lg font-medium transition-colors ${isActive ? 'text-blue-400' : 'text-gray-300 hover:text-blue-400'}`
                }
              >
                {link.name}
              </NavLink>
            ))}
          </nav>
        </div>
      </div>
    </header>
  );
};

export default Header;
