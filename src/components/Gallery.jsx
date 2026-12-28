import { useState, useEffect, useCallback, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ChevronLeft, ChevronRight, Expand } from 'lucide-react';
import { GALLERY_ITEMS } from '../data/salonData';

const GALLERY_FILTERS = ['All', 'Interior', 'Haircuts'];

function TiltGalleryCard({ item, index, onOpen }) {
  const cardRef = useRef(null);
  const [tilt, setTilt] = useState({ rotateX: 0, rotateY: 0, glareX: 50, glareY: 50, active: false });

  const handleMouseMove = (e) => {
    const el = cardRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;
    setTilt({
      rotateX: (0.5 - py) * 10,
      rotateY: (px - 0.5) * 10,
      glareX: px * 100,
      glareY: py * 100,
      active: true,
    });
  };

  const handleMouseLeave = () => {
    setTilt({ rotateX: 0, rotateY: 0, glareX: 50, glareY: 50, active: false });
  };

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 34, scale: 0.96 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, scale: 0.94 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{
        duration: 0.7,
        delay: Math.min(index * 0.1, 0.35),
        ease: [0.22, 1, 0.36, 1],
      }}
      style={{ perspective: 1100 }}
    >
      <button
        ref={cardRef}
        type="button"
        onClick={onOpen}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        aria-label={`View ${item.title}`}
        style={{
          transform: `rotateX(${tilt.rotateX}deg) rotateY(${tilt.rotateY}deg)`,
          transition: tilt.active
            ? 'transform 0.12s ease-out'
            : 'transform 0.65s cubic-bezier(0.22, 1, 0.36, 1)',
          transformStyle: 'preserve-3d',
        }}
        className="group relative w-full block overflow-hidden bg-[#161411] border border-[#C6A45C]/25 hover:border-[#C6A45C]/80 shadow-[0_18px_50px_rgba(0,0,0,0.45)] hover:shadow-[0_28px_75px_rgba(198,164,92,0.22)] text-left cursor-pointer"
      >
        {/* Photo frame */}
        <div className="relative aspect-[5/4] sm:aspect-[1/1] overflow-hidden bg-[#0E0D0B]">
          <img
            src={item.image}
            alt={item.alt}
            loading="lazy"
            className={`w-full h-full object-cover ${
              item.objectPosition || 'object-center'
            } transition-all duration-700 ease-out group-hover:scale-[1.09] brightness-[0.94] contrast-[1.04] group-hover:brightness-[1.04] group-hover:contrast-[1.08]`}
          />

          {/* Dynamic champagne-gold spotlight sheen following cursor */}
          <div
            className="absolute inset-0 pointer-events-none transition-opacity duration-300"
            style={{
              opacity: tilt.active ? 0.32 : 0,
              background: `radial-gradient(circle 280px at ${tilt.glareX}% ${tilt.glareY}%, rgba(232,210,161,0.55), transparent 70%)`,
              mixBlendMode: 'soft-light',
            }}
          />

          {/* Cinematic vignette that gently opens on hover */}
          <div className="absolute inset-0 bg-gradient-to-t from-[#0E0D0B]/90 via-[#0E0D0B]/20 to-[#0E0D0B]/30 opacity-80 group-hover:opacity-65 transition-opacity duration-500" />

          {/* Animated gold corner brackets */}
          <span className="pointer-events-none absolute top-4 left-4 w-5 h-5 border-t border-l border-[#DFC488]/0 group-hover:border-[#DFC488]/90 transition-all duration-500 -translate-x-1.5 -translate-y-1.5 group-hover:translate-x-0 group-hover:translate-y-0" />
          <span className="pointer-events-none absolute top-4 right-4 w-5 h-5 border-t border-r border-[#DFC488]/0 group-hover:border-[#DFC488]/90 transition-all duration-500 translate-x-1.5 -translate-y-1.5 group-hover:translate-x-0 group-hover:translate-y-0" />
          <span className="pointer-events-none absolute bottom-4 left-4 w-5 h-5 border-b border-l border-[#DFC488]/0 group-hover:border-[#DFC488]/90 transition-all duration-500 -translate-x-1.5 translate-y-1.5 group-hover:translate-x-0 group-hover:translate-y-0" />
          <span className="pointer-events-none absolute bottom-4 right-4 w-5 h-5 border-b border-r border-[#DFC488]/0 group-hover:border-[#DFC488]/90 transition-all duration-500 translate-x-1.5 translate-y-1.5 group-hover:translate-x-0 group-hover:translate-y-0" />

          {/* Gold index badge */}
          <div className="absolute top-5 left-5 bg-[#0E0D0B]/75 backdrop-blur-sm border border-[#C6A45C]/45 px-3 py-1 transition-transform duration-500 group-hover:translate-x-1 group-hover:translate-y-1">
            <span className="text-[10px] tracking-[0.26em] text-[#DFC488] font-medium">
              {item.index}
            </span>
          </div>

          {/* Expand icon */}
          <div className="absolute top-5 right-5 w-10 h-10 border border-[#C6A45C]/50 bg-[#0E0D0B]/70 backdrop-blur-sm flex items-center justify-center opacity-0 group-hover:opacity-100 scale-90 group-hover:scale-100 transition-all duration-300">
            <Expand className="w-4 h-4 text-[#DFC488]" />
          </div>

          {/* Floating editorial caption */}
          <div className="absolute bottom-6 left-6 right-6 transform translate-y-1 group-hover:translate-y-0 transition-transform duration-500">
            <span className="inline-flex items-center gap-2 text-[10px] uppercase tracking-[0.28em] text-[#DFC488]">
              <span className="h-[1px] w-5 bg-[#C6A45C] transition-all duration-500 group-hover:w-8" />
              <span>{item.category}</span>
            </span>
            <h3 className="mt-1.5 font-serif text-2xl sm:text-3xl text-[#FCFBF8] tracking-[0.02em]">
              {item.title}
            </h3>
            {item.subtitle && (
              <p className="mt-1 text-xs text-[#FCFBF8]/70 font-light tracking-[0.06em] opacity-80 group-hover:opacity-100 transition-opacity">
                {item.subtitle}
              </p>
            )}
          </div>
        </div>
      </button>
    </motion.div>
  );
}

export default function Gallery() {
  const [filter, setFilter] = useState('All');
  const [selectedIndex, setSelectedIndex] = useState(null);

  const visibleItems =
    filter === 'All'
      ? GALLERY_ITEMS
      : GALLERY_ITEMS.filter((item) => item.category === filter);

  const closeLightbox = useCallback(() => setSelectedIndex(null), []);

  const showPrev = useCallback(() => {
    setSelectedIndex((prev) =>
      prev === null ? null : (prev - 1 + visibleItems.length) % visibleItems.length
    );
  }, [visibleItems.length]);

  const showNext = useCallback(() => {
    setSelectedIndex((prev) =>
      prev === null ? null : (prev + 1) % visibleItems.length
    );
  }, [visibleItems.length]);

  useEffect(() => {
    if (selectedIndex === null) return;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') closeLightbox();
      if (e.key === 'ArrowLeft') showPrev();
      if (e.key === 'ArrowRight') showNext();
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [selectedIndex, closeLightbox, showPrev, showNext]);

  return (
    <section
      id="gallery"
      className="relative bg-[#0E0D0B] text-[#FCFBF8] py-24 sm:py-32 overflow-hidden"
    >
      {/* Subtle golden glow */}
      <div
        className="absolute top-0 left-1/2 -translate-x-1/2 w-[820px] h-[380px] pointer-events-none opacity-25"
        style={{
          background:
            'radial-gradient(ellipse at center, rgba(198,164,92,0.4) 0%, rgba(14,13,11,0) 70%)',
        }}
      />

      <div className="relative z-10 max-w-6xl mx-auto px-6 lg:px-10">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-8 mb-14">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.7 }}
          >
            <div className="inline-flex items-center gap-3 mb-4">
              <span className="h-[1px] w-10 bg-[#C6A45C]" />
              <span className="text-[11px] uppercase tracking-[0.3em] text-[#DFC488] font-medium">
                Gallery
              </span>
            </div>
            <h2 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-normal text-[#FCFBF8] leading-[1.06]">
              Inside the <span className="italic gold-text-gradient">sanctuary.</span>
            </h2>
            <p className="mt-4 text-sm text-[#FCFBF8]/65 font-light max-w-md leading-relaxed">
              Real moments from SK SALON Wadala—hover to explore each frame, or click to view
              in fullscreen.
            </p>
          </motion.div>

          {/* Animated filter tabs */}
          <div className="flex items-center gap-2" role="tablist" aria-label="Filter gallery">
            {GALLERY_FILTERS.map((cat) => {
              const active = filter === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => {
                    setFilter(cat);
                    setSelectedIndex(null);
                  }}
                  className={`relative px-5 py-2.5 text-[11px] uppercase tracking-[0.22em] border transition-all duration-300 cursor-pointer ${
                    active
                      ? 'text-[#0E0D0B] border-[#C6A45C] font-semibold'
                      : 'border-[#FCFBF8]/20 text-[#FCFBF8]/75 hover:border-[#C6A45C]/70 hover:text-[#DFC488]'
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="gallery-filter-pill"
                      className="absolute inset-0 bg-[#C6A45C] -z-10"
                      transition={{ type: 'spring', stiffness: 360, damping: 32 }}
                    />
                  )}
                  {cat}
                </button>
              );
            })}
          </div>
        </div>

        {/* 3D Interactive Luxury Gallery Grid */}
        <motion.div
          layout
          className="grid grid-cols-1 sm:grid-cols-2 gap-7 sm:gap-9"
        >
          <AnimatePresence mode="popLayout">
            {visibleItems.map((item, idx) => (
              <TiltGalleryCard
                key={item.id}
                item={item}
                index={idx}
                onOpen={() => setSelectedIndex(idx)}
              />
            ))}
          </AnimatePresence>
        </motion.div>
      </div>

      {/* Fullscreen Animated Lightbox Modal */}
      <AnimatePresence>
        {selectedIndex !== null && visibleItems[selectedIndex] && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.28 }}
            className="fixed inset-0 z-[70] bg-[#0E0D0B]/95 backdrop-blur-lg flex items-center justify-center p-4 sm:p-10"
            onClick={closeLightbox}
            role="dialog"
            aria-modal="true"
            aria-label={visibleItems[selectedIndex].title}
          >
            <button
              type="button"
              onClick={closeLightbox}
              className="absolute top-5 right-5 w-11 h-11 border border-[#FCFBF8]/25 hover:border-[#C6A45C] text-[#FCFBF8] hover:text-[#DFC488] flex items-center justify-center transition-colors cursor-pointer z-20"
              aria-label="Close gallery preview"
            >
              <X className="w-5 h-5" />
            </button>

            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                showPrev();
              }}
              className="absolute left-3 sm:left-8 top-1/2 -translate-y-1/2 w-11 h-11 border border-[#FCFBF8]/25 hover:border-[#C6A45C] bg-[#0E0D0B]/60 text-[#FCFBF8] hover:text-[#DFC488] flex items-center justify-center transition-colors cursor-pointer z-20"
              aria-label="Previous image"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>

            <motion.div
              key={visibleItems[selectedIndex].id}
              initial={{ opacity: 0, scale: 0.9, y: 18 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.92, y: -12 }}
              transition={{ type: 'spring', stiffness: 280, damping: 28 }}
              className="relative max-w-4xl w-full max-h-[84vh] flex flex-col items-center"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="p-2 border border-[#C6A45C]/40 bg-[#14120F] shadow-[0_30px_90px_rgba(0,0,0,0.65)]">
                <img
                  src={visibleItems[selectedIndex].image}
                  alt={visibleItems[selectedIndex].alt}
                  className="max-h-[70vh] w-auto object-contain"
                />
              </div>
              <div className="mt-5 text-center">
                <p className="text-[10px] uppercase tracking-[0.28em] text-[#C6A45C]">
                  {visibleItems[selectedIndex].category} · {selectedIndex + 1} /{' '}
                  {visibleItems.length}
                </p>
                <p className="font-serif text-2xl sm:text-3xl text-[#FCFBF8] mt-1">
                  {visibleItems[selectedIndex].title}
                </p>
              </div>
            </motion.div>

            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                showNext();
              }}
              className="absolute right-3 sm:right-8 top-1/2 -translate-y-1/2 w-11 h-11 border border-[#FCFBF8]/25 hover:border-[#C6A45C] bg-[#0E0D0B]/60 text-[#FCFBF8] hover:text-[#DFC488] flex items-center justify-center transition-colors cursor-pointer z-20"
              aria-label="Next image"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
