import { useState, Suspense, useEffect, Component, useCallback } from 'react';
import type { ReactNode, ErrorInfo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Box, X, MapPin, Loader2, PlayCircle } from 'lucide-react';
import { Canvas } from '@react-three/fiber';
import VirtualTour3D, { type HotspotData } from '../three/VirtualTour3D';
import { Link } from 'react-router-dom';

const ROOM_INFO: Record<string, { title: string, desc: string, specs: string }> = {
  depan: {
    title: 'Tampak Depan',
    desc: 'Fasad minimalis modern dengan aksen warna alami dan atap pelana yang elegan.',
    specs: 'Lebar muka 6 meter, Taman depan asri, Desain minimalis.'
  },
  tamu: {
    title: 'Ruang Tamu',
    desc: 'Ruang tamu lega dengan ventilasi silang, cocok untuk keluarga.',
    specs: 'Lantai keramik, pencahayaan alami, akses dekat pintu utama.'
  },
  kamar: {
    title: 'Kamar Tidur',
    desc: 'Kamar tidur nyaman untuk istirahat keluarga.',
    specs: 'Jendela depan, sirkulasi udara baik, ruang fleksibel.'
  },
  dapur: {
    title: 'Dapur',
    desc: 'Area dapur compact dan fungsional.',
    specs: 'Dekat area servis, mudah diakses dari ruang utama.'
  },
  mandi: {
    title: 'Kamar Mandi',
    desc: 'Kamar mandi sederhana dengan layout efisien.',
    specs: 'Area basah compact, mudah dibersihkan.'
  }
};

interface ErrorBoundaryProps {
  children: ReactNode;
  fallback: ReactNode;
}

interface ErrorBoundaryState {
  hasError: boolean;
}

class ModelErrorBoundary extends Component<ErrorBoundaryProps, ErrorBoundaryState> {
  public state: ErrorBoundaryState = { hasError: false };

  public static getDerivedStateFromError(_: Error): ErrorBoundaryState {
    return { hasError: true };
  }

  public componentDidCatch(error: Error, errorInfo: ErrorInfo) {
    console.error("3D Model Error:", error, errorInfo);
  }

  public render() {
    if (this.state.hasError) {
      return <>{this.props.fallback}</>;
    }
    return <>{this.props.children}</>;
  }
}

const VirtualTourSection = () => {
  const [activeTab, setActiveTab] = useState<keyof typeof ROOM_INFO>('depan');
  const [activeHotspot, setActiveHotspot] = useState<HotspotData | null>(null);
  const [videoError, setVideoError] = useState(false);

  // Lock body scroll when modal is open
  useEffect(() => {
    if (activeHotspot) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
      setVideoError(false);
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [activeHotspot]);

  // Escape key handler
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setActiveHotspot(null);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const handleHotspotClick = useCallback((hotspot: HotspotData) => {
    setActiveHotspot(hotspot);
    setVideoError(false);
  }, []);

  return (
    <section id="tour-3d" className="section-padding bg-slate-50 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="text-center max-w-3xl mx-auto mb-12">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-3xl md:text-4xl font-heading font-bold text-slate-800 mb-4 flex items-center justify-center gap-3"
          >
            <Box className="text-accent" /> Tour 3D Interaktif
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-slate-600 text-lg"
          >
            Jelajahi tampilan rumah minimalis Pesona Kaliwungu Indah secara interaktif dari berbagai sudut sebelum melakukan survei langsung.
          </motion.p>
        </div>

        {/* Canvas Container */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="card-base overflow-hidden relative group"
        >
          {/* Main 3D Canvas */}
          <div className="w-full h-[380px] md:h-[480px] lg:h-[560px] bg-[#87CEEB] relative">
            <ModelErrorBoundary fallback={
              <div className="absolute inset-0 flex flex-col items-center justify-center bg-slate-50 text-slate-500">
                <Box size={48} className="mb-4 text-slate-400" />
                <p className="font-medium text-lg">Model 3D belum tersedia atau gagal dimuat.</p>
                <p className="text-sm mt-2 text-slate-400">(/models/simplehouse/simplehouse.dae tidak ditemukan)</p>
              </div>
            }>
              <Suspense fallback={
                <div className="absolute inset-0 flex flex-col items-center justify-center bg-slate-50 text-slate-500">
                  <Loader2 size={48} className="animate-spin mb-4 text-primary" />
                  <p className="font-medium">Memuat model rumah...</p>
                </div>
              }>
                <Canvas dpr={[1, 2]} camera={{ position: [0, 3, 10], fov: 45 }} shadows>
                  <VirtualTour3D onHotspotClick={handleHotspotClick} isModalOpen={!!activeHotspot} />
                </Canvas>
              </Suspense>
            </ModelErrorBoundary>
          </div>

          {/* Tab Navigation Area */}
          <div className="bg-white p-6 md:p-8">
            <div className="flex overflow-x-auto gap-2 pb-4 mb-6 border-b border-gray-100 scrollbar-hide">
              {[
                { id: 'depan', label: 'Tampak Depan' },
                { id: 'tamu', label: 'Ruang Tamu' },
                { id: 'kamar', label: 'Kamar Tidur' },
                { id: 'dapur', label: 'Dapur' },
                { id: 'mandi', label: 'Kamar Mandi' }
              ].map(tab => (
                <button 
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id as keyof typeof ROOM_INFO)}
                  className={`flex-1 py-3 px-4 rounded-xl text-sm font-bold transition-all whitespace-nowrap ${activeTab === tab.id ? 'bg-primary text-white shadow-md' : 'bg-gray-100 text-slate-600 hover:bg-gray-200'}`}
                >
                  {tab.label}
                </button>
              ))}
            </div>

            {/* Tab Content Info */}
            <AnimatePresence mode="wait">
              <motion.div
                key={activeTab}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.2 }}
                className="grid grid-cols-1 md:grid-cols-2 gap-6"
              >
                <div>
                  <h4 className="text-slate-500 text-xs font-bold uppercase tracking-wider mb-2">Deskripsi Ruangan</h4>
                  <p className="text-slate-700 text-lg">{ROOM_INFO[activeTab].desc}</p>
                </div>
                <div>
                  <h4 className="text-slate-500 text-xs font-bold uppercase tracking-wider mb-2">Spesifikasi Singkat</h4>
                  <p className="text-slate-600 bg-gray-50 p-4 rounded-xl border border-gray-100">{ROOM_INFO[activeTab].specs}</p>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </motion.div>
        
        {/* Footer info & CTA */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="mt-12 text-center"
        >
          <p className="text-slate-600 mb-6">Tertarik melihat langsung ke lokasi?</p>
          <Link 
            to="/kontak" 
            className="btn-accent px-8 py-4 text-lg"
          >
            <MapPin size={20} /> Jadwalkan Kunjungan
          </Link>
        </motion.div>

      </div>

      {/* Video Modal Overlay */}
      <AnimatePresence>
        {activeHotspot && (
          <div 
            className="fixed inset-0 z-50 flex items-center justify-center p-4 md:p-6 bg-black/80 backdrop-blur-sm"
            onClick={() => setActiveHotspot(null)}
          >
            <motion.div 
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              transition={{ duration: 0.2 }}
              className="bg-slate-900 rounded-2xl w-full max-w-[900px] overflow-hidden shadow-2xl border border-white/10 flex flex-col max-h-full"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Header */}
              <div className="flex items-center justify-between p-4 md:p-5 border-b border-white/10 shrink-0">
                <h3 className="text-lg md:text-xl font-bold text-white flex items-center gap-2">
                  <PlayCircle className="text-accent w-5 h-5 md:w-6 md:h-6" /> {activeHotspot.label}
                </h3>
                <button 
                  onClick={() => setActiveHotspot(null)}
                  className="p-2 text-gray-400 hover:text-white bg-white/5 hover:bg-white/10 rounded-full transition-colors"
                  aria-label="Tutup Video"
                >
                  <X size={20} />
                </button>
              </div>
              
              {/* Video Content */}
              <div className="relative aspect-video bg-black flex flex-col items-center justify-center w-full shrink-0">
                {!videoError ? (
                  <video 
                    controls 
                    playsInline 
                    preload="metadata"
                    className="w-full h-full object-contain"
                    src={activeHotspot.videoUrl}
                    onError={() => setVideoError(true)}
                  />
                ) : (
                  <div className="text-center px-6">
                    <p className="text-gray-400 font-medium text-base md:text-lg">
                      Video room tour untuk area ini belum tersedia.
                    </p>
                    <p className="text-gray-600 text-xs md:text-sm mt-2 font-mono bg-white/5 inline-block px-3 py-1 rounded break-all">
                      {activeHotspot.videoUrl}
                    </p>
                  </div>
                )}
              </div>

              {/* Description */}
              <div className="p-4 md:p-6 bg-slate-800 overflow-y-auto">
                <p className="text-gray-300 leading-relaxed text-sm md:text-base">
                  {activeHotspot.description}
                </p>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
};

export default VirtualTourSection;
