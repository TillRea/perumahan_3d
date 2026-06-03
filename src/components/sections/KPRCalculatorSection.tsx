import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Calculator, Send, Info } from 'lucide-react';
import { WA_NUMBER } from '../../constants/constants';

type HomeType = 'Tipe 36/72' | 'Tipe 45/90' | 'Manual';

const formatRupiah = (value: number): string => {
  return new Intl.NumberFormat('id-ID', {
    style: 'currency',
    currency: 'IDR',
    minimumFractionDigits: 0,
    maximumFractionDigits: 0
  }).format(value);
};

const KPRCalculatorSection = () => {
  const [homeType, setHomeType] = useState<HomeType>('Tipe 36/72');
  const [homePrice, setHomePrice] = useState<number | string>(350000000);
  const [dpPercent, setDpPercent] = useState<number>(20);
  const [tenorYears, setTenorYears] = useState<number>(20);
  const [interestRate, setInterestRate] = useState<number | string>(7.5);

  useEffect(() => {
    if (homeType === 'Tipe 36/72') setHomePrice(350000000);
    else if (homeType === 'Tipe 45/90') setHomePrice(450000000);
  }, [homeType]);

  // Safe Parsing
  const price = Math.max(0, Number(homePrice) || 0);
  const interest = Math.max(0, Number(interestRate) || 0);
  
  const dpNominal = price * (dpPercent / 100);
  const principal = price - dpNominal;
  const months = tenorYears * 12;

  let monthlyInstallment = 0;
  let totalPayment = 0;
  let totalInterest = 0;

  if (principal > 0 && months > 0) {
    if (interest > 0) {
      const r = interest / 100 / 12;
      monthlyInstallment = principal * (r * Math.pow(1 + r, months)) / (Math.pow(1 + r, months) - 1);
    } else {
      monthlyInstallment = principal / months;
    }
    monthlyInstallment = Math.round(monthlyInstallment);
    totalPayment = (monthlyInstallment * months) + dpNominal;
    totalInterest = (monthlyInstallment * months) - principal;
  }

  const handleWhatsApp = () => {
    const text = `Halo, saya ingin konsultasi KPR untuk Pesona Kaliwungu Indah.
Tipe Rumah: ${homeType}
Harga Rumah: ${formatRupiah(price)}
DP: ${dpPercent}% (${formatRupiah(dpNominal)})
Tenor: ${tenorYears} tahun
Bunga: ${interest}% per tahun
Estimasi Cicilan: ${formatRupiah(monthlyInstallment)}/bulan
Mohon info lebih lanjut.`;
    window.open(`https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(text)}`, '_blank');
  };

  return (
    <section id="kpr" className="section-padding bg-[#F8F8F8]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="text-center max-w-3xl mx-auto mb-12">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-3xl md:text-4xl font-heading font-bold text-slate-800 mb-4 flex items-center justify-center gap-3"
          >
            <Calculator className="text-accent" /> Kalkulator KPR
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-slate-600 text-lg"
          >
            Hitung estimasi cicilan bulanan rumah impian Anda dengan menyesuaikan nilai DP, tenor, dan suku bunga Bank.
          </motion.p>
        </div>

        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="flex flex-col lg:flex-row gap-8 lg:gap-12"
        >
          {/* LEFT: Form Inputs */}
          <div className="w-full lg:w-7/12 bg-white rounded-3xl p-6 md:p-8 shadow-xl border border-gray-100">
            <h3 className="text-xl font-bold text-slate-800 mb-6 border-b pb-4">Pengaturan Pinjaman</h3>
            
            <div className="space-y-6">
              
              {/* Home Type */}
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-2">Tipe Rumah</label>
                <div className="grid grid-cols-3 gap-2">
                  {['Tipe 36/72', 'Tipe 45/90', 'Manual'].map((t) => (
                    <button
                      key={t}
                      onClick={() => setHomeType(t as HomeType)}
                      className={`py-3 px-2 rounded-xl text-sm font-medium transition-all ${homeType === t ? 'bg-primary text-white shadow-md' : 'bg-gray-50 text-slate-600 hover:bg-gray-100 border border-gray-200'}`}
                    >
                      {t}
                    </button>
                  ))}
                </div>
              </div>

              {/* Home Price */}
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-2">Harga Rumah (Rp)</label>
                <input 
                  type="number" 
                  value={homePrice}
                  onChange={(e) => {
                    setHomePrice(e.target.value);
                    if (homeType !== 'Manual') setHomeType('Manual');
                  }}
                  min="100000000"
                  className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-primary focus:border-primary outline-none transition-all bg-gray-50 focus:bg-white text-lg font-bold text-slate-800"
                />
                <p className="text-xs text-primary mt-1.5 font-medium">Terbilang: {formatRupiah(price)}</p>
              </div>

              {/* DP Slider */}
              <div>
                <div className="flex justify-between items-end mb-2">
                  <label className="block text-sm font-medium text-slate-700">Uang Muka (DP) - {dpPercent}%</label>
                  <span className="text-sm font-bold text-slate-800 bg-gray-100 px-3 py-1 rounded-lg">{formatRupiah(dpNominal)}</span>
                </div>
                <input 
                  type="range" 
                  min="10" 
                  max="40" 
                  step="1"
                  value={dpPercent}
                  onChange={(e) => setDpPercent(Number(e.target.value))}
                  className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-primary"
                />
                <div className="flex justify-between text-xs text-slate-400 mt-2">
                  <span>10%</span>
                  <span>40%</span>
                </div>
              </div>

              {/* Tenor Radio Group */}
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-2">Lama Pinjaman (Tenor)</label>
                <div className="grid grid-cols-5 gap-2">
                  {[10, 15, 20, 25, 30].map((t) => (
                    <button
                      key={t}
                      onClick={() => setTenorYears(t)}
                      className={`py-3 px-1 rounded-xl text-xs md:text-sm font-bold transition-all ${tenorYears === t ? 'bg-primary text-white shadow-md' : 'bg-gray-50 text-slate-600 hover:bg-gray-100 border border-gray-200'}`}
                    >
                      {t} thn
                    </button>
                  ))}
                </div>
              </div>

              {/* Interest Rate */}
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-2">Suku Bunga (% per tahun)</label>
                <div className="relative">
                  <input 
                    type="number" 
                    value={interestRate}
                    onChange={(e) => setInterestRate(e.target.value)}
                    min="0"
                    max="20"
                    step="0.1"
                    className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-primary focus:border-primary outline-none transition-all bg-gray-50 focus:bg-white text-lg font-bold text-slate-800"
                  />
                  <div className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 font-bold">%</div>
                </div>
              </div>

            </div>
          </div>

          {/* RIGHT: Output Card */}
          <div className="w-full lg:w-5/12 flex flex-col">
            <div className="bg-slate-800 text-white rounded-3xl p-6 md:p-8 shadow-2xl flex-grow flex flex-col">
              <h3 className="text-xl font-bold mb-6 border-b border-slate-700 pb-4 text-slate-200">Hasil Kalkulasi</h3>
              
              <div className="space-y-4 flex-grow">
                <div className="flex justify-between items-center py-2 border-b border-slate-700/50">
                  <span className="text-slate-400 text-sm">Harga Rumah</span>
                  <span className="font-semibold">{formatRupiah(price)}</span>
                </div>
                <div className="flex justify-between items-center py-2 border-b border-slate-700/50">
                  <span className="text-slate-400 text-sm">Uang Muka (DP)</span>
                  <span className="font-semibold">{formatRupiah(dpNominal)}</span>
                </div>
                <div className="flex justify-between items-center py-2 border-b border-slate-700/50">
                  <span className="text-slate-400 text-sm">Pokok Pinjaman</span>
                  <span className="font-semibold text-blue-400">{formatRupiah(principal)}</span>
                </div>
                <div className="flex justify-between items-center py-2 border-b border-slate-700/50">
                  <span className="text-slate-400 text-sm">Total Bunga</span>
                  <span className="font-semibold text-red-400">{formatRupiah(totalInterest)}</span>
                </div>
                <div className="flex justify-between items-center py-2 border-b border-slate-700/50">
                  <span className="text-slate-400 text-sm">Total Bayar (termasuk DP)</span>
                  <span className="font-semibold text-green-400">{formatRupiah(totalPayment)}</span>
                </div>
              </div>

              <div className="mt-8 bg-slate-900/50 p-6 rounded-2xl border border-accent/20">
                <span className="block text-slate-300 text-sm mb-2 text-center">Estimasi Cicilan / Bulan</span>
                <motion.div 
                  key={monthlyInstallment}
                  initial={{ scale: 0.9, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  className="text-4xl lg:text-4xl font-black text-accent text-center tracking-tight"
                >
                  {formatRupiah(monthlyInstallment)}
                </motion.div>
              </div>

              <button 
                onClick={handleWhatsApp}
                className="w-full btn-wa py-4 mt-6"
              >
                Konsultasi via WhatsApp <Send size={18} />
              </button>
            </div>

            {/* Disclaimer */}
            <div className="mt-4 flex items-start gap-2 px-2 text-slate-500 text-xs">
              <Info size={14} className="flex-shrink-0 mt-0.5" />
              <p>
                Simulasi ini bersifat perkiraan. Perhitungan resmi mengikuti kebijakan bank mitra dan dapat berubah sesuai suku bunga, tenor, serta persyaratan pembiayaan.
              </p>
            </div>
          </div>

        </motion.div>

      </div>
    </section>
  );
};

export default KPRCalculatorSection;
