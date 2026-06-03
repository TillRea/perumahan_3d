import { motion } from 'framer-motion';
import { ArrowRight, MapPin } from 'lucide-react';
import { PROPERTY_INFO } from '../../constants/constants';

const HERO_BG = "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?ixlib=rb-4.0.3&auto=format&fit=crop&w=2000&q=80";

const HeroSection = () => {
  return (
    <section className="relative h-screen min-h-[600px] flex items-center justify-center">
      {/* Background Image with Parallax feel */}
      <div className="absolute inset-0 z-0 overflow-hidden">
        <img 
          src={HERO_BG} 
          alt="Pesona Kaliwungu Indah Hero" 
          className="w-full h-full object-cover object-center"
        />
        {/* Gradient Overlay for better text readability */}
        <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/50 to-transparent"></div>
        <div className="absolute inset-0 bg-primary/10 mix-blend-multiply"></div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full pt-20">
        <div className="max-w-2xl">
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 backdrop-blur-md border border-white/20 text-white/90 font-medium text-sm mb-6 shadow-sm"
          >
            <MapPin size={16} className="text-accent" />
            <span>{PROPERTY_INFO.location}</span>
          </motion.div>

          <motion.h1 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-4xl md:text-5xl lg:text-7xl font-bold text-white leading-tight mb-6 font-heading"
          >
            Hunian Minimalis <br />
            <span className="text-accent italic font-semibold">Modern & Strategis</span>
          </motion.h1>

          <motion.p 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="text-lg md:text-xl text-gray-200 mb-10 max-w-xl leading-relaxed"
          >
            {PROPERTY_INFO.tagline}. Temukan harmoni kehidupan dalam hunian asri dengan fasilitas lengkap dan akses transportasi yang mudah.
          </motion.p>

          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="flex flex-col sm:flex-row gap-4"
          >
            <a href="#katalog" className="btn-accent px-8 py-4 text-lg">
              Lihat Tipe Rumah
            </a>
            <a href="#tour-3d" className="btn-base bg-white/10 hover:bg-white/20 border border-white/30 text-white px-8 py-4 text-lg rounded-xl backdrop-blur-sm">
              Mulai Tour 3D <ArrowRight size={20} />
            </a>
          </motion.div>
        </div>
      </div>

      {/* Floating Stats Bar */}
      <motion.div 
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.8 }}
        className="absolute bottom-0 left-0 right-0 z-20"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-white/90 backdrop-blur-xl transform translate-y-1/2 rounded-2xl shadow-2xl border border-white/50 p-6 md:p-8 flex flex-wrap justify-between items-center gap-6 md:gap-0">
            <div className="flex-1 text-center md:border-r border-gray-200 px-4">
              <h3 className="text-3xl font-heading font-bold text-primary mb-1">48</h3>
              <p className="text-slate-500 font-medium text-sm tracking-wide uppercase">Total Unit</p>
            </div>
            <div className="flex-1 text-center md:border-r border-gray-200 px-4">
              <h3 className="text-3xl font-heading font-bold text-primary mb-1">2</h3>
              <p className="text-slate-500 font-medium text-sm tracking-wide uppercase">Pilihan Tipe</p>
            </div>
            <div className="flex-1 text-center md:border-r border-gray-200 px-4">
              <h3 className="text-3xl font-heading font-bold text-primary mb-1">5</h3>
              <p className="text-slate-500 font-medium text-sm tracking-wide uppercase">Fasilitas Utama</p>
            </div>
            <div className="flex-1 text-center px-4">
              <h3 className="text-3xl font-heading font-bold text-primary mb-1">24/7</h3>
              <p className="text-slate-500 font-medium text-sm tracking-wide uppercase">Keamanan</p>
            </div>
          </div>
        </div>
      </motion.div>
    </section>
  );
};

export default HeroSection;
