import { motion } from 'framer-motion';
import { ArrowDown, MapPin, Clock, Phone, MessageCircle } from 'lucide-react';
import { HERO_IMAGE, SALON_INFO, buildWhatsAppUrl } from '../data/salonData';

export default function Hero({ onExploreServices }) {
  return (
    <section
      id="home"
      className="relative min-h-screen w-full overflow-hidden bg-[#0E0D0B] flex flex-col justify-between"
    >
      {/* Background Architectural Photograph */}
      <div className="absolute inset-0 overflow-hidden">
        <img
          src={HERO_IMAGE}
          alt="SK SALON luxury interior with arched champagne-gold mirrors and matte black styling stations"
          className="w-full h-full object-cover object-center animate-slow-zoom opacity-70"
        />
        {/* Luxury warm dark vignette */}
        <div
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(180deg, rgba(14,13,11,0.72) 0%, rgba(14,13,11,0.42) 45%, rgba(14,13,11,0.88) 100%)',
          }}
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              'radial-gradient(circle at 50% 42%, rgba(198,164,92,0.10) 0%, rgba(14,13,11,0.2) 55%, rgba(14,13,11,0.58) 100%)',
          }}
        />
      </div>

      {/* Subtle top spacer for sticky navbar */}
      <div className="h-24" />

      {/* Center Editorial Statement */}
      <div className="relative z-10 max-w-6xl mx-auto px-6 lg:px-10 text-center py-14 sm:py-20">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
          className="inline-flex items-center gap-3.5 mb-7"
        >
          <span className="h-[1px] w-8 sm:w-12 bg-[#C6A45C]" />
          <span className="text-[11px] uppercase tracking-[0.34em] text-[#DFC488] font-medium">
            {SALON_INFO.tagline}
          </span>
          <span className="h-[1px] w-8 sm:w-12 bg-[#C6A45C]" />
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
          className="font-serif text-[#FCFBF8] text-5xl sm:text-7xl lg:text-[6.2rem] font-normal tracking-[0.12em] leading-[0.98]"
        >
          SK <span className="gold-text-gradient italic font-normal tracking-[0.06em]">SALON</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.85, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
          className="mt-7 max-w-xl mx-auto text-sm sm:text-base text-[#FCFBF8]/80 font-light leading-relaxed tracking-[0.02em]"
        >
          Where timeless Parisian restraint meets modern mastery. Tailored haircuts,
          luminous colour, restorative care, and classic grooming in an intimate sanctuary.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.85, delay: 0.4, ease: [0.22, 1, 0.36, 1] }}
          className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4 sm:gap-5"
        >
          <a
            href={buildWhatsAppUrl(
              'Hello SK SALON! I would like to book an appointment.'
            )}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full sm:w-auto px-9 py-4 gold-btn-gradient text-[#0E0D0B] text-[11px] uppercase tracking-[0.24em] font-semibold inline-flex items-center justify-center gap-2.5 transition-transform duration-300 hover:-translate-y-0.5 shadow-[0_12px_36px_rgba(198,164,92,0.25)]"
          >
            <MessageCircle className="w-4 h-4" />
            <span>Book on WhatsApp</span>
          </a>

          <a
            href={`tel:${SALON_INFO.phoneHref}`}
            className="w-full sm:w-auto px-9 py-4 border border-[#FCFBF8]/35 bg-[#0E0D0B]/35 backdrop-blur-sm hover:border-[#C6A45C] hover:text-[#DFC488] text-[#FCFBF8] text-[11px] uppercase tracking-[0.24em] font-medium inline-flex items-center justify-center gap-2.5 transition-all duration-300"
          >
            <Phone className="w-4 h-4 text-[#DFC488]" />
            <span>Call {SALON_INFO.phoneDisplay}</span>
          </a>
        </motion.div>
      </div>

      {/* Bottom Luxury Metadata Bar */}
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.55 }}
        className="relative z-10 border-t border-[#FCFBF8]/15 bg-[#0E0D0B]/55 backdrop-blur-sm"
      >
        <div className="max-w-7xl mx-auto px-6 lg:px-10 md:pr-44 lg:pr-48 py-5 flex flex-col md:flex-row items-center justify-between gap-4 text-[11px] tracking-[0.14em] text-[#FCFBF8]/75">
          <div className="flex flex-wrap items-center justify-center md:justify-start gap-x-8 gap-y-2">
            <span className="inline-flex items-center gap-2">
              <MapPin className="w-3.5 h-3.5 text-[#C6A45C]" />
              <span>{SALON_INFO.addressLine2}</span>
            </span>
            <span className="inline-flex items-center gap-2">
              <Clock className="w-3.5 h-3.5 text-[#C6A45C]" />
              <span>Tue – Sun · 9:30 AM – 9:00 PM</span>
            </span>
            <a
              href={`tel:${SALON_INFO.phoneHref}`}
              className="inline-flex items-center gap-2 hover:text-[#DFC488] transition-colors"
            >
              <Phone className="w-3.5 h-3.5 text-[#C6A45C]" />
              <span>{SALON_INFO.phoneDisplay}</span>
            </a>
          </div>

          <button
            type="button"
            onClick={onExploreServices}
            className="hidden md:inline-flex items-center gap-2 uppercase tracking-[0.24em] text-[#DFC488] hover:text-[#FCFBF8] transition-colors cursor-pointer"
            aria-label="Scroll to services"
          >
            <span>Scroll</span>
            <ArrowDown className="w-3.5 h-3.5 animate-bounce" />
          </button>
        </div>
      </motion.div>
    </section>
  );
}
