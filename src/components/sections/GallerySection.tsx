import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ChevronLeft, ChevronRight, ImageIcon } from 'lucide-react';

export type GalleryCategory = "all" | "eksterior" | "interior" | "lingkungan";

export type GalleryItem = {
  id: number;
  title: string;
  category: Exclude<GalleryCategory, "all">;
  imageUrl: string;
  description: string;
};

const GALLERY_DATA: GalleryItem[] = [
  {
    id: 1,
    title: "Fasad Depan Minimalis",
    category: "eksterior",
    imageUrl: "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1200&q=80",
    description: "Tampilan depan rumah dengan desain modern minimalis, atap pelana, dan paduan warna natural."
  },
  {
    id: 2,
    title: "Desain Fasad Modern",
    category: "eksterior",
    imageUrl: "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=1200&q=80",
    description: "Aksen batu alam dan pencahayaan hangat memberikan kesan mewah pada eksterior rumah."
  },
  {
    id: 3,
    title: "Ruang Tamu Terbuka",
    category: "interior",
    imageUrl: "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1200&q=80",
    description: "Ruang tamu lega dengan konsep open space yang menyatu dengan area makan keluarga."
  },
  {
    id: 4,
    title: "Kamar Tidur Utama",
    category: "interior",
    imageUrl: "https://images.unsplash.com/photo-1616594039964-ae9021a400a0?auto=format&fit=crop&w=1200&q=80",
    description: "Kamar tidur utama dengan pencahayaan alami optimal dan sirkulasi udara yang baik."
  },
  {
    id: 5,
    title: "Dapur Fungsional",
    category: "interior",
    imageUrl: "https://images.unsplash.com/photo-1556910103-1c02745aae4d?auto=format&fit=crop&w=1200&q=80",
    description: "Desain dapur compact yang efisien dan elegan, memaksimalkan penggunaan ruang."
  },
  {
    id: 6,
    title: "Kamar Mandi Modern",
    category: "interior",
    imageUrl: "https://images.unsplash.com/photo-1584622650111-993a426fbf0a?auto=format&fit=crop&w=1200&q=80",
    description: "Kamar mandi bersih dengan perlengkapan sanitasi berkualitas dan tata letak efisien."
  },
  {
    id: 7,
    title: "Lingkungan Perumahan",
    category: "lingkungan",
    imageUrl: "https://images.unsplash.com/photo-1564013799919-ab600027ffc6?auto=format&fit=crop&w=1200&q=80",
    description: "Suasana jalan lingkungan perumahan yang asri, tertata rapi, dan bebas banjir."
  },
  {
    id: 8,
    title: "Area Terbuka Hijau",
    category: "lingkungan",
    imageUrl: "https://images.unsplash.com/photo-1574362848149-11496d93a7c7?auto=format&fit=crop&w=1200&q=80",
    description: "Taman hijau dan fasilitas area bermain yang aman untuk anak-anak."
  }
];

const GallerySection = () => {
  const [activeFilter, setActiveFilter] = useState<GalleryCategory>('all');
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  // Filter items based on activeFilter
  const filteredItems = GALLERY_DATA.filter(
    item => activeFilter === 'all' || item.category === activeFilter
  );

  // Manage body scroll lock
  useEffect(() => {
    if (lightboxIndex !== null) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [lightboxIndex]);

  // Handle ESC key
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && lightboxIndex !== null) {
        setLightboxIndex(null);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [lightboxIndex]);

  const openLightbox = (index: number) => {
    setLightboxIndex(index);
  };

  const closeLightbox = () => {
    setLightboxIndex(null);
  };

  const nextImage = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (lightboxIndex === null) return;
    setLightboxIndex((prev) => (prev! + 1) % filteredItems.length);
  };

  const prevImage = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (lightboxIndex === null) return;
    setLightboxIndex((prev) => (prev! - 1 + filteredItems.length) % filteredItems.length);
  };

  const activeImage = lightboxIndex !== null ? filteredItems[lightboxIndex] : null;

  return (
    <section id="galeri" className="section-padding bg-white relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="text-center max-w-3xl mx-auto mb-12">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-3xl md:text-4xl font-heading font-bold text-slate-800 mb-4 flex items-center justify-center gap-3"
          >
            <ImageIcon className="text-accent" /> Galeri Pesona Kaliwungu Indah
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-slate-600 text-lg"
          >
            Lihat visual rumah, interior, dan lingkungan sekitar Pesona Kaliwungu Indah.
          </motion.p>
        </div>

        {/* Filter Buttons */}
        <div className="flex flex-wrap justify-center gap-2 mb-10">
          {[
            { id: 'all', label: 'Semua' },
            { id: 'eksterior', label: 'Eksterior' },
            { id: 'interior', label: 'Interior' },
            { id: 'lingkungan', label: 'Lingkungan' }
          ].map((filter) => (
            <button 
              key={filter.id}
              onClick={() => setActiveFilter(filter.id as GalleryCategory)} 
              className={`px-5 py-2 rounded-full text-sm font-medium transition-all ${activeFilter === filter.id ? 'bg-primary text-white shadow-md' : 'bg-gray-100 text-slate-600 hover:bg-gray-200'}`}
            >
              {filter.label}
            </button>
          ))}
        </div>

        {/* Gallery Grid */}
        <motion.div layout className="min-h-[300px]">
          <AnimatePresence mode="popLayout">
            {filteredItems.length === 0 ? (
              <motion.div 
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="w-full py-20 text-center text-slate-500 font-medium bg-gray-50 rounded-2xl border border-gray-100/50"
              >
                Belum ada foto untuk kategori ini.
              </motion.div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredItems.map((item, index) => (
                  <motion.div 
                    key={item.id}
                    layout
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.9 }}
                    transition={{ duration: 0.3 }}
                    onClick={() => openLightbox(index)}
                    className="group relative aspect-[4/3] overflow-hidden rounded-2xl shadow-sm hover:shadow-xl transition-shadow cursor-pointer border border-gray-100"
                  >
                    <img 
                      src={item.imageUrl} 
                      alt={item.title} 
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" 
                    />
                    
                    {/* Dark gradient overlay */}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-80 transition-opacity group-hover:opacity-100"></div>
                    
                    {/* Content overlay */}
                    <div className="absolute bottom-0 left-0 right-0 p-6 flex flex-col justify-end">
                      <span className="inline-block px-3 py-1 bg-white/20 backdrop-blur-md rounded-lg text-white text-xs font-bold uppercase tracking-wider mb-2 w-max border border-white/20">
                        {item.category}
                      </span>
                      <h3 className="text-white font-bold text-lg leading-tight transform translate-y-2 group-hover:translate-y-0 transition-transform">
                        {item.title}
                      </h3>
                    </div>
                  </motion.div>
                ))}
              </div>
            )}
          </AnimatePresence>
        </motion.div>

      </div>

      {/* Lightbox Overlay */}
      <AnimatePresence>
        {activeImage !== null && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={closeLightbox}
            className="fixed inset-0 z-[100] bg-black/95 backdrop-blur-sm flex flex-col items-center justify-center p-4 md:p-8"
          >
            {/* Top Toolbar */}
            <div className="absolute top-4 right-4 flex items-center gap-4 z-10">
              <span className="text-white/60 font-medium text-sm hidden md:block">
                {lightboxIndex! + 1} / {filteredItems.length}
              </span>
              <button 
                onClick={closeLightbox}
                aria-label="Tutup galeri"
                className="bg-white/10 hover:bg-white/20 text-white rounded-full p-2.5 transition-colors"
              >
                <X size={24} />
              </button>
            </div>

            {/* Navigation Left */}
            <button 
              onClick={prevImage}
              aria-label="Gambar sebelumnya"
              className="absolute left-4 md:left-8 top-1/2 -translate-y-1/2 bg-black/50 hover:bg-black/80 text-white rounded-full p-3 transition-colors border border-white/10 z-10 hidden md:block"
            >
              <ChevronLeft size={32} />
            </button>

            {/* Main Image Container */}
            <div 
              onClick={(e) => e.stopPropagation()} 
              className="relative w-full max-w-5xl max-h-[85vh] flex flex-col items-center justify-center"
            >
              <motion.img 
                key={activeImage.id}
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.3 }}
                src={activeImage.imageUrl} 
                alt={activeImage.title}
                className="max-w-full max-h-[70vh] md:max-h-[75vh] object-contain rounded-lg shadow-2xl"
              />
              
              {/* Image Info */}
              <motion.div 
                key={`info-${activeImage.id}`}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="mt-6 text-center w-full max-w-2xl px-4"
              >
                <h4 className="text-white text-xl md:text-2xl font-bold mb-2">{activeImage.title}</h4>
                <p className="text-gray-400 text-sm md:text-base leading-relaxed">{activeImage.description}</p>
              </motion.div>
            </div>

            {/* Navigation Right */}
            <button 
              onClick={nextImage}
              aria-label="Gambar selanjutnya"
              className="absolute right-4 md:right-8 top-1/2 -translate-y-1/2 bg-black/50 hover:bg-black/80 text-white rounded-full p-3 transition-colors border border-white/10 z-10 hidden md:block"
            >
              <ChevronRight size={32} />
            </button>

            {/* Mobile Navigation (Bottom) */}
            <div className="absolute bottom-6 left-0 right-0 flex justify-center items-center gap-8 md:hidden z-10" onClick={(e) => e.stopPropagation()}>
              <button onClick={prevImage} aria-label="Gambar sebelumnya" className="bg-white/10 hover:bg-white/20 text-white rounded-full p-3">
                <ChevronLeft size={24} />
              </button>
              <span className="text-white/80 font-medium text-sm">
                {lightboxIndex! + 1} / {filteredItems.length}
              </span>
              <button onClick={nextImage} aria-label="Gambar selanjutnya" className="bg-white/10 hover:bg-white/20 text-white rounded-full p-3">
                <ChevronRight size={24} />
              </button>
            </div>
            
          </motion.div>
        )}
      </AnimatePresence>

    </section>
  );
};

export default GallerySection;
