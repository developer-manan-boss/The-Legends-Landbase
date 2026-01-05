import React, { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link, useLocation } from 'react-router-dom';

const Navbar: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileOpen, setIsMobileOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'Expertise', path: '/expertise' },
    { name: 'Collection', path: '/collection' },
    { name: 'Locations', path: '/locations' },
    { name: 'Legacy', path: '/legacy' },
  ];

  const isActive = (path: string) => {
    if (path === '/' && location.pathname !== '/') return false;
    return location.pathname.startsWith(path);
  };

  return (
    <>
      <nav 
        className={`fixed top-0 left-0 w-full z-50 transition-all duration-500 border-b ${
          isScrolled || isMobileOpen
            ? 'bg-obsidian/90 backdrop-blur-xl border-white/10 py-4 shadow-2xl' 
            : 'bg-transparent border-transparent py-8'
        }`}
      >
        <div className="container mx-auto px-6 md:px-12 flex justify-between items-center">
          {/* Logo */}
          <Link to="/" className="font-serif text-lg md:text-xl tracking-[0.2em] text-white font-bold uppercase relative z-50">
            THE LEGENDS <span className="text-gold">LAND BASE</span>
          </Link>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center space-x-12">
            {navLinks.map((link) => (
              <Link 
                key={link.name} 
                to={link.path}
                className={`text-xs uppercase tracking-[0.2em] transition-colors relative group font-medium ${isActive(link.path) ? 'text-gold' : 'text-text-secondary hover:text-gold'}`}
              >
                {link.name}
                <span className={`absolute -bottom-2 left-1/2 h-[1px] bg-gold transition-all duration-300 ${isActive(link.path) ? 'w-full left-0' : 'w-0 group-hover:w-full group-hover:left-0'}`}></span>
              </Link>
            ))}
            <Link 
              to="/contact"
              className="text-xs uppercase tracking-[0.2em] text-white border border-white/20 px-8 py-3 rounded-sm hover:border-gold hover:text-gold transition-all bg-white/5 hover:bg-gold/5"
            >
              Inquire
            </Link>
          </div>

          {/* Mobile Toggle */}
          <button 
            className="md:hidden text-white relative z-50"
            onClick={() => setIsMobileOpen(!isMobileOpen)}
          >
            {isMobileOpen ? <X className="w-8 h-8" /> : <Menu className="w-8 h-8" />}
          </button>
        </div>
      </nav>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {isMobileOpen && (
          <motion.div 
            initial={{ opacity: 0, x: '100%' }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: '100%' }}
            transition={{ type: "tween", duration: 0.4, ease: "circOut" }}
            className="fixed inset-0 z-[40] bg-obsidian flex flex-col items-center justify-center space-y-8 border-l border-white/10"
          >
            {navLinks.map((link) => (
              <Link 
                key={link.name}
                to={link.path}
                onClick={() => setIsMobileOpen(false)}
                className={`font-serif text-3xl transition-colors ${isActive(link.path) ? 'text-gold' : 'text-white hover:text-gold'}`}
              >
                {link.name}
              </Link>
            ))}
            <Link 
              to="/contact"
              onClick={() => setIsMobileOpen(false)}
              className="mt-8 px-12 py-4 bg-gold text-obsidian font-bold tracking-widest uppercase border border-gold hover:bg-transparent hover:text-gold transition-all"
            >
              Start Your Legacy
            </Link>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default Navbar;