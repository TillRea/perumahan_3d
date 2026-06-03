import { motion } from 'framer-motion';
import { BedDouble, Bath, Maximize, Car } from 'lucide-react';

const HOUSE_TYPES = [
  {
    id: '36-72',
    name: 'Tipe 36/72',
    price: 'Rp 350 Jutaan',
    image: 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=800&q=80',
    specs: [
      { icon: <BedDouble size={18} />, label: '2 Kamar Tidur' },
      { icon: <Bath size={18} />, label: '1 Kamar Mandi' },
      { icon: <Maximize size={18} />, label: 'LB 36m² / LT 72m²' },
      { icon: <Car size={18} />, label: '1 Carport' },
    ]
  },
  {
    id: '45-90',
    name: 'Tipe 45/90',
    price: 'Rp 450 Jutaan',
    image: 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=800&q=80',
    specs: [
      { icon: <BedDouble size={18} />, label: '3 Kamar Tidur' },
      { icon: <Bath size={18} />, label: '1 Kamar Mandi' },
      { icon: <Maximize size={18} />, label: 'LB 45m² / LT 90m²' },
      { icon: <Car size={18} />, label: '1 Carport + Taman' },
    ]
  }
];

const HouseTypesSection = () => {
  return (
    <section id="katalog" className="section-padding pt-32 md:pt-40">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="text-center max-w-3xl mx-auto mb-16">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-3xl md:text-4xl font-heading font-bold text-slate-800 mb-4"
          >
            Pilihan Tipe Rumah
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-slate-600 text-lg"
          >
            Desain minimalis modern yang mengoptimalkan fungsi ruang dan pencahayaan alami untuk kenyamanan keluarga Anda.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12">
          {HOUSE_TYPES.map((type, index) => (
            <motion.div 
              key={type.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.2 }}
              className="card-base card-hover overflow-hidden group"
            >
              {/* Card Image */}
              <div className="relative h-64 overflow-hidden">
                <img 
                  src={type.image} 
                  alt={type.name} 
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm px-4 py-2 rounded-full font-bold text-primary shadow-sm">
                  Mulai {type.price}
                </div>
              </div>

              {/* Card Content */}
              <div className="p-8">
                <h3 className="text-2xl font-bold font-heading text-slate-800 mb-6">{type.name}</h3>
                
                <div className="grid grid-cols-2 gap-4 mb-8">
                  {type.specs.map((spec, i) => (
                    <div key={i} className="flex items-center gap-3 text-slate-600">
                      <div className="text-accent bg-accent/10 p-2 rounded-lg">
                        {spec.icon}
                      </div>
                      <span className="text-sm font-medium">{spec.label}</span>
                    </div>
                  ))}
                </div>

                <div className="flex gap-4 border-t border-gray-100 pt-6">
                  <a href="#tour-3d" className="btn-outline flex-1 py-3 text-sm">
                    Lihat 3D
                  </a>
                  <a href="#kpr" className="btn-accent flex-1 py-3 text-sm">
                    Simulasi KPR
                  </a>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default HouseTypesSection;
