import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, MessageCircle, Phone } from 'lucide-react';
import { SALON_INFO, buildWhatsAppUrl } from '../data/salonData';

const NAV_LINKS = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About Us' },
  { id: 'services', label: 'Our Services' },
  { id: 'gallery', label: 'Gallery' },
  { id: 'contact', label: 'Contact Us' },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('home');

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 40);

      const sectionIds = NAV_LINKS.map((l) => l.id);
      const scrollPos = window.scrollY + 140;

      for (let i = sectionIds.length - 1; i >= 0; i--) {
        const el = document.getElementById(sectionIds[i]);
        if (el && el.offsetTop <= scrollPos) {
          setActiveSection(sectionIds[i]);
          break;
        }
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    if (mobileOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileOpen]);

  const scrollTo = (id) => {
    setMobileOpen(false);
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          scrolled
            ? 'bg-[#0E0D0B]/92 backdrop-blur-md border-b border-[#C6A45C]/20 py-3.5 shadow-[0_10px_40px_rgba(0,0,0,0.28)]'
            : 'bg-gradient-to-b from-[#0E0D0B]/75 via-[#0E0D0B]/30 to-transparent py-5'
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 lg:px-10 flex items-center justify-between">
          {/* Brand Monogram & Wordmark */}
          <button
            type="button"
            onClick={() => scrollTo('home')}
            className="flex items-center gap-3.5 group text-left cursor-pointer"
            aria-label="SK SALON Home"
          >
            <div className="relative w-10 h-10 flex items-center justify-center border border-[#C6A45C]/70 group-hover:border-[#E8D2A1] transition-colors">
              <span className="font-serif text-lg font-medium tracking-[0.06em] text-[#DFC488]">
                {SALON_INFO.monogram}
              </span>
              <span className="absolute -bottom-1 -right-1 w-2 h-2 bg-[#C6A45C]" />
            </div>
            <div className="flex flex-col leading-none">
              <span className="font-serif text-xl sm:text-2xl tracking-[0.22em] text-[#FCFBF8] font-medium">
                {SALON_INFO.brandName}
              </span>
              <span className="text-[9px] uppercase tracking-[0.34em] text-[#C6A45C] mt-1 hidden sm:block">
                Luxury Hair Atelier
              </span>
            </div>
          </button>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-8" aria-label="Main navigation">
            {NAV_LINKS.map((link) => {
              const isActive = activeSection === link.id;
              return (
                <button
                  key={link.id}
                  type="button"
                  onClick={() => scrollTo(link.id)}
                  className={`relative text-[11px] uppercase tracking-[0.2em] transition-colors cursor-pointer py-1 ${
                    isActive
                      ? 'text-[#DFC488]'
                      : 'text-[#FCFBF8]/80 hover:text-[#FCFBF8]'
                  }`}
                >
                  {link.label}
                  {isActive && (
                    <motion.span
                      layoutId="nav-active-underline"
                      className="absolute left-0 right-0 -bottom-0.5 h-[1px] bg-[#C6A45C]"
                      transition={{ type: 'spring', stiffness: 350, damping: 30 }}
                    />
                  )}
                </button>
              );
            })}
          </nav>

          {/* Desktop CTA + Mobile Toggle */}
          <div className="flex items-center gap-4">
            <a
              href={buildWhatsAppUrl(
                'Hello SK SALON! I would like to book an appointment.'
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden md:inline-flex items-center gap-2 px-5 py-2.5 border border-[#C6A45C]/80 bg-[#C6A45C]/10 hover:bg-[#C6A45C] text-[#FCFBF8] hover:text-[#0E0D0B] text-[11px] uppercase tracking-[0.2em] font-medium transition-all duration-300"
            >
              <MessageCircle className="w-3.5 h-3.5 text-[#25D366]" />
              <span>WhatsApp Book</span>
            </a>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              className="lg:hidden w-10 h-10 flex items-center justify-center border border-[#C6A45C]/40 text-[#FCFBF8] hover:border-[#C6A45C] transition-colors cursor-pointer"
              aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
              aria-expanded={mobileOpen}
            >
              {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Navigation Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-0 z-[45] lg:hidden bg-[#0E0D0B]/98 backdrop-blur-xl flex flex-col justify-between pt-28 pb-10 px-8"
          >
            <nav className="flex flex-col gap-5" aria-label="Mobile navigation">
              {NAV_LINKS.map((link, i) => (
                <motion.button
                  key={link.id}
                  type="button"
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.05 * i, duration: 0.35 }}
                  onClick={() => scrollTo(link.id)}
                  className="text-left font-serif text-3xl tracking-[0.06em] text-[#FCFBF8] hover:text-[#C6A45C] transition-colors border-b border-[#FCFBF8]/10 pb-3.5 flex items-center justify-between cursor-pointer"
                >
                  <span>{link.label}</span>
                  <span className="font-sans text-[11px] tracking-[0.25em] text-[#C6A45C]">
                    0{i + 1}
                  </span>
                </motion.button>
              ))}
            </nav>

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.28 }}
              className="space-y-5"
            >
              <div className="grid grid-cols-2 gap-3">
                <a
                  href={buildWhatsAppUrl(
                    'Hello SK SALON! I would like to book an appointment.'
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => setMobileOpen(false)}
                  className="py-4 bg-[#1C2A21] border border-[#25D366]/55 text-[#FCFBF8] text-[11px] uppercase tracking-[0.2em] font-semibold flex items-center justify-center gap-2"
                >
                  <MessageCircle className="w-4 h-4 text-[#25D366]" />
                  <span>WhatsApp</span>
                </a>
                <a
                  href={`tel:${SALON_INFO.phoneHref}`}
                  onClick={() => setMobileOpen(false)}
                  className="py-4 gold-btn-gradient text-[#0E0D0B] text-[11px] uppercase tracking-[0.2em] font-semibold flex items-center justify-center gap-2"
                >
                  <Phone className="w-4 h-4" />
                  <span>Call Now</span>
                </a>
              </div>
              <div className="flex flex-col gap-1 text-center text-xs text-[#FCFBF8]/60 tracking-[0.08em]">
                <span>{SALON_INFO.phoneDisplay}</span>
                <span>{SALON_INFO.addressLine2}</span>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
