import { ArrowUp, MessageCircle, Phone } from 'lucide-react';
import { SALON_INFO, SERVICES, buildWhatsAppUrl } from '../data/salonData';

export default function Footer() {
  const scrollTo = (id) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const scrollToTop = () => window.scrollTo({ top: 0, behavior: 'smooth' });

  return (
    <footer className="bg-[#0E0D0B] text-[#FCFBF8] border-t border-[#C6A45C]/30">
      <div className="max-w-7xl mx-auto px-6 lg:px-10 pt-20 pb-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12 pb-16 border-b border-[#FCFBF8]/12">
          {/* Brand Column */}
          <div className="lg:col-span-4 space-y-5">
            <div className="flex items-center gap-3.5">
              <div className="relative w-11 h-11 flex items-center justify-center border border-[#C6A45C]/70">
                <span className="font-serif text-xl font-medium tracking-[0.06em] text-[#DFC488]">
                  {SALON_INFO.monogram}
                </span>
                <span className="absolute -bottom-1 -right-1 w-2 h-2 bg-[#C6A45C]" />
              </div>
              <div>
                <p className="font-serif text-2xl tracking-[0.22em] text-[#FCFBF8]">
                  {SALON_INFO.brandName}
                </p>
                <p className="text-[9px] uppercase tracking-[0.34em] text-[#C6A45C] mt-0.5">
                  {SALON_INFO.tagline}
                </p>
              </div>
            </div>

            <p className="text-sm text-[#FCFBF8]/65 font-light leading-relaxed max-w-sm">
              A luxury destination dedicated to timeless cutting, luminous
              colour, restorative care, and classic grooming.
            </p>

            {/* WhatsApp & Call Booking Actions */}
            <div className="flex flex-wrap items-center gap-3 pt-2">
              <a
                href={buildWhatsAppUrl(
                  'Hello SK SALON! I would like to book an appointment.'
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="px-4 py-2.5 border border-[#25D366]/50 hover:bg-[#25D366] text-[#25D366] hover:text-[#0E0D0B] text-[10px] uppercase tracking-[0.2em] font-medium inline-flex items-center gap-2 transition-colors"
              >
                <MessageCircle className="w-3.5 h-3.5" />
                <span>WhatsApp</span>
              </a>
              <a
                href={`tel:${SALON_INFO.phoneHref}`}
                className="px-4 py-2.5 border border-[#C6A45C]/60 hover:bg-[#C6A45C] text-[#DFC488] hover:text-[#0E0D0B] text-[10px] uppercase tracking-[0.2em] font-medium inline-flex items-center gap-2 transition-colors"
              >
                <Phone className="w-3.5 h-3.5" />
                <span>Call Now</span>
              </a>
            </div>
          </div>

          {/* Navigation Links */}
          <div className="lg:col-span-2">
            <h4 className="text-[11px] uppercase tracking-[0.26em] text-[#DFC488] font-medium mb-5">
              Explore
            </h4>
            <ul className="space-y-3 text-sm text-[#FCFBF8]/70 font-light">
              {[
                ['home', 'Home'],
                ['about', 'About Us'],
                ['services', 'Our Services'],
                ['gallery', 'Gallery'],
                ['contact', 'Contact Us'],
              ].map(([id, label]) => (
                <li key={id}>
                  <button
                    type="button"
                    onClick={() => scrollTo(id)}
                    className="hover:text-[#DFC488] transition-colors cursor-pointer"
                  >
                    {label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Strictly the 9 Services — click to book via WhatsApp */}
          <div className="lg:col-span-3">
            <h4 className="text-[11px] uppercase tracking-[0.26em] text-[#DFC488] font-medium mb-5">
              Our Services
            </h4>
            <ul className="grid grid-cols-1 gap-2.5 text-sm text-[#FCFBF8]/70 font-light">
              {SERVICES.map((service) => (
                <li key={service.id}>
                  <a
                    href={buildWhatsAppUrl(
                      `Hello SK SALON! I would like to book an appointment for ${service.name}.`
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-[#DFC488] transition-colors"
                  >
                    {service.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Column */}
          <div className="lg:col-span-3">
            <h4 className="text-[11px] uppercase tracking-[0.26em] text-[#DFC488] font-medium mb-5">
              Visit Us
            </h4>
            <div className="space-y-3.5 text-sm text-[#FCFBF8]/70 font-light">
              <p>
                {SALON_INFO.addressLine1}
                <br />
                {SALON_INFO.addressLine2}
              </p>
              <a
                href={`tel:${SALON_INFO.phoneHref}`}
                className="block hover:text-[#DFC488] transition-colors"
              >
                {SALON_INFO.phoneDisplay}
              </a>
              <a
                href={`mailto:${SALON_INFO.email}`}
                className="block hover:text-[#DFC488] transition-colors"
              >
                {SALON_INFO.email}
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Copyright Row */}
        <div className="pt-8 pb-10 sm:pb-0 sm:pr-40 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#FCFBF8]/50 tracking-[0.1em]">
          <p>© {new Date().getFullYear()} {SALON_INFO.brandName}. All rights reserved.</p>
          <button
            type="button"
            onClick={scrollToTop}
            className="inline-flex items-center gap-2 uppercase tracking-[0.24em] text-[#DFC488] hover:text-[#FCFBF8] transition-colors cursor-pointer"
          >
            <span>Back to Top</span>
            <ArrowUp className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </footer>
  );
}
