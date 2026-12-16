import { useState, useEffect, useCallback, CSSProperties } from 'react';
import { ChevronLeft, ChevronRight, Maximize2, X } from 'lucide-react';
import { GALLERY_PHOTOS, GalleryCategory, GalleryPhotoItem } from '../data/schoolContent';
import { SchoolMediaFrame } from './SchoolMediaFrame';

type FilterValue = 'All Photos' | GalleryCategory;

const FILTER_OPTIONS: FilterValue[] = [
  'All Photos',
  'MTN Competition',
  'Spelling Bee',
  'Classroom & School Life',
];

const ASPECT_HEIGHT_CLASS: Record<GalleryPhotoItem['aspect'], string> = {
  tall: 'aspect-[4/5]',
  wide: 'aspect-[4/3]',
  square: 'aspect-square',
};

export function GallerySection() {
  const [activeFilter, setActiveFilter] = useState<FilterValue>('All Photos');
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const filteredPhotos =
    activeFilter === 'All Photos'
      ? GALLERY_PHOTOS
      : GALLERY_PHOTOS.filter((item) => item.category === activeFilter);

  const activePhoto =
    lightboxIndex !== null && filteredPhotos[lightboxIndex]
      ? filteredPhotos[lightboxIndex]
      : null;

  const closeLightbox = useCallback(() => {
    setLightboxIndex(null);
  }, []);

  const showPrev = useCallback(() => {
    setLightboxIndex((prev) => {
      if (prev === null || filteredPhotos.length === 0) return null;
      return (prev - 1 + filteredPhotos.length) % filteredPhotos.length;
    });
  }, [filteredPhotos.length]);

  const showNext = useCallback(() => {
    setLightboxIndex((prev) => {
      if (prev === null || filteredPhotos.length === 0) return null;
      return (prev + 1) % filteredPhotos.length;
    });
  }, [filteredPhotos.length]);

  useEffect(() => {
    if (lightboxIndex === null) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') closeLightbox();
      if (event.key === 'ArrowLeft') showPrev();
      if (event.key === 'ArrowRight') showNext();
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [lightboxIndex, closeLightbox, showPrev, showNext]);

  const handleFilterChange = (category: FilterValue) => {
    setActiveFilter(category);
    setLightboxIndex(null);
  };

  return (
    <section id="gallery" className="py-16 sm:py-24 bg-[#F4F8FC] border-y border-[#D8E3EE]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header + Filter Controls */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <div data-reveal className="max-w-2xl">
            <p className="text-xs font-semibold tracking-widest uppercase text-[#B91C1C] mb-2">
              School & Competition Gallery
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#132B4F] tracking-tight">
              Moments from Competitions and Daily Learning
            </h2>
            <p className="mt-3 text-base text-[#475569] leading-relaxed">
              Explore highlights from our students at the MTN mPulse Spelling Bee, Millicent
              Ukachukwu’s Spelling Bee, practical classroom lessons, and daily school life. Select
              any photograph to view it full screen.
            </p>
          </div>

          {/* Interactive Filter Controls */}
          <div
            data-reveal
            style={{ '--reveal-delay': '100ms' } as CSSProperties}
            role="tablist"
            aria-label="Filter gallery photos by category"
            className="flex flex-wrap items-center gap-1.5 p-1.5 bg-white border border-[#D8E3EE] rounded-xl self-start lg:self-auto"
          >
            {FILTER_OPTIONS.map((option) => {
              const isActive = activeFilter === option;
              const count =
                option === 'All Photos'
                  ? GALLERY_PHOTOS.length
                  : GALLERY_PHOTOS.filter((p) => p.category === option).length;

              return (
                <button
                  key={option}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => handleFilterChange(option)}
                  className={`px-3.5 py-2 min-h-[40px] text-xs sm:text-sm font-medium rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B91C1C] ${
                    isActive
                      ? 'bg-[#132B4F] text-white'
                      : 'text-[#334155] hover:text-[#132B4F] hover:bg-[#F4F8FC]'
                  }`}
                >
                  <span>{option}</span>
                  <span
                    className={`ml-1.5 text-[11px] tabular-nums ${
                      isActive ? 'text-[#7EC4EE]' : 'text-[#64748B]'
                    }`}
                  >
                    ({count})
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Masonry-Style Grid */}
        {filteredPhotos.length === 0 ? (
          <div className="bg-white border border-[#D8E3EE] rounded-2xl p-12 text-center">
            <p className="text-base font-medium text-[#132B4F]">
              No photographs listed under this category yet.
            </p>
            <p className="mt-1 text-sm text-[#475569]">
              Add photos to <code className="font-mono text-xs">GALLERY_PHOTOS</code> to display
              them here.
            </p>
          </div>
        ) : (
          <div className="columns-1 sm:columns-2 lg:columns-3 gap-6 space-y-6">
            {filteredPhotos.map((item, idx) => (
              <figure
                key={`${activeFilter}-${item.id}`}
                style={{ animationDelay: `${Math.min(idx, 8) * 65}ms` }}
                className="gallery-card-enter card-lift break-inside-avoid bg-white border border-[#D8E3EE] rounded-2xl overflow-hidden shadow-xs group"
              >
                <button
                  type="button"
                  onClick={() => setLightboxIndex(idx)}
                  aria-label={`Open full-screen view: ${item.title}`}
                  className="block w-full text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B91C1C]"
                >
                  <div
                    className={`relative w-full ${ASPECT_HEIGHT_CLASS[item.aspect]} overflow-hidden`}
                  >
                    <SchoolMediaFrame
                      src={item.image}
                      alt={item.alt}
                      title={item.title}
                      uploadHint={item.uploadHint}
                      categoryLabel={item.category}
                      variant={idx % 2 === 0 ? 'navy' : 'warm'}
                      className="transition-transform duration-500 ease-out group-hover:scale-[1.04]"
                    />

                    <span
                      aria-hidden="true"
                      className="absolute top-3 right-3 inline-flex items-center justify-center w-9 h-9 rounded-lg bg-[#132B4F]/85 text-white opacity-90 sm:opacity-0 sm:group-hover:opacity-100 transition-opacity duration-200"
                    >
                      <Maximize2 className="w-4 h-4" />
                    </span>
                  </div>

                  <figcaption className="p-4 sm:p-5">
                    <div className="flex items-center gap-2 text-xs text-[#64748B]">
                      <span className="font-semibold text-[#B91C1C]">{item.category}</span>
                      <span aria-hidden="true">·</span>
                      <span className="tabular-nums">
                        Photo {String(idx + 1).padStart(2, '0')}
                      </span>
                    </div>
                    <p className="mt-1.5 font-display text-base font-semibold text-[#132B4F] leading-snug">
                      {item.title}
                    </p>
                    <p className="mt-1 text-sm text-[#475569] leading-relaxed">{item.caption}</p>
                  </figcaption>
                </button>
              </figure>
            ))}
          </div>
        )}
      </div>

      {/* Full-Screen Accessible Lightbox */}
      {activePhoto && lightboxIndex !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`Photo lightbox: ${activePhoto.title}`}
          className="lightbox-shell-enter fixed inset-0 z-50 bg-[#0C1C36]/95 flex flex-col justify-between p-4 sm:p-6 lg:p-8"
          onClick={closeLightbox}
        >
          {/* Top Bar */}
          <div
            className="flex items-center justify-between gap-4 text-white max-w-6xl w-full mx-auto"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center gap-2 text-xs sm:text-sm text-white/80">
              <span className="font-semibold text-[#7EC4EE]">{activePhoto.category}</span>
              <span aria-hidden="true">·</span>
              <span className="tabular-nums">
                {lightboxIndex + 1} / {filteredPhotos.length}
              </span>
            </div>

            <button
              type="button"
              onClick={closeLightbox}
              aria-label="Close gallery lightbox"
              className="inline-flex items-center gap-2 px-3.5 py-2 min-h-[44px] rounded-lg bg-white/10 hover:bg-white/20 text-white text-sm font-medium transition-colors focus-visible:outline-2 focus-visible:outline-[#7EC4EE]"
            >
              <span>Close</span>
              <X className="w-4 h-4" />
            </button>
          </div>

          {/* Center Media + Prev/Next */}
          <div
            className="relative flex-1 flex items-center justify-center max-w-6xl w-full mx-auto my-4 min-h-0"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={showPrev}
              aria-label="Previous photo"
              className="absolute left-0 sm:left-2 z-10 inline-flex items-center justify-center w-11 h-11 rounded-full bg-[#132B4F]/90 border border-white/20 text-white hover:bg-[#1B3B6B] transition-colors focus-visible:outline-2 focus-visible:outline-[#7EC4EE]"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>

            <div
              key={activePhoto.id}
              className="lightbox-slide-enter w-full max-w-4xl h-full max-h-[68vh] rounded-2xl overflow-hidden border border-white/15 bg-[#132B4F] flex items-center justify-center"
            >
              {activePhoto.image && activePhoto.image.trim().length > 0 ? (
                <img
                  src={activePhoto.image}
                  alt={activePhoto.alt}
                  referrerPolicy="no-referrer"
                  className="max-w-full max-h-[68vh] w-auto h-auto object-contain"
                />
              ) : (
                <div className="w-full h-[52vh] max-h-[520px]">
                  <SchoolMediaFrame
                    src={activePhoto.image}
                    alt={activePhoto.alt}
                    title={activePhoto.title}
                    uploadHint={activePhoto.uploadHint}
                    categoryLabel={activePhoto.category}
                  />
                </div>
              )}
            </div>

            <button
              type="button"
              onClick={showNext}
              aria-label="Next photo"
              className="absolute right-0 sm:right-2 z-10 inline-flex items-center justify-center w-11 h-11 rounded-full bg-[#132B4F]/90 border border-white/20 text-white hover:bg-[#1B3B6B] transition-colors focus-visible:outline-2 focus-visible:outline-[#7EC4EE]"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>

          {/* Caption Footer */}
          <div
            key={`${activePhoto.id}-caption`}
            className="lightbox-slide-enter max-w-3xl w-full mx-auto text-center text-white"
            onClick={(e) => e.stopPropagation()}
          >
            <p className="font-display text-lg sm:text-xl font-medium text-white">
              {activePhoto.title}
            </p>
            <p className="mt-1 text-sm text-white/80 leading-relaxed">{activePhoto.caption}</p>
          </div>
        </div>
      )}
    </section>
  );
}
