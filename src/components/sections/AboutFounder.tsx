'use client';
import Image from 'next/image';
import { SplitReveal } from '@/components/primitives/SplitReveal';
import { MapPin, Phone, Clock } from 'lucide-react';
import { FaInstagram, FaFacebook } from 'react-icons/fa6';

export function AboutFounder() {
  return (
    <section id="about" className="py-20 md:py-32 bg-surface">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Image */}
          <div className="relative order-2 lg:order-1">
            <div className="relative aspect-[4/5] rounded-2xl overflow-hidden">
              <img
                src="https://images.unsplash.com/photo-1560066984-138dadb4c035?q=80&w=1200&auto=format&fit=crop"
                alt="Visage Salon interior"
                className="w-full h-full object-cover"
              />
            </div>
            {/* Floating info card */}
            <div className="absolute -bottom-6 -right-6 bg-background p-6 rounded-xl border border-border shadow-xl max-w-[200px]">
              <p className="text-4xl font-heading font-bold text-primary mb-1">5+</p>
              <p className="text-sm text-text-secondary">Years serving Kyanja & surrounding areas</p>
            </div>
          </div>

          {/* Content */}
          <div className="order-1 lg:order-2">
            <SplitReveal
              as="span"
              type="chars"
              stagger={0.03}
              className="inline-block text-sm font-semibold uppercase tracking-widest text-primary mb-4"
            >
              Our Story
            </SplitReveal>

            <SplitReveal
              as="h2"
              type="words"
              stagger={0.04}
              className="text-3xl md:text-4xl lg:text-5xl font-heading font-bold text-text-primary mb-6"
            >
              Crafting Confidence Since 2019
            </SplitReveal>

            <SplitReveal
              as="p"
              type="words"
              stagger={0.03}
              className="text-lg text-text-secondary mb-6 leading-relaxed"
            >
              Visage Salon was born from a simple belief: everyone deserves access to premium beauty
              services without the premium price tag. Located in the heart of Kyanja, we've built our
              reputation on attention to detail and genuine care for each client's unique needs.
            </SplitReveal>

            <SplitReveal
              as="p"
              type="words"
              stagger={0.03}
              className="text-text-secondary mb-8 leading-relaxed"
            >
              As a unisex salon, we welcome everyone — whether you're looking for a classic haircut,
              stunning nail art, or a relaxing massage. Our team of trained professionals uses only
              premium products to ensure you leave looking and feeling your absolute best.
            </SplitReveal>

            {/* Contact info */}
            <div className="space-y-3">
              <a href="https://maps.google.com/?q=Kyanja+Ring+Road" target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 text-text-secondary hover:text-primary transition-colors">
                <MapPin size={20} />
                <span>Kyanja Ring Road, Kampala, Uganda</span>
              </a>
              <a href="tel:+256754372648" className="flex items-center gap-3 text-text-secondary hover:text-primary transition-colors">
                <Phone size={20} />
                <span>+256 754 372648</span>
              </a>
              <a href="https://instagram.com/visagesalon_kyanja" target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 text-text-secondary hover:text-primary transition-colors">
                <FaInstagram size={20} />
                <span>@visagesalon_kyanja</span>
              </a>
              <a href="https://facebook.com/Visage-Salon-Kyanja" target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 text-text-secondary hover:text-primary transition-colors">
                <FaFacebook size={20} />
                <span>Visage Salon Kyanja</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}