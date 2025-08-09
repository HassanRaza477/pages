'use client'

import { useState, useEffect } from 'react';
import { Menu, X, ShoppingCart, User, ChevronDown } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export default function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [isFeaturesOpen, setIsFeaturesOpen] = useState(false);

  const toggleMenu = () => setIsMenuOpen(!isMenuOpen);

  // Handle scroll effect
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Smooth scroll function
  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
      setIsMenuOpen(false);
      setIsFeaturesOpen(false);
    }
  };

  const features = [
    { name: "Health Tracking", href: "#health" },
    { name: "Sleep Analysis", href: "#sleep" },
    { name: "Workout Plans", href: "#workouts" },
    { name: "Nutrition Guide", href: "#nutrition" },
  ];

  return (
    <header 
      className={`fixed top-0 w-full z-50 backdrop-blur-md transition-all duration-300 ${
        isScrolled 
          ? 'bg-gradient-to-r from-gray-900 via-purple-900 to-gray-900 shadow-xl py-3' 
          : 'bg-gradient-to-r from-gray-900 via-purple-900/80 to-gray-900 py-5'
      }`}
    >
      <div className="max-w-7xl mx-auto flex items-center justify-between px-4 sm:px-6 lg:px-8">
        {/* Logo */}
        <div className="flex items-center space-x-3">
          <div className="bg-gradient-to-r from-blue-600 to-purple-500 w-10 h-10 rounded-lg flex items-center justify-center">
            <div className="w-3 h-3 bg-white rounded-full mr-1"></div>
            <div className="w-2 h-2 bg-white rounded-full"></div>
          </div>
          <h1 className="text-2xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-blue-400 to-purple-400">
            HealthTrack
          </h1>
        </div>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center space-x-8 text-base font-medium">
          <div className="relative">
            <button 
              onClick={() => setIsFeaturesOpen(!isFeaturesOpen)}
              className="flex items-center text-gray-200 hover:text-white transition"
            >
              Features
              <ChevronDown className={`ml-1 h-4 w-4 transition-transform ${isFeaturesOpen ? 'rotate-180' : ''}`} />
            </button>
            
            <AnimatePresence>
              {isFeaturesOpen && (
                <motion.div
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  className="absolute left-0 top-full mt-2 w-56 bg-gray-800 rounded-lg shadow-xl border border-gray-700 overflow-hidden z-50"
                >
                  {features.map((feature) => (
                    <a
                      key={feature.name}
                      href={feature.href}
                      onClick={() => scrollToSection(feature.href.slice(1))}
                      className="block px-4 py-3 text-gray-300 hover:bg-gray-700 hover:text-white transition"
                    >
                      {feature.name}
                    </a>
                  ))}
                </motion.div>
              )}
            </AnimatePresence>
          </div>
          
          <a 
            href="#testimonials" 
            onClick={() => scrollToSection('testimonials')}
            className="text-gray-200 hover:text-white transition"
          >
            Reviews
          </a>
          <a 
            href="#pricing" 
            onClick={() => scrollToSection('pricing')}
            className="text-gray-200 hover:text-white transition"
          >
            Pricing
          </a>
          <a 
            href="#faq" 
            onClick={() => scrollToSection('faq')}
            className="text-gray-200 hover:text-white transition"
          >
            FAQ
          </a>
        </nav>

        {/* Action Buttons */}
        <div className="hidden md:flex items-center space-x-4">
          <button className="p-2 rounded-full text-gray-300 hover:bg-gray-800 hover:text-white transition">
            <User className="h-5 w-5" />
          </button>
          <button className="p-2 rounded-full text-gray-300 hover:bg-gray-800 hover:text-white transition">
            <ShoppingCart className="h-5 w-5" />
          </button>
          <button 
            className="px-4 py-2 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-lg hover:from-blue-700 hover:to-purple-700 transition-all shadow-lg shadow-blue-900/30"
            onClick={() => scrollToSection('pricing')}
          >
            Get Started
          </button>
        </div>

        {/* Hamburger */}
        <button
          className="md:hidden text-gray-300 hover:text-white transition"
          onClick={toggleMenu}
          aria-label="Toggle Menu"
        >
          {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>

      {/* Mobile Nav Links */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="md:hidden overflow-hidden bg-gradient-to-b from-gray-900 to-gray-800 border-t border-gray-800"
          >
            <div className="px-6 py-5 space-y-4">
              <div className="mb-4">
                <button 
                  onClick={() => setIsFeaturesOpen(!isFeaturesOpen)}
                  className="flex items-center text-gray-200 w-full text-left"
                >
                  <span className="text-lg font-medium">Features</span>
                  <ChevronDown className={`ml-2 h-5 w-5 transition-transform ${isFeaturesOpen ? 'rotate-180' : ''}`} />
                </button>
                
                {isFeaturesOpen && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    className="mt-2 ml-4 space-y-3 border-l border-gray-700 pl-4"
                  >
                    {features.map((feature) => (
                      <a
                        key={feature.name}
                        href={feature.href}
                        onClick={() => scrollToSection(feature.href.slice(1))}
                        className="block text-gray-300 hover:text-white transition"
                      >
                        {feature.name}
                      </a>
                    ))}
                  </motion.div>
                )}
              </div>
              
              <a 
                href="#testimonials" 
                onClick={() => scrollToSection('testimonials')}
                className="block text-lg font-medium text-gray-200 hover:text-white"
              >
                Reviews
              </a>
              <a 
                href="#pricing" 
                onClick={() => scrollToSection('pricing')}
                className="block text-lg font-medium text-gray-200 hover:text-white"
              >
                Pricing
              </a>
              <a 
                href="#faq" 
                onClick={() => scrollToSection('faq')}
                className="block text-lg font-medium text-gray-200 hover:text-white"
              >
                FAQ
              </a>
              
              <div className="pt-4 flex space-x-4">
                <button className="flex-1 py-2 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-lg shadow-lg shadow-blue-900/30">
                  Sign In
                </button>
                <button className="flex-1 py-2 bg-gray-800 text-white rounded-lg border border-gray-700">
                  Cart
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}