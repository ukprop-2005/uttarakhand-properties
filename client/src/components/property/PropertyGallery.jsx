import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ChevronLeft, ChevronRight, Expand, X } from 'lucide-react';
import { FALLBACK_PROPERTY_IMAGE } from '../../utils/constants';

export const PropertyGallery = ({ images = [], title = 'Property' }) => {
  const list = images.length > 0 ? images : [{ url: FALLBACK_PROPERTY_IMAGE, caption: title }];
  const [activeIdx, setActiveIdx] = useState(0);
  const [lightboxOpen, setLightboxOpen] = useState(false);

  const goPrev = () => setActiveIdx((prev) => (prev - 1 + list.length) % list.length);
  const goNext = () => setActiveIdx((prev) => (prev + 1) % list.length);

  return (
    <>
      <div className="space-y-3">
        {/* Main Image Stage */}
        <div className="group relative aspect-[16/9] overflow-hidden rounded-sm bg-navy-950">
          <AnimatePresence mode="wait">
            <motion.img
              key={list[activeIdx]?.url}
              src={list[activeIdx]?.url || FALLBACK_PROPERTY_IMAGE}
              alt={list[activeIdx]?.caption || title}
              initial={{ opacity: 0.35, scale: 1.03 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0.35 }}
              transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
              onError={(e) => {
                e.currentTarget.src = FALLBACK_PROPERTY_IMAGE;
              }}
              className="h-full w-full object-cover"
            />
          </AnimatePresence>

          <button
            type="button"
            onClick={() => setLightboxOpen(true)}
            className="absolute right-4 top-4 inline-flex items-center gap-1.5 rounded-sm bg-navy-950/70 px-3 py-1.5 text-xs font-medium text-white backdrop-blur-sm transition hover:bg-gold-500 hover:text-navy-950"
          >
            <Expand className="h-3.5 w-3.5" />
            Full View
          </button>

          {list.length > 1 && (
            <>
              <button
                type="button"
                onClick={goPrev}
                aria-label="Previous photo"
                className="absolute left-4 top-1/2 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-navy-950/70 text-white backdrop-blur-sm transition hover:bg-gold-500 hover:text-navy-950"
              >
                <ChevronLeft className="h-5 w-5" />
              </button>
              <button
                type="button"
                onClick={goNext}
                aria-label="Next photo"
                className="absolute right-4 top-1/2 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-navy-950/70 text-white backdrop-blur-sm transition hover:bg-gold-500 hover:text-navy-950"
              >
                <ChevronRight className="h-5 w-5" />
              </button>
            </>
          )}

          <div className="absolute bottom-4 left-4 flex items-center gap-2">
            <span className="rounded-sm bg-navy-950/75 px-3 py-1 text-xs font-medium text-white backdrop-blur-sm">
              {activeIdx + 1} / {list.length}
            </span>
            {list[activeIdx]?.caption && (
              <span className="hidden rounded-sm bg-navy-950/65 px-3 py-1 text-xs text-slate-200 backdrop-blur-sm sm:inline">
                {list[activeIdx].caption}
              </span>
            )}
          </div>
        </div>

        {/* Thumbnails */}
        {list.length > 1 && (
          <div className="grid grid-cols-4 gap-2.5 sm:grid-cols-6">
            {list.map((img, idx) => (
              <button
                key={`${img.url}-${idx}`}
                type="button"
                onClick={() => setActiveIdx(idx)}
                className={`relative aspect-[4/3] overflow-hidden rounded-sm border-2 transition-all ${
                  idx === activeIdx
                    ? 'border-gold-500 ring-2 ring-gold-500/25'
                    : 'border-transparent opacity-70 hover:opacity-100'
                }`}
              >
                <img
                  src={img.url}
                  alt={img.caption || `${title} thumbnail ${idx + 1}`}
                  className="h-full w-full object-cover"
                />
              </button>
            ))}
          </div>
        )}
      </div>

      {/* Fullscreen Lightbox */}
      <AnimatePresence>
        {lightboxOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[120] flex items-center justify-center bg-navy-950/95 p-4 backdrop-blur-sm"
            onClick={() => setLightboxOpen(false)}
          >
            <button
              type="button"
              onClick={() => setLightboxOpen(false)}
              className="absolute right-5 top-5 rounded-full bg-white/10 p-2.5 text-white hover:bg-gold-500 hover:text-navy-950"
              aria-label="Close fullscreen view"
            >
              <X className="h-6 w-6" />
            </button>

            <div
              className="relative max-h-[85vh] max-w-5xl"
              onClick={(e) => e.stopPropagation()}
            >
              <img
                src={list[activeIdx]?.url || FALLBACK_PROPERTY_IMAGE}
                alt={list[activeIdx]?.caption || title}
                className="max-h-[82vh] w-auto rounded-sm object-contain"
              />
              {list.length > 1 && (
                <>
                  <button
                    type="button"
                    onClick={goPrev}
                    className="absolute left-3 top-1/2 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-navy-950/80 text-white hover:bg-gold-500 hover:text-navy-950"
                    aria-label="Previous image"
                  >
                    <ChevronLeft className="h-6 w-6" />
                  </button>
                  <button
                    type="button"
                    onClick={goNext}
                    className="absolute right-3 top-1/2 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-navy-950/80 text-white hover:bg-gold-500 hover:text-navy-950"
                    aria-label="Next image"
                  >
                    <ChevronRight className="h-6 w-6" />
                  </button>
                </>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};
