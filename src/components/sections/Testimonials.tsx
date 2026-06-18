'use client';
import { SplitReveal } from '@/components/primitives/SplitReveal';
import { Star, Quote } from 'lucide-react';

const TESTIMONIALS = [
  {
    name: "Sarah Nakato",
    role: "Regular Client",
    image: "https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?q=80&w=200&auto=format&fit=crop",
    quote: "I've been to many salons in Kampala, but Visage is different. The attention to detail and the final result always exceeds my expectations. My hair has never looked better!",
    rating: 5,
  },
  {
    name: "James Okello",
    role: "Business Executive",
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=200&auto=format&fit=crop",
    quote: "As a man who's particular about my appearance, Visage understands exactly what I need. Professional service, great results, and a comfortable atmosphere.",
    rating: 5,
  },
  {
    name: "Faith Nabisere",
    role: "Bridal Client",
    image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=200&auto=format&fit=crop",
    quote: "They did my bridal makeup and hair for my wedding. I received so many compliments! The team made me feel like a queen. Highly recommend for special occasions.",
    rating: 5,
  },
];

export function Testimonials() {
  return (
    <section className="py-20 md:py-32 bg-background relative overflow-hidden">
      {/* Decorative quote */}
      <div className="absolute top-0 left-0 w-64 h-64 bg-primary/5 rounded-full -translate-x-1/2 -translate-y-1/2" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <SplitReveal
            as="span"
            type="chars"
            stagger={0.03}
            className="inline-block text-sm font-semibold uppercase tracking-widest text-primary mb-4"
          >
            Testimonials
          </SplitReveal>
          <SplitReveal
            as="h2"
            type="words"
            stagger={0.04}
            className="text-3xl md:text-4xl lg:text-5xl font-heading font-bold text-text-primary mb-4"
          >
            What Our Clients Say
          </SplitReveal>
          <SplitReveal
            as="p"
            type="words"
            stagger={0.03}
            className="text-lg text-text-secondary max-w-2xl mx-auto"
          >
            Don't just take our word for it — hear from our happy clients.
          </SplitReveal>
        </div>

        <div className="grid md:grid-cols-3 gap-6 lg:gap-8">
          {TESTIMONIALS.map((testimonial, index) => (
            <div
              key={index}
              className="relative p-8 bg-surface rounded-2xl border border-border hover:border-primary/30 transition-all duration-300"
            >
              {/* Quote icon */}
              <div className="absolute -top-4 left-8 w-8 h-8 rounded-full bg-primary flex items-center justify-center">
                <Quote size={16} className="text-white" />
              </div>

              {/* Stars */}
              <div className="flex gap-1 mb-4">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <Star key={i} size={16} className="fill-primary text-primary" />
                ))}
              </div>

              {/* Quote */}
              <p className="text-text-secondary mb-6 leading-relaxed">
                "{testimonial.quote}"
              </p>

              {/* Author */}
              <div className="flex items-center gap-4">
                <img
                  src={testimonial.image}
                  alt={testimonial.name}
                  className="w-12 h-12 rounded-full object-cover"
                />
                <div>
                  <p className="font-medium text-text-primary">{testimonial.name}</p>
                  <p className="text-sm text-text-secondary">{testimonial.role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}