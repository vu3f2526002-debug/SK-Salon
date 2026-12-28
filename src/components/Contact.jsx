import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  MapPin,
  Phone,
  Mail,
  Clock,
  MessageCircle,
  ArrowUpRight,
  Copy,
  Check,
} from 'lucide-react';
import { SALON_INFO, buildWhatsAppUrl } from '../data/salonData';

export default function Contact() {
  const [copied, setCopied] = useState(false);

  const handleCopyAddress = async () => {
    try {
      await navigator.clipboard.writeText(SALON_INFO.fullAddress);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      setCopied(false);
    }
  };

  return (
    <section
      id="contact"
      className="relative bg-[#FCFBF8] py-24 sm:py-32 border-t border-[#E9E0D0]"
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.7 }}
          className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6 mb-14"
        >
          <div>
            <div className="inline-flex items-center gap-3 mb-4">
              <span className="h-[1px] w-10 bg-[#967532]" />
              <span className="text-[11px] uppercase tracking-[0.3em] text-[#967532] font-semibold">
                Contact Us
              </span>
            </div>
            <h2 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-normal text-[#0E0D0B] leading-[1.06]">
              Visit our <span className="italic text-[#967532]">atelier.</span>
            </h2>
          </div>

          <p className="max-w-md text-sm sm:text-base text-[#24211D]/75 font-light leading-relaxed">
            Book your appointment directly via WhatsApp or phone call, or visit us at our
            Wadala location for a personal consultation.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
          {/* Contact Details + WhatsApp & Call Booking Actions */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.7 }}
            className="lg:col-span-5 flex flex-col justify-between gap-6"
          >
            <div className="bg-[#F4EEE3] border border-[#E5DAC8] p-8 space-y-7 flex-1">
              {/* Address */}
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 shrink-0 border border-[#C6A45C]/60 bg-[#FCFBF8] flex items-center justify-center">
                  <MapPin className="w-4 h-4 text-[#967532]" />
                </div>
                <div className="flex-1">
                  <p className="text-[10px] uppercase tracking-[0.26em] text-[#967532] font-semibold">
                    Location
                  </p>
                  <p className="mt-1 text-sm text-[#0E0D0B] leading-relaxed">
                    {SALON_INFO.addressLine1}
                    <br />
                    {SALON_INFO.addressLine2}
                  </p>
                  <button
                    type="button"
                    onClick={handleCopyAddress}
                    className="mt-2 inline-flex items-center gap-1.5 text-[11px] uppercase tracking-[0.18em] text-[#24211D]/70 hover:text-[#967532] transition-colors cursor-pointer"
                  >
                    {copied ? (
                      <>
                        <Check className="w-3.5 h-3.5 text-emerald-700" />
                        <span className="text-emerald-700">Address Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-3.5 h-3.5" />
                        <span>Copy Address</span>
                      </>
                    )}
                  </button>
                </div>
              </div>

              {/* Phone & WhatsApp */}
              <div className="flex items-start gap-4 pt-6 border-t border-[#DFD5C4]">
                <div className="w-10 h-10 shrink-0 border border-[#C6A45C]/60 bg-[#FCFBF8] flex items-center justify-center">
                  <Phone className="w-4 h-4 text-[#967532]" />
                </div>
                <div>
                  <p className="text-[10px] uppercase tracking-[0.26em] text-[#967532] font-semibold">
                    Mobile & WhatsApp Booking
                  </p>
                  <a
                    href={`tel:${SALON_INFO.phoneHref}`}
                    className="mt-1 block text-base font-medium text-[#0E0D0B] hover:text-[#967532] transition-colors"
                  >
                    {SALON_INFO.phoneDisplay}
                  </a>
                </div>
              </div>

              {/* Email */}
              <div className="flex items-start gap-4 pt-6 border-t border-[#DFD5C4]">
                <div className="w-10 h-10 shrink-0 border border-[#C6A45C]/60 bg-[#FCFBF8] flex items-center justify-center">
                  <Mail className="w-4 h-4 text-[#967532]" />
                </div>
                <div>
                  <p className="text-[10px] uppercase tracking-[0.26em] text-[#967532] font-semibold">
                    Email
                  </p>
                  <a
                    href={`mailto:${SALON_INFO.email}`}
                    className="mt-1 block text-sm text-[#0E0D0B] hover:text-[#967532] transition-colors"
                  >
                    {SALON_INFO.email}
                  </a>
                </div>
              </div>

              {/* Hours */}
              <div className="flex items-start gap-4 pt-6 border-t border-[#DFD5C4]">
                <div className="w-10 h-10 shrink-0 border border-[#C6A45C]/60 bg-[#FCFBF8] flex items-center justify-center">
                  <Clock className="w-4 h-4 text-[#967532]" />
                </div>
                <div className="w-full space-y-1.5">
                  <p className="text-[10px] uppercase tracking-[0.26em] text-[#967532] font-semibold mb-1.5">
                    Opening Hours
                  </p>
                  {SALON_INFO.hours.map((row) => (
                    <div
                      key={row.days}
                      className="flex items-center justify-between text-xs sm:text-sm gap-2"
                    >
                      <span className="text-[#24211D]/70">{row.days}</span>
                      <span className="text-[#0E0D0B] font-medium whitespace-nowrap">
                        {row.time}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Direct WhatsApp & Call Booking Buttons */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <a
                href={buildWhatsAppUrl(
                  'Hello SK SALON! I would like to book an appointment.'
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="py-4 px-5 bg-[#0E0D0B] hover:bg-[#1C2A21] border border-[#25D366]/55 text-[#FCFBF8] text-[11px] uppercase tracking-[0.2em] font-medium flex items-center justify-center gap-2.5 transition-all duration-300"
              >
                <MessageCircle className="w-4 h-4 text-[#25D366] shrink-0" />
                <span>WhatsApp Book</span>
              </a>
              <a
                href={`tel:${SALON_INFO.phoneHref}`}
                className="py-4 px-5 gold-btn-gradient text-[#0E0D0B] text-[11px] uppercase tracking-[0.2em] font-semibold flex items-center justify-center gap-2.5 transition-transform duration-300 hover:-translate-y-0.5"
              >
                <Phone className="w-4 h-4 shrink-0" />
                <span>Call to Book</span>
              </a>
            </div>
          </motion.div>

          {/* Stylized Map Frame */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="lg:col-span-7 relative min-h-[380px] sm:min-h-[460px] bg-[#0E0D0B] border border-[#C6A45C]/40 overflow-hidden shadow-[0_20px_60px_rgba(14,13,11,0.08)]"
          >
            <iframe
              title="SK SALON Location Map"
              src={SALON_INFO.mapsEmbedUrl}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="w-full h-full min-h-[380px] sm:min-h-[460px] border-0 grayscale contrast-[1.08] opacity-90 hover:grayscale-0 hover:opacity-100 transition-all duration-700"
            />

            {/* Floating Gold-Edged Location Overlay */}
            <div className="absolute bottom-5 left-5 right-5 sm:right-auto sm:max-w-sm bg-[#0E0D0B]/92 backdrop-blur-md border border-[#C6A45C]/50 p-5 text-[#FCFBF8] flex items-center justify-between gap-4">
              <div>
                <p className="text-[10px] uppercase tracking-[0.26em] text-[#DFC488]">
                  SK SALON Wadala
                </p>
                <p className="text-xs text-[#FCFBF8]/80 mt-1">{SALON_INFO.addressLine2}</p>
              </div>
              <a
                href={SALON_INFO.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="shrink-0 px-4 py-2.5 gold-btn-gradient text-[#0E0D0B] text-[10px] uppercase tracking-[0.2em] font-semibold inline-flex items-center gap-1.5"
              >
                <span>Directions</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
