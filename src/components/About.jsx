import { motion } from 'framer-motion';
import { MessageCircle, Phone } from 'lucide-react';
import { ABOUT_IMAGE, SALON_INFO, buildWhatsAppUrl } from '../data/salonData';

const STATS = [
  { value: '12+', label: 'Master Stylists' },
  { value: '9', label: 'Signature Services' },
  { value: '10K+', label: 'Distinguished Guests' },
];

export default function About() {
  return (
    <section
      id="about"
      className="relative bg-[#F4EEE3] atelier-surface py-24 sm:py-32 overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-14 lg:gap-20 items-center">
          {/* Editorial Framed Portrait */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-5 relative mx-auto w-full max-w-md lg:max-w-none"
          >
            {/* Offset Hairline Gold Architectural Frame */}
            <div className="absolute -top-4 -left-4 right-6 bottom-6 border border-[#C6A45C]/60 pointer-events-none hidden sm:block" />

            <div className="relative overflow-hidden bg-[#171512] aspect-[4/5] shadow-[0_24px_70px_rgba(14,13,11,0.16)]">
              <img
                src={ABOUT_IMAGE}
                alt="Refined styling station at SK SALON with brushed gold shears and beige linen towels"
                className="w-full h-full object-cover transition-transform duration-700 hover:scale-[1.03]"
              />
            </div>

            {/* Minimalist Heritage Badge */}
            <div className="absolute -bottom-6 -right-2 sm:right-6 bg-[#0E0D0B] text-[#FCFBF8] px-7 py-5 border border-[#C6A45C]/40 shadow-xl">
              <p className="text-[10px] uppercase tracking-[0.3em] text-[#C6A45C]">
                {SALON_INFO.established}
              </p>
              <p className="font-serif text-xl sm:text-2xl tracking-[0.06em] mt-1">
                Master Atelier
              </p>
            </div>
          </motion.div>

          {/* Editorial Brand Story */}
          <motion.div
            initial={{ opacity: 0, y: 26 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.85, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-7 pt-6 lg:pt-0"
          >
            <div className="inline-flex items-center gap-3 mb-5">
              <span className="h-[1px] w-10 bg-[#967532]" />
              <span className="text-[11px] uppercase tracking-[0.3em] text-[#967532] font-semibold">
                About Us
              </span>
            </div>

            <h2 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-normal text-[#0E0D0B] leading-[1.06] tracking-[0.01em]">
              Quiet luxury, <span className="italic text-[#967532]">tailored</span> to every
              individual.
            </h2>

            <p className="mt-7 text-base text-[#24211D]/85 leading-[1.85] font-light max-w-2xl">
              Founded as a luxury sanctuary for modern hair craft and classic grooming,{' '}
              <strong className="font-medium text-[#0E0D0B]">SK SALON</strong> blends technical
              precision with calm architectural hospitality. Every chair is conceived as a
              private studio where consultation leads, proportion speaks, and nothing is rushed.
            </p>

            <p className="mt-5 text-base text-[#24211D]/80 leading-[1.85] font-light max-w-2xl">
              Our senior artists train across global fashion capitals and work exclusively with
              high-performance, gentle formulations—ensuring healthy integrity, luminous colour,
              and effortless silhouettes long after you leave our doors.
            </p>

            {/* Hairline Metrics */}
            <div className="mt-10 pt-8 border-t border-[#D9CEBC] grid grid-cols-3 gap-6 sm:gap-10">
              {STATS.map((stat) => (
                <div key={stat.label}>
                  <p className="font-serif text-3xl sm:text-5xl text-[#0E0D0B] tracking-[0.02em]">
                    {stat.value}
                  </p>
                  <p className="mt-1.5 text-[11px] uppercase tracking-[0.18em] text-[#967532] font-medium">
                    {stat.label}
                  </p>
                </div>
              ))}
            </div>

            <div className="mt-10 flex flex-wrap items-center gap-4 sm:gap-6">
              <a
                href={buildWhatsAppUrl(
                  'Hello SK SALON! I would like to book an appointment.'
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="px-7 py-4 bg-[#0E0D0B] hover:bg-[#24211D] text-[#FCFBF8] text-[11px] uppercase tracking-[0.22em] font-medium inline-flex items-center gap-2.5 transition-all duration-300"
              >
                <MessageCircle className="w-4 h-4 text-[#25D366]" />
                <span>WhatsApp Book</span>
              </a>

              <a
                href={`tel:${SALON_INFO.phoneHref}`}
                className="px-7 py-4 border border-[#0E0D0B]/30 hover:border-[#967532] text-[#0E0D0B] hover:text-[#967532] text-[11px] uppercase tracking-[0.22em] font-medium inline-flex items-center gap-2.5 transition-colors"
              >
                <Phone className="w-4 h-4 text-[#967532]" />
                <span>Call Now</span>
              </a>

              <a
                href="#services"
                className="text-[11px] uppercase tracking-[0.22em] text-[#0E0D0B] hover:text-[#967532] border-b border-[#0E0D0B]/40 hover:border-[#967532] pb-1 transition-colors"
              >
                View Our 9 Services
              </a>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
