'use client';
import { SplitReveal } from '@/components/primitives/SplitReveal';
import { MapPin, Navigation } from 'lucide-react';

const AREAS = [
  "Kyanja",
  "Kisasi",
  "Kireka",
  "Bukoto",
  "Ntinda",
  "Naalya",
  "Kulambiro",
  "Ring Road",
  "Bugolobi",
  "Mbuya",
];

export function ServiceAreas() {
  return (
    <section className="py-20 md:py-32 bg-surface">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Content */}
          <div>
            <SplitReveal
              as="span"
              type="chars"
              stagger={0.03}
              className="inline-block text-sm font-semibold uppercase tracking-widest text-primary mb-4"
            >
              Coverage
            </SplitReveal>
            <SplitReveal
              as="h2"
              type="words"
              stagger={0.04}
              className="text-3xl md:text-4xl lg:text-5xl font-heading font-bold text-text-primary mb-6"
            >
              Areas We Serve
            </SplitReveal>
            <SplitReveal
              as="p"
              type="words"
              stagger={0.03}
              className="text-lg text-text-secondary mb-8 leading-relaxed"
            >
              We're conveniently located on Kyanja Ring Road and serve clients from across Kampala.
              Our central location makes us accessible from many neighborhoods.
            </SplitReveal>

            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 mb-8">
              {AREAS.map((area, index) => (
                <div key={index} className="flex items-center gap-2 text-text-secondary">
                  <MapPin size={16} className="text-primary flex-shrink-0" />
                  <span className="text-sm">{area}</span>
                </div>
              ))}
            </div>

            <a
              href="https://maps.google.com/?q=Kyanja+Ring+Road+Kampala+Uganda"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-6 py-3 bg-primary text-white text-sm font-medium rounded-full hover:bg-primary/90 transition-colors"
            >
              <Navigation size={18} />
              Get Directions
            </a>
          </div>

          {/* Map placeholder */}
          <div className="relative aspect-[4/3] rounded-2xl overflow-hidden bg-muted">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d15901.69881616667!2d32.6098!3d0.3479!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x177dbb5a1c1c1c1c%3A0x1c1c1c1c1c1c1c1c!2sKyanja%2C%20Kampala%2C%20Uganda!5e0!3m2!1sen!2s!4v1234567890"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Visage Salon Location"
              className="grayscale opacity-80 hover:grayscale-0 hover:opacity-100 transition-all duration-500"
            />
          </div>
        </div>
      </div>
    </section>
  );
}