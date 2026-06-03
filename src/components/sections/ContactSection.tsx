import { useState } from 'react';
import { motion } from 'framer-motion';
import { Send, MapPin, Clock, Phone } from 'lucide-react';
import { PROPERTY_INFO, WA_NUMBER } from '../../constants/constants';

const ContactSection = () => {
  const [formData, setFormData] = useState({
    nama: '',
    wa: '',
    email: '',
    tipe: 'Belum Menentukan',
    caraBeli: 'Belum Menentukan',
    pesan: ''
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.nama || !formData.wa) return;

    const text = `Halo, saya ${formData.nama}. Saya tertarik dengan ${PROPERTY_INFO.name}.
No WhatsApp: ${formData.wa}
Email: ${formData.email || '-'}
Tipe Minat: ${formData.tipe}
Cara Beli: ${formData.caraBeli}
Pesan: ${formData.pesan || '-'}`;

    window.open(`https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(text)}`, '_blank');
  };

  return (
    <section id="kontak" className="section-padding bg-white relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="text-center max-w-3xl mx-auto mb-16">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-3xl md:text-4xl font-heading font-bold text-slate-800 mb-4"
          >
            Hubungi Kami
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-slate-600 text-lg"
          >
            Tim marketing kami siap membantu Anda mewujudkan rumah impian. Konsultasikan kebutuhan Anda sekarang.
          </motion.p>
        </div>

        <div className="flex flex-col lg:flex-row gap-12 lg:gap-20 relative">
          
          {/* Contact Info Area */}
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="w-full lg:w-5/12 flex flex-col justify-center"
          >
            <div className="bg-primary text-white p-8 md:p-10 rounded-3xl shadow-xl relative overflow-hidden">
              {/* Accents */}
              <div className="absolute top-0 right-0 -mt-10 -mr-10 w-40 h-40 bg-white/10 rounded-full blur-2xl"></div>
              <div className="absolute bottom-0 left-0 -mb-10 -ml-10 w-40 h-40 bg-accent/20 rounded-full blur-2xl"></div>
              
              <h3 className="text-2xl font-heading font-bold mb-8 relative z-10">Informasi Kantor</h3>
              
              <ul className="space-y-8 relative z-10">
                <li className="flex items-start gap-4">
                  <div className="bg-white/10 p-3 rounded-xl"><MapPin size={24} /></div>
                  <div>
                    <h4 className="font-semibold mb-1 text-lg">Alamat</h4>
                    <p className="text-primary-100 text-sm leading-relaxed">{PROPERTY_INFO.location}</p>
                  </div>
                </li>
                <li className="flex items-start gap-4">
                  <div className="bg-white/10 p-3 rounded-xl"><Clock size={24} /></div>
                  <div>
                    <h4 className="font-semibold mb-1 text-lg">Jam Operasional</h4>
                    <p className="text-primary-100 text-sm">Senin - Sabtu<br/>08.00 - 16.00 WIB</p>
                  </div>
                </li>
                <li className="flex items-start gap-4">
                  <div className="bg-white/10 p-3 rounded-xl"><Phone size={24} /></div>
                  <div>
                    <h4 className="font-semibold mb-1 text-lg">WhatsApp / Telepon</h4>
                    <p className="text-primary-100 text-sm">+{WA_NUMBER}</p>
                  </div>
                </li>
              </ul>
            </div>
          </motion.div>

          {/* Form Area */}
          <motion.div 
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="w-full lg:w-7/12"
          >
            <form onSubmit={handleSubmit} className="bg-white p-8 md:p-10 rounded-3xl shadow-xl border border-gray-100">
              <h3 className="text-2xl font-bold text-slate-800 mb-6">Kirim Pesan</h3>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-2">Nama Lengkap *</label>
                  <input 
                    type="text" 
                    name="nama" 
                    required 
                    value={formData.nama} 
                    onChange={handleChange}
                    className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-primary focus:border-primary outline-none transition-all bg-gray-50 focus:bg-white"
                    placeholder="Masukkan nama"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-2">No. WhatsApp *</label>
                  <input 
                    type="tel" 
                    name="wa" 
                    required 
                    value={formData.wa} 
                    onChange={handleChange}
                    className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-primary focus:border-primary outline-none transition-all bg-gray-50 focus:bg-white"
                    placeholder="Contoh: 0812..."
                  />
                </div>
              </div>

              <div className="mb-6">
                <label className="block text-sm font-medium text-slate-700 mb-2">Alamat Email (Opsional)</label>
                <input 
                  type="email" 
                  name="email" 
                  value={formData.email} 
                  onChange={handleChange}
                  className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-primary focus:border-primary outline-none transition-all bg-gray-50 focus:bg-white"
                  placeholder="email@anda.com"
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-2">Tipe Minat</label>
                  <select 
                    name="tipe" 
                    value={formData.tipe} 
                    onChange={handleChange}
                    className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-primary focus:border-primary outline-none transition-all bg-gray-50 focus:bg-white"
                  >
                    <option>Belum Menentukan</option>
                    <option>Tipe 36/72</option>
                    <option>Tipe 45/90</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-2">Rencana Pembelian</label>
                  <select 
                    name="caraBeli" 
                    value={formData.caraBeli} 
                    onChange={handleChange}
                    className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-primary focus:border-primary outline-none transition-all bg-gray-50 focus:bg-white"
                  >
                    <option>Belum Menentukan</option>
                    <option>KPR</option>
                    <option>Cash Keras</option>
                    <option>Cash Bertahap</option>
                  </select>
                </div>
              </div>

              <div className="mb-8">
                <label className="block text-sm font-medium text-slate-700 mb-2">Pesan Tambahan</label>
                <textarea 
                  name="pesan" 
                  rows={4} 
                  value={formData.pesan} 
                  onChange={handleChange}
                  className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-primary focus:border-primary outline-none transition-all bg-gray-50 focus:bg-white resize-none"
                  placeholder="Tulis pertanyaan Anda di sini..."
                ></textarea>
              </div>

                <button 
                  type="submit"
                  className="w-full btn-accent py-4 mt-4"
                >
                  <Send size={18} /> Kirim Pesan ke WhatsApp
                </button>
            </form>
          </motion.div>

        </div>
      </div>
    </section>
  );
};

export default ContactSection;
