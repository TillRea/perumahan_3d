import { motion } from 'framer-motion';
import { ShieldCheck, Map, Leaf, TrendingUp, CarFront, Zap } from 'lucide-react';

const ADVANTAGES = [
  {
    icon: <Map size={28} />,
    title: 'Lokasi Strategis',
    desc: 'Hanya 5 menit ke gerbang tol dan 10 menit ke pusat kota Kendal. Akses mudah ke fasilitas publik.'
  },
  {
    icon: <ShieldCheck size={28} />,
    title: 'Keamanan 24/7',
    desc: 'Sistem One Gate dengan pantauan CCTV dan petugas keamanan profesional 24 jam nonstop.'
  },
  {
    icon: <Leaf size={28} />,
    title: 'Lingkungan Asri',
    desc: 'Dilengkapi taman hijau terbuka dan area bermain anak yang aman dan nyaman.'
  },
  {
    icon: <TrendingUp size={28} />,
    title: 'Investasi Menguntungkan',
    desc: 'Nilai properti di kawasan yang terus berkembang pesat, menjanjikan nilai investasi tinggi.'
  },
  {
    icon: <CarFront size={28} />,
    title: 'Jalan Lingkungan Lebar',
    desc: 'ROW jalan utama 8 meter dan jalan lingkungan 6 meter, mempermudah mobilitas warga.'
  },
  {
    icon: <Zap size={28} />,
    title: 'Infrastruktur Modern',
    desc: 'Instalasi listrik bawah tanah dan sistem drainase tertutup yang rapi dan bebas banjir.'
  }
];

const AdvantagesSection = () => {
  return (
    <section className="section-padding bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="text-center max-w-3xl mx-auto mb-16">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-3xl md:text-4xl font-heading font-bold text-slate-800 mb-4"
          >
            Mengapa Memilih Kami?
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-slate-600 text-lg"
          >
            Berbagai keunggulan yang menjadikan Pesona Kaliwungu Indah pilihan tepat untuk hunian maupun investasi.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {ADVANTAGES.map((item, index) => (
            <motion.div 
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="card-base card-hover p-8 group"
            >
              <div className="w-14 h-14 bg-primary/10 rounded-2xl flex items-center justify-center text-primary mb-6 group-hover:scale-110 group-hover:bg-primary group-hover:text-white transition-all duration-300">
                {item.icon}
              </div>
              <h3 className="text-xl font-bold text-slate-800 mb-3">{item.title}</h3>
              <p className="text-slate-600 leading-relaxed text-sm md:text-base">
                {item.desc}
              </p>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default AdvantagesSection;
