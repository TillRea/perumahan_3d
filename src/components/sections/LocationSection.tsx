import { motion } from 'framer-motion';
import { MapPin, Navigation, Car, ShoppingBag, BookOpen, Stethoscope } from 'lucide-react';
import { MAPS_URL, COORDS } from '../../constants/constants';

const pois = [
  { icon: <Navigation size={20} />, text: "Pintu Tol Kaliwungu" },
  { icon: <Stethoscope size={20} />, text: "RS & Puskesmas" },
  { icon: <BookOpen size={20} />, text: "Sekolah SD-SMA" },
  { icon: <ShoppingBag size={20} />, text: "Pasar & Minimarket" },
  { icon: <MapPin size={20} />, text: "Masjid" },
  { icon: <Car size={20} />, text: "Kawasan Industri Kendal" }
];

const LocationSection = () => {
  return (
    <section id="lokasi" className="section-padding bg-slate-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="text-center max-w-3xl mx-auto mb-16">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-3xl md:text-4xl font-heading font-bold text-slate-800 mb-4"
          >
            Lokasi Strategis
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-slate-600 text-lg"
          >
            Akses mudah ke berbagai fasilitas umum, pusat pendidikan, layanan kesehatan, dan infrastruktur transportasi.
          </motion.p>
        </div>

        <div className="flex flex-col lg:flex-row gap-8 lg:gap-12 bg-white p-4 md:p-8 rounded-3xl shadow-lg border border-gray-100">
          
          {/* Map Area */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="w-full lg:w-2/3 h-[400px] lg:h-[500px] rounded-2xl overflow-hidden relative shadow-inner border border-gray-100"
          >
            <iframe 
              title="Peta Lokasi"
              src={`https://maps.google.com/maps?q=${COORDS.lat},${COORDS.lng}&hl=id&z=14&output=embed`} 
              width="100%" 
              height="100%" 
              style={{ border: 0 }} 
              allowFullScreen 
              loading="lazy" 
              referrerPolicy="no-referrer-when-downgrade"
            ></iframe>
          </motion.div>

          {/* POI Info */}
          <motion.div 
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="w-full lg:w-1/3 flex flex-col justify-between py-2"
          >
            <div>
              <h3 className="text-xl font-bold text-slate-800 mb-6 flex items-center gap-2">
                <MapPin className="text-accent" /> Titik Lokasi Terdekat
              </h3>
              
              <ul className="space-y-4 mb-8">
                {pois.map((poi, idx) => (
                  <li key={idx} className="flex items-center gap-4 p-3 rounded-xl hover:bg-gray-50 transition-colors border border-transparent hover:border-gray-100">
                    <div className="bg-primary/10 text-primary p-2 rounded-lg">
                      {poi.icon}
                    </div>
                    <span className="font-medium text-slate-700">{poi.text}</span>
                  </li>
                ))}
              </ul>
            </div>

              <a 
                href={MAPS_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary w-full py-4 mt-8"
              >
                Buka di Google Maps
              </a>
          </motion.div>

        </div>
      </div>
    </section>
  );
};

export default LocationSection;
