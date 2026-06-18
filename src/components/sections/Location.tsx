'use client';
import { MapPin, Phone, Clock } from 'lucide-react';
import { FaInstagram, FaFacebook } from 'react-icons/fa6';
import { SplitReveal } from '@/components/primitives/SplitReveal';

const HOURS = [
  { day: "Monday - Friday", time: "8:00 AM - 7:00 PM" },
  { day: "Saturday", time: "8:00 AM - 7:00 PM" },
  { day: "Sunday", time: "10:00 AM - 5:00 PM" },
];

export function Location() {
  return (
    <section id="contact" className="py-20 md:py-32 bg-surface">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <SplitReveal
            as="span"
            type="chars"
            stagger={0.03}
            className="inline-block text-sm font-semibold uppercase tracking-widest text-primary mb-4"
          >
            Visit Us
          </SplitReveal>
          <SplitReveal
            as="h2"
            type="words"
            stagger={0.04}
            className="text-3xl md:text-4xl lg:text-5xl font-heading font-bold text-text-primary mb-4"
          >
            Find Us Here
          </SplitReveal>
        </div>

        <div className="grid lg:grid-cols-2 gap-12">
          {/* Map */}
          <div className="relative aspect-square lg:aspect-auto rounded-2xl overflow-hidden bg-muted min-h-[400px]">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d15901.69881616667!2d32.6098!3d0.3479!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x177dbb5a1c1c1c1c%3A0x1c1c1c1c1c1c1c1c!2sKyanja%2C%20Kampala%2C%20Uganda!5e0!3m2!1sen!2s!4v1234567890"
              width="100%"
              height="100%"
              style={{ border: 0, position: 'absolute', inset: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Visage Salon Location"
            />
          </div>

          {/* Info Card */}
          <div className="space-y-6">
            {/* Address */}
            <div className="p-6 bg-background rounded-xl border border-border">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center flex-shrink-0">
                  <MapPin size={24} className="text-primary" />
                </div>
                <div>
                  <h3 className="font-heading font-semibold text-text-primary mb-2">Address</h3>
                  <p className="text-text-secondary">
                    Kyanja Ring Road<br />
                    Kampala, Uganda
                  </p>
                  <a
                    href="https://maps.google.com/?q=Kyanja+Ring+Road+Kampala+Uganda"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 mt-2 text-sm text-primary hover:text-primary/80 transition-colors"
                  >
                    Get directions →
                  </a>
                </div>
              </div>
            </div>

            {/* Phone */}
            <div className="p-6 bg-background rounded-xl border border-border">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center flex-shrink-0">
                  <Phone size={24} className="text-primary" />
                </div>
                <div>
                  <h3 className="font-heading font-semibold text-text-primary mb-2">Phone / WhatsApp</h3>
                  <a href="tel:+256754372648" className="text-text-secondary hover:text-primary transition-colors">
                    +256 754 372648
                  </a>
                </div>
              </div>
            </div>

            {/* Hours */}
            <div className="p-6 bg-background rounded-xl border border-border">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center flex-shrink-0">
                  <Clock size={24} className="text-primary" />
                </div>
                <div className="flex-1">
                  <h3 className="font-heading font-semibold text-text-primary mb-3">Opening Hours</h3>
                  <div className="space-y-2">
                    {HOURS.map((item, index) => (
                      <div key={index} className="flex justify-between text-sm">
                        <span className="text-text-secondary">{item.day}</span>
                        <span className="text-text-primary font-medium">{item.time}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Social */}
            <div className="flex gap-4">
              <a
                href="https://instagram.com/visagesalon_kyanja"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 px-5 py-3 bg-background rounded-xl border border-border hover:border-primary/50 transition-colors"
              >
                <FaInstagram size={20} className="text-text-secondary" />
                <span className="text-sm text-text-secondary">Instagram</span>
              </a>
              <a
                href="https://facebook.com/Visage-Salon-Kyanja"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 px-5 py-3 bg-background rounded-xl border border-border hover:border-primary/50 transition-colors"
              >
                <FaFacebook size={20} className="text-text-secondary" />
                <span className="text-sm text-text-secondary">Facebook</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}