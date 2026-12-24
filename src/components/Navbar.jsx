import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import logo from '../assets/images/chlogo-trimmed.png';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrollDir, setScrollDir] = useState('up');
  const location = useLocation();

  const navLinks = [
    { name: 'Home', to: '/' },
    { name: 'Services', to: '/services' },
    { name: 'About', to: '/about' },
    { name: 'Portfolio', to: '/portfolio' },
    { name: 'Contact', to: '/contact' },
    { name: 'Blog', to: '/blog' },
  ];

  // Detect scroll direction
  useEffect(() => {
    let lastScrollY = window.scrollY;

    const updateScrollDir = () => {
      const currentScrollY = window.scrollY;
      if (currentScrollY > lastScrollY && currentScrollY > 100) {
        setScrollDir('down');
      } else if (currentScrollY < lastScrollY) {
        setScrollDir('up');
      }
      lastScrollY = currentScrollY;
    };

    window.addEventListener('scroll', updateScrollDir);
    return () => window.removeEventListener('scroll', updateScrollDir);
  }, []);

  return (
    <>
      {/* Sticky Header */}
      {!isOpen && (
        <motion.nav
          initial={{ y: 0 }}
          animate={{ y: scrollDir === 'down' ? '-100%' : '0%' }}
          transition={{ duration: 0.4, ease: 'easeInOut' }}
          className={`fixed top-3 left-3 right-3 z-50 mx-auto max-w-7xl rounded-2xl border border-slate-200/70 bg-white text-[#1E293B] shadow-lg shadow-slate-900/5 backdrop-blur-md transition-all duration-300 ${
            scrollDir === 'up' ? 'opacity-100' : 'opacity-0 pointer-events-none'
          }`}
        >
          <div className="flex justify-between items-center px-4 py-2.5">
            <Link to="/">
              <img src={logo} alt="Cloudhouse" className="h-12 md:h-14 w-auto" onContextMenu={(e) => e.preventDefault()} draggable="false" />
            </Link>

            {/* Desktop Links */}
            <div className="hidden lg:flex items-center gap-6 text-[15px] font-medium">
              {navLinks.map((link) => (
                <Link
                  key={link.to}
                  to={link.to}
                  className={`hover:text-brand transition-colors ${
                    location.pathname === link.to ? `text-brand font-semibold` : ''
                  }`}
                >
                  {link.name}
                </Link>
              ))}

              {/* Big Button */}
              <Link
                to="/partnerpage"
                className={`ml-6 px-6 py-3 rounded-xl font-semibold transition-all border border-white/25 bg-gradient-to-b from-[#4A26A0] to-[#2B1266] text-white shadow-lg shadow-brand/40 hover:-translate-y-0.5`}
              >
                Become a Partner
              </Link>
            </div>

            {/* Hamburger / X button */}
            <button
              className="lg:hidden text-3xl"
              aria-label="Open menu"
              onClick={() => setIsOpen(!isOpen)}
            >
              {isOpen ? '✕' : '☰'}
            </button>
          </div>
        </motion.nav>
      )}

      {/* Mobile Slide-in Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ duration: 0.3 }}
            className={`fixed top-0 right-0 h-full w-3/4 bg-black text-white z-50 p-6 lg:hidden shadow-lg`}
          >
            <button
              className="text-2xl mb-6"
              onClick={() => setIsOpen(false)}
            >
              ✕
            </button>

            <div className="flex flex-col gap-6 text-lg">
              {navLinks.map((link) => (
                <Link
                  key={link.to}
                  to={link.to}
                  onClick={() => setIsOpen(false)}
                  className={`hover:text-brand ${
                    location.pathname === link.to ? `text-brand font-semibold` : ''
                  }`}
                >
                  {link.name}
                </Link>
              ))}

              {/* Big Button (mobile) */}
              <Link
                to="/partnerpage"
                onClick={() => setIsOpen(false)}
                className={`mt-6 px-6 py-3 rounded-xl text-white font-semibold text-center transition-all bg-brand`}
              >
                Become a Partner
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default Navbar;
