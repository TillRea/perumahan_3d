import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Map, X, Send, AlertCircle, CheckCircle, Clock } from 'lucide-react';
import { SITE_PLAN_DATA, BLOCKS, type SitePlanUnit, type UnitStatus } from '../../data/sitePlanData';
import { WA_NUMBER } from '../../constants/constants';

const formatRupiah = (value: number): string => {
  return new Intl.NumberFormat('id-ID', {
    style: 'currency',
    currency: 'IDR',
    minimumFractionDigits: 0
  }).format(value);
};

const statusColors: Record<UnitStatus, { bg: string, text: string, border: string, icon: any, label: string }> = {
  available: { bg: 'bg-green-50', text: 'text-green-700', border: 'border-green-500', icon: CheckCircle, label: 'Tersedia' },
  booked: { bg: 'bg-yellow-50', text: 'text-yellow-700', border: 'border-yellow-500', icon: Clock, label: 'Booked' },
  sold: { bg: 'bg-red-50', text: 'text-red-700', border: 'border-red-500', icon: AlertCircle, label: 'Terjual' }
};

type FilterType = 'all' | UnitStatus;

const SitePlanSection = () => {
  const [filter, setFilter] = useState<FilterType>('all');
  const [selectedUnit, setSelectedUnit] = useState<SitePlanUnit | null>(null);

  const availableCount = SITE_PLAN_DATA.filter(u => u.status === 'available').length;
  const soldCount = SITE_PLAN_DATA.filter(u => u.status === 'sold').length;
  const bookedCount = SITE_PLAN_DATA.filter(u => u.status === 'booked').length;

  const handleBookingClick = (unit: SitePlanUnit) => {
    const text = `Halo, saya tertarik booking unit ${unit.id} di Pesona Kaliwungu Indah. Mohon info detailnya.`;
    window.open(`https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(text)}`, '_blank');
  };

  const handleConfirmClick = (unit: SitePlanUnit) => {
    const text = `Halo, saya ingin menanyakan status booking unit ${unit.id} di Pesona Kaliwungu Indah.`;
    window.open(`https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(text)}`, '_blank');
  };

  return (
    <section id="site-plan" className="section-padding bg-white relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="text-center max-w-3xl mx-auto mb-12">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-3xl md:text-4xl font-heading font-bold text-slate-800 mb-4 flex items-center justify-center gap-3"
          >
            <Map className="text-accent" /> Site Plan Perumahan
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-slate-600 text-lg"
          >
            Lihat ketersediaan kavling di Pesona Kaliwungu Indah secara interaktif. Klik unit untuk melihat detail dan melakukan booking.
          </motion.p>
        </div>

        {/* Counter Cards */}
        <div className="grid grid-cols-3 gap-4 max-w-2xl mx-auto mb-8">
            <div className="card-base p-6 text-center border-b-4 border-b-[#4CAF50]">
              <h3 className="text-4xl font-black text-slate-800 mb-2">{availableCount}</h3>
              <p className="text-slate-500 font-medium text-sm">Unit Tersedia</p>
            </div>
            <div className="card-base p-6 text-center border-b-4 border-b-[#E53935]">
              <h3 className="text-4xl font-black text-slate-800 mb-2">{soldCount}</h3>
              <p className="text-slate-500 font-medium text-sm">Unit Terjual</p>
            </div>
            <div className="card-base p-6 text-center border-b-4 border-b-[#FFC107]">
              <h3 className="text-4xl font-black text-slate-800 mb-2">{bookedCount}</h3>
              <p className="text-slate-500 font-medium text-sm">Unit Booked</p>
            </div>
        </div>

        {/* Filters */}
        <div className="flex flex-wrap justify-center gap-2 mb-10">
          <button 
            onClick={() => setFilter('all')} 
            className={`px-5 py-2 rounded-full text-sm font-medium transition-all ${filter === 'all' ? 'bg-primary text-white shadow' : 'bg-gray-100 text-slate-600 hover:bg-gray-200'}`}
          >
            Semua
          </button>
          <button 
            onClick={() => setFilter('available')} 
            className={`px-5 py-2 rounded-full text-sm font-medium transition-all ${filter === 'available' ? 'bg-green-600 text-white shadow' : 'bg-green-50 text-green-700 hover:bg-green-100'}`}
          >
            Tersedia
          </button>
          <button 
            onClick={() => setFilter('sold')} 
            className={`px-5 py-2 rounded-full text-sm font-medium transition-all ${filter === 'sold' ? 'bg-red-600 text-white shadow' : 'bg-red-50 text-red-700 hover:bg-red-100'}`}
          >
            Terjual
          </button>
          <button 
            onClick={() => setFilter('booked')} 
            className={`px-5 py-2 rounded-full text-sm font-medium transition-all ${filter === 'booked' ? 'bg-yellow-500 text-white shadow' : 'bg-yellow-50 text-yellow-700 hover:bg-yellow-100'}`}
          >
            Booked
          </button>
        </div>

        {/* Grid Area */}
        <div className="w-full overflow-x-auto pb-8">
          <div className="min-w-[700px] flex flex-col gap-4 mx-auto bg-slate-50 p-6 rounded-3xl border border-gray-200 shadow-inner">
            
            {BLOCKS.map((block) => {
              const units = SITE_PLAN_DATA.filter(u => u.block === block);
              
              return (
                <div key={block} className="flex flex-col gap-4">
                  <div className="grid grid-cols-8 gap-3">
                    {units.map((unit) => {
                      const isActive = filter === 'all' || filter === unit.status;
                      let bgClass = '';
                      if (unit.status === 'available') bgClass = 'bg-green-500 hover:bg-green-600';
                      if (unit.status === 'booked') bgClass = 'bg-yellow-500 hover:bg-yellow-600';
                      if (unit.status === 'sold') bgClass = 'bg-red-500 hover:bg-red-600';

                      return (
                        <motion.button
                          key={unit.id}
                          whileHover={isActive ? { scale: 1.05 } : {}}
                          whileTap={isActive ? { scale: 0.95 } : {}}
                          onClick={() => setSelectedUnit(unit)}
                          className={`
                            aspect-square rounded-xl shadow-sm text-white font-bold text-lg flex items-center justify-center transition-colors
                            ${bgClass}
                            ${isActive ? 'opacity-100' : 'opacity-30 grayscale cursor-not-allowed'}
                          `}
                        >
                          {unit.id}
                        </motion.button>
                      );
                    })}
                  </div>
                  
                  {/* Visual Jalan Utama */}
                  {(block === 'B' || block === 'D') && (
                    <div className="h-10 my-2 bg-gray-300 rounded-lg flex items-center justify-center border-y-2 border-dashed border-gray-400">
                      <span className="text-gray-500 font-bold tracking-[0.3em] text-sm uppercase">Jalan Utama</span>
                    </div>
                  )}
                </div>
              );
            })}

          </div>
        </div>
      </div>

      {/* Modal Popup */}
      <AnimatePresence>
        {selectedUnit && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/60 backdrop-blur-sm z-[100] flex items-center justify-center p-4"
            onClick={() => setSelectedUnit(null)}
          >
            <motion.div 
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="card-base p-6 md:p-8 w-full max-w-md relative"
              onClick={e => e.stopPropagation()}
            >
              <button 
                onClick={() => setSelectedUnit(null)}
                className="absolute top-4 right-4 text-gray-400 hover:text-gray-700 bg-gray-100 hover:bg-gray-200 rounded-full p-2 transition-colors z-10"
              >
                <X size={20} />
              </button>

              <div className={`p-6 pb-8 ${statusColors[selectedUnit.status].bg} border-b ${statusColors[selectedUnit.status].border}`}>
                <div className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold mb-4 bg-white/60 ${statusColors[selectedUnit.status].text}`}>
                  {(() => {
                    const Icon = statusColors[selectedUnit.status].icon;
                    return <Icon size={14} />;
                  })()}
                  {statusColors[selectedUnit.status].label}
                </div>
                
                <h3 className="text-3xl font-heading font-bold text-slate-800 mb-1">Kavling {selectedUnit.id}</h3>
                <p className="text-slate-600 font-medium">{selectedUnit.type}</p>
              </div>

              <div className="p-6">
                <div className="grid grid-cols-2 gap-4 mb-6">
                  <div className="bg-gray-50 p-3 rounded-xl border border-gray-100">
                    <span className="block text-xs text-slate-500 font-medium mb-1">Luas Tanah</span>
                    <span className="font-bold text-slate-800">{selectedUnit.landSize}</span>
                  </div>
                  <div className="bg-gray-50 p-3 rounded-xl border border-gray-100">
                    <span className="block text-xs text-slate-500 font-medium mb-1">Luas Bangunan</span>
                    <span className="font-bold text-slate-800">{selectedUnit.buildingSize}</span>
                  </div>
                  <div className="col-span-2 bg-primary/5 p-4 rounded-xl border border-primary/10">
                    <span className="block text-xs text-primary/70 font-bold uppercase mb-1">Harga Unit</span>
                    <span className="text-2xl font-bold text-primary">{formatRupiah(selectedUnit.price)}</span>
                  </div>
                </div>

                <div className="mb-8 text-center text-sm text-slate-600">
                  {selectedUnit.status === 'available' && "Unit ini masih tersedia dan dapat diajukan untuk booking."}
                  {selectedUnit.status === 'booked' && "Unit ini sedang dalam proses booking. Hubungi marketing untuk konfirmasi."}
                  {selectedUnit.status === 'sold' && "Unit ini sudah terjual. Silakan pilih unit lain yang tersedia."}
                </div>

                {selectedUnit.status === 'available' && (
                  <button 
                    onClick={() => handleBookingClick(selectedUnit)}
                    className="w-full btn-wa py-4 mt-6"
                  >
                    Booking Unit Ini <Send size={18} />
                  </button>
                )}
                
                {selectedUnit.status === 'booked' && (
                  <button 
                    onClick={() => handleConfirmClick(selectedUnit)}
                    className="w-full btn-wa py-4 mt-6"
                  >
                    Konfirmasi ke Marketing <Send size={18} />
                  </button>
                )}

                {selectedUnit.status === 'sold' && (
                  <button 
                    onClick={() => {
                      setSelectedUnit(null);
                      setFilter('available');
                    }}
                    className="w-full btn-outline py-4 mt-6"
                  >
                    Cari Unit Tersedia
                  </button>
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

    </section>
  );
};

export default SitePlanSection;
