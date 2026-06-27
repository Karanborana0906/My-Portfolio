import { useState, useEffect } from 'react';
import { NavLink } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { FiMenu, FiX } from 'react-icons/fi';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  const links = [
    { name: 'Home', path: '/' },
    { name: 'About', path: '/about' },
    { name: 'Projects', path: '/projects' },
    { name: 'Skills', path: '/skills' },
    { name: 'Contact', path: '/contact' },
  ];

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 px-4 py-4 md:py-6 flex justify-center pointer-events-none">
      <div 
        className={`pointer-events-auto w-full max-w-5xl transition-all duration-500 rounded-full px-6 py-3 flex justify-between items-center ${
          scrolled ? 'dark-glass-nav' : 'bg-transparent'
        }`}
      >
        {/* Left: Logo */}
        <NavLink to="/" className="text-xl font-bold tracking-tight text-white group flex items-center gap-1">
          Karan<span className="text-cyan-500 group-hover:text-glow transition-colors duration-300">.dev</span>
        </NavLink>

        {/* Center: Links (Desktop) */}
        <div className="hidden md:flex space-x-1 items-center bg-white/[0.03] backdrop-blur-md border border-white/[0.05] rounded-full px-2 py-1 shadow-sm">
          {links.map((link) => (
            <NavLink
              key={link.name}
              to={link.path}
              className={({ isActive }) =>
                `text-sm font-medium px-5 py-2 rounded-full transition-all relative ${
                  isActive ? 'text-white' : 'text-slate-400 hover:text-white hover:bg-white/[0.05]'
                }`
              }
            >
              {({ isActive }) => (
                <>
                  {isActive && (
                    <motion.div
                      layoutId="nav-pill"
                      className="absolute inset-0 bg-white/10 rounded-full -z-10 border border-white/10 shadow-[0_0_15px_rgba(255,255,255,0.05)]"
                      transition={{ type: 'spring', stiffness: 300, damping: 30 }}
                    />
                  )}
                  <span className="relative z-10">{link.name}</span>
                </>
              )}
            </NavLink>
          ))}
        </div>

        {/* Right: CTA */}
        <div className="hidden md:flex items-center">
          <NavLink 
            to="/contact"
            className="flex items-center gap-2 px-5 py-2 bg-white text-black text-sm font-bold rounded-full hover:bg-slate-200 transition-colors shadow-[0_0_20px_rgba(255,255,255,0.15)]"
          >
            Hire Me
          </NavLink>
        </div>

        {/* Mobile Toggle */}
        <div className="md:hidden flex items-center">
          <button
            className="text-white text-2xl focus:outline-none p-2 bg-white/[0.05] rounded-full backdrop-blur-sm border border-white/10"
            onClick={() => setIsOpen(!isOpen)}
          >
            {isOpen ? <FiX /> : <FiMenu />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -20, scale: 0.95 }}
            transition={{ duration: 0.2 }}
            className="absolute top-24 left-4 right-4 bg-[#0a0a0a]/95 backdrop-blur-3xl border border-white/10 p-6 rounded-3xl md:hidden pointer-events-auto shadow-2xl"
          >
            <div className="flex flex-col space-y-4">
              {links.map((link) => (
                <NavLink
                  key={link.name}
                  to={link.path}
                  onClick={() => setIsOpen(false)}
                  className={({ isActive }) =>
                    `text-lg font-medium px-4 py-3 rounded-2xl transition-all ${
                      isActive ? 'bg-white/10 text-white border border-white/5' : 'text-slate-400 hover:bg-white/5 hover:text-white'
                    }`
                  }
                >
                  {link.name}
                </NavLink>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

export default Navbar;
