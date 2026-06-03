import { useState, useEffect } from 'react';
import { Menu, X, Home } from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Beranda', path: '/' },
    { name: 'Tipe Rumah', path: '/tipe-rumah' },
    { name: 'Tour 3D', path: '/tour-3d' },
    { name: 'Site Plan', path: '/site-plan' },
    { name: 'KPR', path: '/kpr' },
    { name: 'Galeri', path: '/galeri' },
  ];

  return (
    <nav className={`fixed w-full z-50 transition-all duration-300 border-b ${isScrolled ? 'bg-white/95 backdrop-blur-md shadow-md py-3 border-gray-100' : 'bg-black/30 backdrop-blur-md py-5 border-white/10'}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center">
          
          {/* Logo */}
          <Link to="/" className="flex items-center gap-3 group">
            <div className="bg-gradient-to-br from-primary to-accent p-2 rounded-xl text-white shadow-md group-hover:scale-105 transition-transform">
              <Home size={24} />
            </div>
            <div className="flex flex-col">
              <span className={`font-heading font-bold text-xl leading-tight ${isScrolled ? 'text-slate-800' : 'text-white'}`}>
                Pesona Kaliwungu
              </span>
              <span className={`text-[10px] font-bold tracking-widest uppercase ${isScrolled ? 'text-primary' : 'text-white/80'}`}>
                Kendal
              </span>
            </div>
          </Link>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center gap-8">
            <div className="flex gap-6">
              {navLinks.map((link) => {
                const isActive = location.pathname === link.path;
                return (
                  <Link 
                    key={link.name} 
                    to={link.path} 
                    className={`text-sm font-semibold transition-colors relative ${
                      isScrolled 
                        ? isActive ? 'text-primary' : 'text-slate-600 hover:text-primary'
                        : isActive ? 'text-accent' : 'text-white/80 hover:text-white'
                    }`}
                  >
                    {link.name}
                    {isActive && (
                      <motion.div 
                        layoutId="navIndicator"
                        className={`absolute -bottom-2 left-0 right-0 h-0.5 rounded-full ${isScrolled ? 'bg-primary' : 'bg-accent'}`} 
                      />
                    )}
                  </Link>
                );
              })}
            </div>
            
            <Link to="/kontak" className="btn-accent px-6 py-2.5">
              Hubungi Kami
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden flex items-center">
            <button 
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className={`${isScrolled ? 'text-slate-800' : 'text-white'} p-2 rounded-lg hover:bg-black/5 transition-colors`}
              aria-label="Toggle menu"
            >
              {mobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
            </button>
          </div>

        </div>
      </div>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.2 }}
            className="absolute top-full left-0 right-0 bg-white shadow-xl border-t border-gray-100 md:hidden flex flex-col px-4 py-6 gap-2 origin-top"
          >
            {navLinks.map((link) => {
              const isActive = location.pathname === link.path;
              return (
                <Link 
                  key={link.name} 
                  to={link.path} 
                  onClick={() => setMobileMenuOpen(false)}
                  className={`block px-4 py-3 rounded-xl text-base font-bold transition-colors ${
                    isActive ? 'bg-primary/5 text-primary' : 'text-slate-700 hover:bg-gray-50'
                  }`}
                >
                  {link.name}
                </Link>
              );
            })}
            <div className="pt-4 mt-2 border-t border-gray-100">
              <Link 
                to="/kontak" 
                onClick={() => setMobileMenuOpen(false)}
                className="btn-accent w-full py-4 text-lg"
              >
                Hubungi Kami
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

    </nav>
  );
};

export default Navbar;
