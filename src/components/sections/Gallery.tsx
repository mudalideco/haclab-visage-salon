'use client';
import { useState } from 'react';
import { SplitReveal } from '@/components/primitives/SplitReveal';
import { X, ChevronLeft, ChevronRight } from 'lucide-react';

const GALLERY_IMAGES = [
  {
    src: "https://images.unsplash.com/photo-1560066984-138dadb4c035?q=80&w=800&auto=format&fit=crop",
    alt: "Hair styling result",
    category: "Hair",
  },
  {
    src: "https://images.unsplash.com/photo-1604654894610-df63bc536371?q=80&w=800&auto=format&fit=crop",
    alt: "Nail art design",
    category: "Nails",
  },
  {
    src: "https://images.unsplash.com/photo-1521590832167-7bfcbaa63789?q=80&w=800&auto=format&fit=crop",
    alt: "Hair treatment",
    category: "Hair",
  },
  {
    src: "https://images.unsplash.com/photo-1595476108010-b4d1f10d5e43?q=80&w=800&auto=format&fit=crop",
    alt: "Salon ambiance",
    category: "Interior",
  },
  {
    src: "https://images.unsplash.com/photo-1580618672591-eb180b1a973f?q=80&w=800&auto=format&fit=crop",
    alt: "Beauty session",
    category: "Services",
  },
  {
    src: "https://images.unsplash.com/photo-1560066984-138dadb4c035?q=80&w=800&auto=format&fit=crop",
    alt: "Styling process",
    category: "Hair",
  },
];

export function Gallery() {
  const [selectedImage, setSelectedImage] = useState<number | null>(null);

  const openLightbox = (index: number) => setSelectedImage(index);
  const closeLightbox = () => setSelectedImage(null);

  const navigate = (direction: 'prev' | 'next') => {
    if (selectedImage === null) return;
    if (direction === 'prev') {
      setSelectedImage(selectedImage === 0 ? GALLERY_IMAGES.length - 1 : selectedImage - 1);
    } else {
      setSelectedImage(selectedImage === GALLERY_IMAGES.length - 1 ? 0 : selectedImage + 1);
    }
  };

  return (
    <section id="gallery" className="py-20 md:py-32 bg-surface">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <SplitReveal
            as="span"
            type="chars"
            stagger={0.03}
            className="inline-block text-sm font-semibold uppercase tracking-widest text-primary mb-4"
          >
            Our Work
          </SplitReveal>
          <SplitReveal
            as="h2"
            type="words"
            stagger={0.04}
            className="text-3xl md:text-4xl lg:text-5xl font-heading font-bold text-text-primary mb-4"
          >
            Gallery
          </SplitReveal>
          <SplitReveal
            as="p"
            type="words"
            stagger={0.03}
            className="text-lg text-text-secondary max-w-2xl mx-auto"
          >
            See the quality of our work for yourself.
          </SplitReveal>
        </div>

        {/* Masonry Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
          {GALLERY_IMAGES.map((image, index) => (
            <div
              key={index}
              onClick={() => openLightbox(index)}
              className={`relative cursor-pointer overflow-hidden rounded-xl group ${
                index === 0 ? 'md:col-span-2 md:row-span-2' : ''
              }`}
            >
              <img
                src={image.src}
                alt={image.alt}
                className={`w-full object-cover transition-transform duration-500 group-hover:scale-110 ${
                  index === 0 ? 'aspect-square md:aspect-auto md:h-full' : 'aspect-square'
                }`}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-background/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              <div className="absolute bottom-4 left-4 right-4">
                <span className="text-sm font-medium text-white">{image.category}</span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Lightbox */}
      {selectedImage !== null && (
        <div className="fixed inset-0 z-50 bg-background/95 flex items-center justify-center p-4">
          <button
            onClick={closeLightbox}
            className="absolute top-4 right-4 p-2 text-text-secondary hover:text-text-primary transition-colors"
            aria-label="Close"
          >
            <X size={28} />
          </button>

          <button
            onClick={() => navigate('prev')}
            className="absolute left-4 p-2 text-text-secondary hover:text-text-primary transition-colors"
            aria-label="Previous"
          >
            <ChevronLeft size={36} />
          </button>

          <img
            src={GALLERY_IMAGES[selectedImage].src}
            alt={GALLERY_IMAGES[selectedImage].alt}
            className="max-w-full max-h-[85vh] object-contain rounded-lg"
          />

          <button
            onClick={() => navigate('next')}
            className="absolute right-4 p-2 text-text-secondary hover:text-text-primary transition-colors"
            aria-label="Next"
          >
            <ChevronRight size={36} />
          </button>

          <div className="absolute bottom-4 text-center">
            <span className="text-sm text-text-secondary">
              {selectedImage + 1} / {GALLERY_IMAGES.length}
            </span>
          </div>
        </div>
      )}
    </section>
  );
}