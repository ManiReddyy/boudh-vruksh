import { useState, useEffect } from 'react';
import { Menu, X, Rocket } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 30);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', href: '#home' },
    { name: 'About', href: '#about' },
    { name: 'Programs', href: '#programs' },
    { name: 'Contact', href: '#contact' },
  ];

  return (
    <nav
      className={`fixed w-full z-50 transition-all duration-500 ${
        isScrolled
          ? 'py-3'
          : 'bg-transparent border-transparent py-6'
      }`}
    >
      {/* Floating Pill Nav Container */}
      <div className={`mx-auto transition-all duration-500 ${isScrolled ? 'container px-4 md:px-8' : 'container px-6 md:px-12'}`}>
        <div className={`flex justify-between items-center transition-all duration-500 ${
          isScrolled 
            ? 'glass-card px-6 py-3 shadow-[0_8px_30px_rgb(0,0,0,0.08)] bg-white/80' 
            : ''
        }`}>
          {/* Logo */}
          <a href="#home" className="flex items-center gap-3 group">
            <img src="/logo.png" alt="Boudh Vruksh Logo" className="w-14 h-14 object-contain group-hover:scale-105 transition-transform drop-shadow-sm" />
            <div>
              <span className="font-outfit font-bold text-lg leading-tight block text-slate-900 group-hover:text-blue-600 transition-colors">
                Boudh Vruksh
              </span>
              <span className="text-[10px] font-inter text-slate-500 font-medium tracking-wide">THE PLAY SCHOOL</span>
            </div>
          </a>

          {/* Desktop Nav */}
          <div className="hidden lg:flex items-center gap-8">
            <ul className="flex items-center gap-8 bg-slate-50/50 backdrop-blur-sm px-6 py-2 rounded-full border border-slate-200/50">
              {navLinks.map((link) => (
                <li key={link.name}>
                  <a
                    href={link.href}
                    className="text-sm font-outfit font-semibold text-slate-600 hover:text-blue-600 transition-colors"
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
            
            <a
              href="#contact"
              className="btn-modern bg-slate-900 hover:bg-blue-600 text-white px-6 py-2.5 text-sm flex items-center gap-2 shadow-md hover:shadow-lg hover:-translate-y-0.5"
            >
              Enroll Now <Rocket size={14} />
            </a>
          </div>

          {/* Mobile Menu Toggle */}
          <button
            className="lg:hidden text-slate-900 p-2 bg-slate-100 rounded-xl"
            onClick={() => setMobileMenuOpen(true)}
          >
            <Menu size={20} strokeWidth={2.5} />
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-slate-900/40 backdrop-blur-sm z-50 p-4"
            onClick={() => setMobileMenuOpen(false)}
          >
            <motion.div 
              initial={{ scale: 0.95, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.95, opacity: 0, y: 20 }}
              transition={{ type: 'spring', damping: 25, stiffness: 300 }}
              className="bg-white rounded-3xl shadow-2xl overflow-hidden"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="p-6 flex justify-between items-center border-b border-slate-100">
                <span className="font-outfit font-bold text-xl text-slate-900">Menu</span>
                <button onClick={() => setMobileMenuOpen(false)} className="bg-slate-100 p-2 rounded-full text-slate-600">
                  <X size={20} strokeWidth={2.5} />
                </button>
              </div>
              <div className="flex flex-col p-6 gap-2">
                {navLinks.map((link, i) => (
                  <motion.a
                    key={link.name}
                    href={link.href}
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.05 }}
                    onClick={() => setMobileMenuOpen(false)}
                    className="font-outfit font-bold text-2xl text-slate-800 hover:text-blue-600 hover:bg-blue-50 p-4 rounded-2xl transition-colors"
                  >
                    {link.name}
                  </motion.a>
                ))}
                <a
                  href="#contact"
                  onClick={() => setMobileMenuOpen(false)}
                  className="mt-6 bg-blue-600 text-white text-center px-6 py-4 rounded-xl font-outfit font-bold text-lg shadow-lg shadow-blue-200"
                >
                  Schedule Visit
                </a>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
