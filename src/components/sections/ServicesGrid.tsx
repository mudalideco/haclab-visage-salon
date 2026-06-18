'use client';
import { SplitReveal } from '@/components/primitives/SplitReveal';
import { Scissors, Sparkles, Hand, Flower, Droplets, Star } from 'lucide-react';

const SERVICES = [
  {
    icon: Scissors,
    title: "Hair Styling",
    description: "Cuts, color, treatments, and styling for all hair types. From classic cuts to bold transformations.",
    image: "https://images.unsplash.com/photo-1560066984-138dadb4c035?q=80&w=600&auto=format&fit=crop",
    large: true,
  },
  {
    icon: Hand,
    title: "Manicure & Pedicure",
    description: "Luxury nail care with gel, acrylic, and nail art options.",
    image: "https://images.unsplash.com/photo-1604654894610-df63bc536371?q=80&w=600&auto=format&fit=crop",
    large: false,
  },
  {
    icon: Flower,
    title: "Massage Therapy",
    description: "Relaxing and therapeutic massages to rejuvenate your body and mind.",
    image: "https://images.unsplash.com/photo-1544161515-4ab6ce6db874?q=80&w=600&auto=format&fit=crop",
    large: false,
  },
  {
    icon: Sparkles,
    title: "Facial Treatments",
    description: "Deep cleansing and rejuvenating facials for glowing skin.",
    image: "https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?q=80&w=600&auto=format&fit=crop",
    large: false,
  },
  {
    icon: Droplets,
    title: "Hair Treatments",
    description: "Keratin, conditioning, and specialized treatments for healthy hair.",
    image: "https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?q=80&w=600&auto=format&fit=crop",
    large: false,
  },
  {
    icon: Star,
    title: "Bridal & Events",
    description: "Makeup and styling for your special day and events.",
    image: "https://images.unsplash.com/photo-1487412947147-5cebf100ffc2?q=80&w=600&auto=format&fit=crop",
    large: true,
  },
];

export function ServicesGrid() {
  return (
    <section id="services" className="py-20 md:py-32 bg-surface">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <SplitReveal
            as="span"
            type="chars"
            stagger={0.03}
            className="inline-block text-sm font-semibold uppercase tracking-widest text-primary mb-4"
          >
            What We Offer
          </SplitReveal>
          <SplitReveal
            as="h2"
            type="words"
            stagger={0.04}
            className="text-3xl md:text-4xl lg:text-5xl font-heading font-bold text-text-primary mb-4"
          >
            Our Services
          </SplitReveal>
          <SplitReveal
            as="p"
            type="words"
            stagger={0.03}
            className="text-lg text-text-secondary max-w-2xl mx-auto"
          >
            Comprehensive beauty services tailored to enhance your natural radiance.
          </SplitReveal>
        </div>

        {/* Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
          {SERVICES.map((service, index) => (
            <div
              key={index}
              className={`group relative overflow-hidden rounded-2xl ${
                service.large ? 'md:col-span-2 lg:col-span-2 lg:row-span-2' : ''
              }`}
            >
              {/* Background Image */}
              <div className="absolute inset-0">
                <img
                  src={service.image}
                  alt={service.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-background via-background/70 to-background/30" />
              </div>

              {/* Content */}
              <div className={`relative p-6 md:p-8 ${service.large ? 'lg:p-10' : ''} flex flex-col h-full`}>
                <div className="w-12 h-12 rounded-xl bg-primary/20 backdrop-blur-sm flex items-center justify-center mb-4">
                  <service.icon size={24} className="text-primary" />
                </div>
                <h3 className={`font-heading font-semibold text-text-primary mb-2 ${service.large ? 'text-2xl md:text-3xl' : 'text-xl'}`}>
                  {service.title}
                </h3>
                <p className="text-text-secondary text-sm md:text-base flex-grow">
                  {service.description}
                </p>
                <a
                  href="https://wa.me/256754372648"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-4 inline-flex items-center text-sm font-medium text-primary hover:text-primary/80 transition-colors"
                >
                  Book now →
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}