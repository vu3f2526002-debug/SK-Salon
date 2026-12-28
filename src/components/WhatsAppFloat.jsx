import { MessageCircle } from 'lucide-react';
import { buildWhatsAppUrl } from '../data/salonData';

export default function WhatsAppFloat() {
  return (
    <a
      href={buildWhatsAppUrl('Hello SK SALON! I would like to book an appointment.')}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with SK SALON on WhatsApp"
      className="fixed bottom-6 right-6 z-40 group flex items-center gap-2.5 bg-[#0E0D0B] border border-[#C6A45C]/70 hover:border-[#25D366] text-[#FCFBF8] px-4 py-3.5 rounded-full shadow-[0_12px_36px_rgba(0,0,0,0.35)] hover:shadow-[0_16px_40px_rgba(37,211,102,0.28)] transition-all duration-300"
    >
      <span className="w-6 h-6 flex items-center justify-center rounded-full bg-[#25D366] text-[#0E0D0B]">
        <MessageCircle className="w-3.5 h-3.5 fill-current" />
      </span>
      <span className="hidden sm:inline text-[11px] uppercase tracking-[0.2em] font-medium pr-1 group-hover:text-[#DFC488] transition-colors">
        WhatsApp
      </span>
    </a>
  );
}
