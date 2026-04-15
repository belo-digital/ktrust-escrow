import React, { useEffect, useState } from 'react';
import { ShieldCheck, Menu, X } from 'lucide-react';
import { Button } from './ui/Button';
import { motion, AnimatePresence } from 'framer-motion';
export function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);
  const navLinks = [
  {
    name: 'How it Works',
    href: '#how-it-works'
  },
  {
    name: 'Features',
    href: '#features'
  },
  {
    name: 'Use Cases',
    href: '#use-cases'
  },
  {
    name: 'Impact',
    href: '#impact'
  },
  {
    name: 'Partners',
    href: '#partners'
  }];

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${isScrolled ? 'bg-white/90 backdrop-blur-md shadow-sm py-4' : 'bg-transparent py-6'}`}>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <div className="flex items-center gap-2">
            <div className="bg-ktrust-green p-2 rounded-lg">
              <ShieldCheck className="w-6 h-6 text-ktrust-gold" />
            </div>
            <span
              className={`text-xl font-bold tracking-tight ${isScrolled ? 'text-ktrust-green' : 'text-ktrust-green'}`}>
              
              K-Trust AI
            </span>
          </div>

          {/* Desktop Links */}
          <div className="hidden md:flex items-center gap-8">
            {navLinks.map((link) =>
            <a
              key={link.name}
              href={link.href}
              className="text-sm font-medium text-gray-600 hover:text-ktrust-green transition-colors">
              
                {link.name}
              </a>
            )}
            <Button variant="primary" size="sm">
              Get Early Access
            </Button>
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden">
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="text-ktrust-green p-2">
              
              {isMobileMenuOpen ? <X /> : <Menu />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen &&
        <motion.div
          initial={{
            opacity: 0,
            height: 0
          }}
          animate={{
            opacity: 1,
            height: 'auto'
          }}
          exit={{
            opacity: 0,
            height: 0
          }}
          className="md:hidden bg-white border-t border-gray-100 overflow-hidden">
          
            <div className="px-4 py-6 space-y-4">
              {navLinks.map((link) =>
            <a
              key={link.name}
              href={link.href}
              className="block text-base font-medium text-gray-700 hover:text-ktrust-green"
              onClick={() => setIsMobileMenuOpen(false)}>
              
                  {link.name}
                </a>
            )}
              <Button fullWidth variant="primary">
                Get Early Access
              </Button>
            </div>
          </motion.div>
        }
      </AnimatePresence>
    </nav>);

}