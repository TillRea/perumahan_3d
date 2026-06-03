import { MapPin, Phone, Mail } from 'lucide-react';
import { PROPERTY_INFO, WA_NUMBER } from '../../constants/constants';

const Footer = () => {
  return (
    <footer className="bg-[#1F5F55] text-white pt-20 pb-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          
          {/* Brand Info */}
          <div className="flex flex-col gap-6">
            <div>
              <h2 className="font-heading font-bold text-2xl mb-1">{PROPERTY_INFO.name}</h2>
              <p className="text-white/60 text-sm tracking-widest uppercase">Kendal, Jawa Tengah</p>
            </div>
            <p className="text-white/80 leading-relaxed text-sm">
              {PROPERTY_INFO.tagline}. Wujudkan impian keluarga Anda memiliki rumah idaman dengan lingkungan asri dan fasilitas lengkap.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-bold text-lg mb-6 border-b border-white/10 pb-2 inline-block">Tautan Cepat</h3>
            <ul className="space-y-4">
              <li><a href="/tipe-rumah" className="text-white/80 hover:text-white transition-colors flex items-center gap-2"><span className="text-accent text-lg">•</span> Tipe Rumah</a></li>
              <li><a href="/site-plan" className="text-white/80 hover:text-white transition-colors flex items-center gap-2"><span className="text-accent text-lg">•</span> Site Plan</a></li>
              <li><a href="/kpr" className="text-white/80 hover:text-white transition-colors flex items-center gap-2"><span className="text-accent text-lg">•</span> Kalkulator KPR</a></li>
              <li><a href="/galeri" className="text-white/80 hover:text-white transition-colors flex items-center gap-2"><span className="text-accent text-lg">•</span> Galeri Properti</a></li>
            </ul>
          </div>

          {/* Operational Hours */}
          <div>
            <h3 className="font-bold text-lg mb-6 border-b border-white/10 pb-2 inline-block">Jam Operasional</h3>
            <ul className="space-y-4 text-white/80 text-sm">
              <li className="flex justify-between border-b border-white/5 pb-2">
                <span>Senin - Jumat</span>
                <span className="font-medium text-white">08.00 - 16.00</span>
              </li>
              <li className="flex justify-between border-b border-white/5 pb-2">
                <span>Sabtu</span>
                <span className="font-medium text-white">08.00 - 14.00</span>
              </li>
              <li className="flex justify-between border-b border-white/5 pb-2">
                <span>Minggu & Libur</span>
                <span className="font-bold text-accent">Dengan Janji Temu</span>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="font-bold text-lg mb-6 border-b border-white/10 pb-2 inline-block">Kantor Pemasaran</h3>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <MapPin className="text-accent flex-shrink-0 mt-1" size={20} />
                <span className="text-white/80 text-sm leading-relaxed">{PROPERTY_INFO.location}</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="text-accent flex-shrink-0" size={20} />
                <span className="text-white/80 text-sm">+{WA_NUMBER}</span>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="text-accent flex-shrink-0" size={20} />
                <span className="text-white/80 text-sm">info@pesonakaliwungu.com</span>
              </li>
            </ul>
          </div>

        </div>

        {/* Copyright */}
        <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-white/60 text-xs">
          <p>&copy; {new Date().getFullYear()} {PROPERTY_INFO.name}. All rights reserved.</p>
          <div className="flex gap-6">
            <a href="#" className="hover:text-white transition-colors">Kebijakan Privasi</a>
            <a href="#" className="hover:text-white transition-colors">Syarat & Ketentuan</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
