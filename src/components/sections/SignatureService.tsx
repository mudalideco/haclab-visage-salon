'use client';
import Image from 'next/image';
import { SplitReveal } from '@/components/primitives/SplitReveal';
import { CheckCircle2 } from 'lucide-react';

const SIGNATURE_IMAGE = 'https://images.unsplash.com/photo-1521590832167-7bfcbaa63789?q=80&w=1200&auto=format&fit=crop';

const BENEFITS = [
  "Complete hair artistry — cuts, color, styling",
  "Luxury manicure and pedicure treatments",
  "Therapeutic massage for total relaxation",
  "Premium products for lasting results",
  "Unisex services for the whole family",
];

export function SignatureService() {
  return (
    <section className="py-20 md:py-32 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Image */}
          <div className="relative order-2 lg:order-1">
            <div className="relative aspect-[4/5] rounded-2xl overflow-hidden">
              <Image
                src={SIGNATURE_IMAGE}
                alt="Complete beauty experience at Visage Salon"
                fill
                className="object-cover"
              />
              {/* Overlay gradient */}
              <div className="absolute inset-0 bg-gradient-to-t from-background/60 via-transparent to-transparent" />
            </div>
            {/* Floating accent */}
            <div className="absolute -bottom-6 -right-6 w-32 h-32 bg-primary/20 rounded-full blur-2xl" />
            <div className="absolute -top-6 -left-6 w-24 h-24 bg-secondary/10 rounded-full blur-xl" />
          </div>

          {/* Content */}
          <div className="order-1 lg:order-2">
            <SplitReveal
              as="span"
              type="chars"
              stagger={0.03}
              className="inline-block text-sm font-semibold uppercase tracking-widest text-primary mb-4"
            >
              Our Signature
            </SplitReveal>

            <SplitReveal
              as="h2"
              type="words"
              stagger={0.04}
              className="text-3xl md:text-4xl lg:text-5xl font-heading font-bold text-text-primary mb-6"
            >
              The Complete Beauty Experience
            </SplitReveal>

            <SplitReveal
              as="p"
              type="words"
              stagger={0.03}
              className="text-lg text-text-secondary mb-8 leading-relaxed"
            >
              Unlike generic salons, Visage combines hair artistry, nail perfection, and therapeutic
              massage in one seamless session. We don't just style your hair — we craft your confidence.
            </SplitReveal>

            <ul className="space-y-4 mb-10">
              {BENEFITS.map((benefit, index) => (
                <li key={index} className="flex items-start gap-3">
                  <CheckCircle2 size={22} className="text-primary flex-shrink-0 mt-0.5" />
                  <span className="text-text-secondary">{benefit}</span>
                </li>
              ))}
            </ul>

            <a
              href="https://wa.me/256754372648"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-8 py-4 bg-primary text-white text-base font-semibold rounded-full hover:bg-primary/90 transition-all duration-300 hover:scale-105"
            >
              Book Your Transformation
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}