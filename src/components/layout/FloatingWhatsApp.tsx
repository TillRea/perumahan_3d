import { MessageCircle } from 'lucide-react';
import { WA_NUMBER } from '../../constants/constants';

const FloatingWhatsApp = () => {
  const defaultMessage = encodeURIComponent("Halo, saya tertarik dengan Pesona Kaliwungu Indah. Boleh minta informasi pricelist dan site plan?");

  return (
    <a
      href={`https://wa.me/${WA_NUMBER}?text=${defaultMessage}`}
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-6 right-6 z-40 bg-[#25D366] text-white p-4 rounded-full shadow-2xl hover:scale-110 transition-transform duration-300 flex items-center justify-center group"
      aria-label="Hubungi kami via WhatsApp"
    >
      <MessageCircle size={28} />
      
      {/* Tooltip */}
      <span className="absolute right-full mr-4 bg-white text-slate-800 text-sm font-bold py-2 px-4 rounded-xl shadow-lg opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none whitespace-nowrap border border-gray-100">
        Tanya Marketing
        {/* Triangle tip */}
        <span className="absolute top-1/2 -right-1 -translate-y-1/2 border-[6px] border-transparent border-l-white"></span>
      </span>
    </a>
  );
};

export default FloatingWhatsApp;
