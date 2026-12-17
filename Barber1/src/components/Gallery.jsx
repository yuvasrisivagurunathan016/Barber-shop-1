import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Maximize2, X, ChevronLeft, ChevronRight, Camera } from 'lucide-react';
import { SALON_GALLERY, SALON_PALETTE_SWATCHES } from '../data/salonData';

export function Gallery() {
  const [activeIndex, setActiveIndex] = useState(null);

  useEffect(() => {
    const onKeyDown = (e) => {
      if (activeIndex === null) return;
      if (e.key === 'Escape') setActiveIndex(null);
      if (e.key === 'ArrowRight') {
        setActiveIndex((prev) => (prev + 1) % SALON_GALLERY.length);
      }
      if (e.key === 'ArrowLeft') {
        setActiveIndex((prev) => (prev - 1 + SALON_GALLERY.length) % SALON_GALLERY.length);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [activeIndex]);

  const activePhoto = activeIndex !== null ? SALON_GALLERY[activeIndex] : null;
  const [workstation, reception, storefront] = SALON_GALLERY;

  return (
    <section id="gallery" className="py-20 sm:py-28 bg-salon-alabaster">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.55 }}
          className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14"
        >
          <div className="space-y-3 max-w-2xl">
            <div className="inline-flex items-center gap-2 font-display text-xs font-semibold uppercase tracking-[0.22em] text-salon-crimson">
              <Camera className="w-3.5 h-3.5" />
              <span>Real Salon Photographs</span>
            </div>
            <h2 className="font-display font-bold text-3xl sm:text-4xl lg:text-5xl text-salon-ink tracking-tight">
              Inside Our Peelamedu Studio
            </h2>
          </div>
          <p className="text-salon-muted text-sm sm:text-base max-w-md leading-relaxed">
            Genuine views of our styling chair, fluted sage-slate walls, reception desk, and
            Vetrilaikara Street storefront—click any photograph to inspect up close.
          </p>
        </motion.div>

        {/* Asymmetrical Editorial Gallery Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Featured Primary Interior Photograph */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.55 }}
            className="lg:col-span-5 flex flex-col"
          >
            <button
              type="button"
              onClick={() => setActiveIndex(0)}
              className="group relative text-left rounded-2xl overflow-hidden bg-white border border-salon-sage/20 shadow-card p-3 flex-1 flex flex-col focus:outline-none focus-visible:ring-2 focus-visible:ring-salon-crimson"
            >
              <div className="relative aspect-[3/4] w-full rounded-xl overflow-hidden bg-salon-mist">
                <img
                  src={workstation.src}
                  alt={workstation.alt}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-salon-ink/60 via-transparent to-transparent opacity-80 group-hover:opacity-90 transition-opacity" />
                <span className="absolute top-3 left-3 bg-white/95 text-salon-ink text-[11px] font-bold uppercase tracking-wider px-3 py-1 rounded-full shadow-sm">
                  {workstation.category}
                </span>
                <span className="absolute top-3 right-3 w-9 h-9 rounded-full bg-salon-ink/70 text-white flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                  <Maximize2 className="w-4 h-4" />
                </span>
              </div>
              <div className="pt-4 px-2 pb-2">
                <h3 className="font-display font-bold text-xl text-salon-ink group-hover:text-salon-crimson transition-colors">
                  {workstation.title}
                </h3>
                <p className="text-sm text-salon-muted mt-1.5 leading-relaxed">
                  {workstation.caption}
                </p>
              </div>
            </button>
          </motion.div>

          {/* Secondary Asymmetrical Pair */}
          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-8">
            {[reception, storefront].map((photo, offset) => {
              const photoIdx = offset + 1;
              return (
                <motion.div
                  key={photo.id}
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{ duration: 0.55, delay: 0.1 * photoIdx }}
                  className="flex flex-col"
                >
                  <button
                    type="button"
                    onClick={() => setActiveIndex(photoIdx)}
                    className="group relative text-left rounded-2xl overflow-hidden bg-white border border-salon-sage/20 shadow-soft hover:shadow-card transition-shadow p-3 flex-1 flex flex-col focus:outline-none focus-visible:ring-2 focus-visible:ring-salon-crimson"
                  >
                    <div className="relative aspect-[3/4] w-full rounded-xl overflow-hidden bg-salon-mist">
                      <img
                        src={photo.src}
                        alt={photo.alt}
                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                        loading="lazy"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-salon-ink/50 via-transparent to-transparent opacity-75 group-hover:opacity-90 transition-opacity" />
                      <span className="absolute top-3 left-3 bg-white/95 text-salon-ink text-[11px] font-bold uppercase tracking-wider px-3 py-1 rounded-full shadow-sm">
                        {photo.category}
                      </span>
                      <span className="absolute top-3 right-3 w-9 h-9 rounded-full bg-salon-ink/70 text-white flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                        <Maximize2 className="w-4 h-4" />
                      </span>
                    </div>
                    <div className="pt-4 px-2 pb-2">
                      <h3 className="font-display font-bold text-lg text-salon-ink group-hover:text-salon-crimson transition-colors">
                        {photo.title}
                      </h3>
                      <p className="text-sm text-salon-muted mt-1.5 leading-relaxed">
                        {photo.caption}
                      </p>
                    </div>
                  </button>
                </motion.div>
              );
            })}
          </div>
        </div>

        {/* Authentic Interior Palette Strip */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5 }}
          className="mt-12 bg-white rounded-2xl p-6 sm:p-7 border border-salon-sage/20 shadow-soft"
        >
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-5">
            <h3 className="font-display font-bold text-base sm:text-lg text-salon-ink">
              Crafted Around Our Real Salon Palette
            </h3>
            <span className="text-xs text-salon-muted">
              Sampled directly from the salon&apos;s interior finishes &amp; signage
            </span>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-5 gap-4">
            {SALON_PALETTE_SWATCHES.map((swatch) => (
              <div key={swatch.name} className="flex items-center gap-3">
                <span
                  className="w-9 h-9 rounded-lg border border-salon-ink/10 shrink-0 shadow-sm"
                  style={{ backgroundColor: swatch.hex }}
                  aria-hidden="true"
                />
                <div className="min-w-0">
                  <p className="font-display font-semibold text-xs text-salon-ink truncate">
                    {swatch.name}
                  </p>
                  <p className="text-[11px] text-salon-muted truncate">{swatch.source}</p>
                </div>
              </div>
            ))}
          </div>
        </motion.div>
      </div>

      {/* Interactive Lightbox Modal */}
      <AnimatePresence>
        {activePhoto && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setActiveIndex(null)}
            className="fixed inset-0 z-50 bg-salon-ink/90 backdrop-blur-sm flex items-center justify-center p-4"
            role="dialog"
            aria-modal="true"
            aria-label={activePhoto.title}
          >
            <motion.div
              initial={{ scale: 0.94, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.94, opacity: 0 }}
              transition={{ duration: 0.2 }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-w-lg w-full bg-white rounded-2xl overflow-hidden shadow-2xl"
            >
              <button
                type="button"
                onClick={() => setActiveIndex(null)}
                className="absolute top-3 right-3 z-20 w-9 h-9 rounded-full bg-salon-ink/80 text-white hover:bg-salon-crimson flex items-center justify-center transition-colors"
                aria-label="Close image preview"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="relative aspect-[3/4] w-full bg-salon-ink">
                <img
                  src={activePhoto.src}
                  alt={activePhoto.alt}
                  className="w-full h-full object-contain"
                />
                <button
                  type="button"
                  onClick={() =>
                    setActiveIndex(
                      (activeIndex - 1 + SALON_GALLERY.length) % SALON_GALLERY.length
                    )
                  }
                  className="absolute left-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white/90 hover:bg-white text-salon-ink flex items-center justify-center shadow-lg transition-colors"
                  aria-label="Previous salon photograph"
                >
                  <ChevronLeft className="w-5 h-5" />
                </button>
                <button
                  type="button"
                  onClick={() => setActiveIndex((activeIndex + 1) % SALON_GALLERY.length)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white/90 hover:bg-white text-salon-ink flex items-center justify-center shadow-lg transition-colors"
                  aria-label="Next salon photograph"
                >
                  <ChevronRight className="w-5 h-5" />
                </button>
              </div>

              <div className="p-5 bg-white border-t border-salon-sage/15">
                <span className="text-[11px] font-bold uppercase tracking-widest text-salon-crimson">
                  {activePhoto.category}
                </span>
                <h4 className="font-display font-bold text-lg text-salon-ink mt-0.5">
                  {activePhoto.title}
                </h4>
                <p className="text-sm text-salon-muted mt-1">{activePhoto.caption}</p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
