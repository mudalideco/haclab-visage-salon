'use client';
import Image from 'next/image';
import { SplitReveal } from '@/components/primitives/SplitReveal';
import { ParallaxLayer } from '@/components/primitives/ParallaxLayer';
import { MagneticButton } from '@/components/primitives/MagneticButton';
import { ArrowRight, Phone } from 'lucide-react';

const HERO_IMAGE = 'https://images.unsplash.com/photo-1560066984-138dadb4c035?q=80&w=1600&auto=format&fit=crop';

export function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20">
      {/* Background Image with Parallax */}
      <div className="absolute inset-0 z-0">
        <ParallaxLayer depth={0.4} className="absolute inset-0">
          <Image
            src={HERO_IMAGE}
            alt="Visage Salon interior"
            fill
            className="object-cover"
            priority
          />
        </ParallaxLayer>
        {/* Gradient Overlay */}
        <div className="absolute inset-0 bg-gradient-to-b from-background/70 via-background/50 to-background" />
        <div className="absolute inset-0 bg-gradient-to-r from-background/30 to-transparent" />
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <SplitReveal
          as="h1"
          type="words"
          stagger={0.05}
          duration={0.9}
          className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-heading font-bold text-text-primary mb-6"
        >
          Where Beauty Meets Artistry
        </SplitReveal>

        <SplitReveal
          as="p"
          type="words"
          stagger={0.03}
          duration={0.8}
          className="text-lg sm:text-xl text-text-secondary max-w-2xl mx-auto mb-10"
        >
          Unisex salon in Kyanja offering expert hair styling, nail care, and massage
          therapies. Your transformation starts here.
        </SplitReveal>

        <SplitReveal as="div" type="words" stagger={0.04} duration={0.7} className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <MagneticButton>
            <a
              href="https://wa.me/256754372648"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-8 py-4 bg-primary text-white text-base font-semibold rounded-full hover:bg-primary/90 transition-all duration-300 hover:scale-105"
            >
              Book Your Appointment
              <ArrowRight size={18} />
            </a>
          </MagneticButton>

          <a
            href="tel:+256754372648"
            className="inline-flex items-center gap-2 px-8 py-4 border border-border text-text-primary text-base font-medium rounded-full hover:border-primary hover:text-primary transition-all duration-300"
          >
            <Phone size={18} />
            +256 754 372648
          </a>
        </SplitReveal>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10">
        <div className="flex flex-col items-center gap-2 text-text-secondary animate-bounce">
          <span className="text-xs uppercase tracking-widest">Scroll</span>
          <div className="w-px h-8 bg-gradient-to-b from-primary to-transparent" />
        </div>
      </div>
    </section>
  );
}