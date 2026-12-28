import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowUpRight, Clock, MessageCircle, Phone } from 'lucide-react';
import { SERVICES, SERVICE_CATEGORIES, SALON_INFO, buildWhatsAppUrl } from '../data/salonData';

export default function Services() {
  const [activeCategory, setActiveCategory] = useState('All');

  const filteredServices =
    activeCategory === 'All'
      ? SERVICES
      : SERVICES.filter((service) => service.category === activeCategory);

  return (
    <section
      id="services"
      className="relative bg-[#FCFBF8] py-24 sm:py-32 border-t border-[#E9E0D0]"
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        {/* Section Header */}
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-8 mb-14">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.7 }}
            className="max-w-2xl"
          >
            <div className="inline-flex items-center gap-3 mb-4">
              <span className="h-[1px] w-10 bg-[#967532]" />
              <span className="text-[11px] uppercase tracking-[0.3em] text-[#967532] font-semibold">
                Our Services
              </span>
            </div>
            <h2 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-normal text-[#0E0D0B] leading-[1.06]">
              Nine signature <span className="italic text-[#967532]">disciplines.</span>
            </h2>
            <p className="mt-4 text-sm sm:text-base text-[#24211D]/75 font-light leading-relaxed">
              Every service at SK SALON is thoughtfully curated and performed by dedicated
              specialists—no clutter, only refined excellence.
            </p>
          </motion.div>

          {/* Refined Category Filter Tabs */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="flex flex-wrap lg:flex-nowrap shrink-0 gap-2"
            role="tablist"
            aria-label="Filter services"
          >
            {SERVICE_CATEGORIES.map((category) => {
              const isSelected = activeCategory === category;
              const count =
                category === 'All'
                  ? SERVICES.length
                  : SERVICES.filter((s) => s.category === category).length;

              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setActiveCategory(category)}
                  className={`px-3.5 py-2.5 text-[11px] uppercase tracking-[0.16em] whitespace-nowrap transition-all duration-300 border cursor-pointer ${
                    isSelected
                      ? 'bg-[#0E0D0B] text-[#DFC488] border-[#0E0D0B]'
                      : 'bg-transparent text-[#24211D]/75 border-[#D9CEBC] hover:border-[#967532] hover:text-[#0E0D0B]'
                  }`}
                >
                  {category} <span className="opacity-65">({count})</span>
                </button>
              );
            })}
          </motion.div>
        </div>

        {/* Services Editorial Grid (Strictly the 9 services) */}
        <motion.div
          layout
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-12"
        >
          <AnimatePresence mode="popLayout">
            {filteredServices.map((service, idx) => (
              <motion.article
                layout
                key={service.id}
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{
                  duration: 0.5,
                  delay: Math.min(idx * 0.05, 0.25),
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="group flex flex-col bg-[#F7F2EA] border border-[#E5DAC8] hover:border-[#C6A45C] transition-all duration-500 shadow-[0_6px_24px_rgba(14,13,11,0.03)] hover:shadow-[0_22px_50px_rgba(14,13,11,0.10)]"
              >
                {/* Service Photograph */}
                <div className="relative overflow-hidden aspect-[4/5] bg-[#171512]">
                  <img
                    src={service.image}
                    alt={service.alt}
                    loading="lazy"
                    className={`w-full h-full object-cover ${
                      service.objectPosition || 'object-center'
                    } transition-transform duration-700 ease-out group-hover:scale-[1.06]`}
                  />
                  {/* Subtle Dark Top/Bottom Edge Gradients */}
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0E0D0B]/55 via-transparent to-[#0E0D0B]/20 opacity-75 group-hover:opacity-90 transition-opacity duration-500" />

                  {/* Gold Index Badge */}
                  <div className="absolute top-4 left-4 bg-[#0E0D0B]/80 backdrop-blur-sm border border-[#C6A45C]/50 px-3 py-1">
                    <span className="text-[10px] tracking-[0.26em] text-[#DFC488] font-medium">
                      {service.index}
                    </span>
                  </div>

                  {/* Subtle Duration Pill */}
                  <div className="absolute bottom-4 left-4 inline-flex items-center gap-1.5 text-[#FCFBF8]/90 text-[11px] tracking-[0.14em]">
                    <Clock className="w-3.5 h-3.5 text-[#DFC488]" />
                    <span>{service.duration}</span>
                  </div>
                </div>

                {/* Card Copy & Book Now Action */}
                <div className="flex flex-col flex-1 p-7">
                  <span className="text-[10px] uppercase tracking-[0.24em] text-[#967532] font-semibold">
                    {service.category}
                  </span>

                  <h3 className="mt-2 font-serif text-[1.9rem] font-medium text-[#0E0D0B] leading-tight tracking-[0.01em] group-hover:text-[#967532] transition-colors">
                    {service.name}
                  </h3>

                  <p className="mt-3 text-sm text-[#24211D]/78 font-light leading-relaxed flex-1">
                    {service.description}
                  </p>

                  <div className="mt-6 pt-5 border-t border-[#DFD5C4] flex items-center gap-2.5">
                    <a
                      href={buildWhatsAppUrl(
                        `Hello SK SALON! I would like to book an appointment for ${service.name}.`
                      )}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex-1 py-3.5 px-5 bg-[#0E0D0B] hover:bg-[#C6A45C] text-[#FCFBF8] hover:text-[#0E0D0B] text-[11px] uppercase tracking-[0.2em] font-medium inline-flex items-center justify-between transition-all duration-300"
                    >
                      <span className="inline-flex items-center gap-2">
                        <MessageCircle className="w-3.5 h-3.5 text-[#25D366] group-hover:text-current transition-colors" />
                        <span>Book Now</span>
                      </span>
                      <ArrowUpRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </a>
                    <a
                      href={`tel:${SALON_INFO.phoneHref}`}
                      aria-label={`Call SK SALON to book ${service.name}`}
                      title={`Call ${SALON_INFO.phoneDisplay}`}
                      className="w-12 h-12 shrink-0 border border-[#C6A45C]/70 bg-[#FCFBF8] hover:bg-[#0E0D0B] text-[#0E0D0B] hover:text-[#DFC488] flex items-center justify-center transition-all duration-300"
                    >
                      <Phone className="w-4 h-4" />
                    </a>
                  </div>
                </div>
              </motion.article>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
