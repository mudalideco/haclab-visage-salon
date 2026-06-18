'use client';
import { SplitReveal } from '@/components/primitives/SplitReveal';
import { MessageCircle, Armchair, Wand2 } from 'lucide-react';

const STEPS = [
  {
    icon: MessageCircle,
    number: "01",
    title: "Book Your Session",
    description: "Send us a WhatsApp message or call +256 754 372648 with your preferred date, time, and service. We'll confirm your appointment within minutes.",
  },
  {
    icon: Armchair,
    number: "02",
    title: "Relax & Enjoy",
    description: "Arrive at our Kyanja location and let our team prepare your personalized beauty station. Enjoy our comfortable atmosphere while we work our magic.",
  },
  {
    icon: Wand2,
    number: "03",
    title: "Transform & Glow",
    description: "Experience premium service with visible results. Walk out feeling confident, polished, and ready to take on the world.",
  },
];

export function HowItWorks() {
  return (
    <section className="py-20 md:py-32 bg-background relative overflow-hidden">
      {/* Decorative elements */}
      <div className="absolute top-0 right-0 w-1/2 h-1/2 bg-gradient-to-bl from-primary/5 to-transparent rounded-full blur-3xl" />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <SplitReveal
            as="span"
            type="chars"
            stagger={0.03}
            className="inline-block text-sm font-semibold uppercase tracking-widest text-primary mb-4"
          >
            Simple Process
          </SplitReveal>
          <SplitReveal
            as="h2"
            type="words"
            stagger={0.04}
            className="text-3xl md:text-4xl lg:text-5xl font-heading font-bold text-text-primary mb-4"
          >
            How It Works
          </SplitReveal>
          <SplitReveal
            as="p"
            type="words"
            stagger={0.03}
            className="text-lg text-text-secondary max-w-2xl mx-auto"
          >
            Three simple steps to your perfect beauty experience.
          </SplitReveal>
        </div>

        {/* Timeline */}
        <div className="relative">
          {/* Vertical line */}
          <div className="absolute left-1/2 top-0 bottom-0 w-px bg-border -translate-x-1/2 hidden md:block" />

          <div className="space-y-12 md:space-y-0">
            {STEPS.map((step, index) => (
              <div
                key={index}
                className={`relative md:grid md:grid-cols-2 md:gap-12 items-center ${
                  index === 1 ? 'md:flex-row-reverse' : ''
                }`}
              >
                {/* Content */}
                <div className={`text-center md:text-left ${index === 1 ? 'md:order-2' : ''} mb-8 md:mb-0`}>
                  <div className="inline-flex items-center gap-3 mb-4">
                    <span className="text-5xl font-heading font-bold text-primary/20">{step.number}</span>
                  </div>
                  <h3 className="text-2xl font-heading font-semibold text-text-primary mb-3">
                    {step.title}
                  </h3>
                  <p className="text-text-secondary leading-relaxed max-w-md mx-auto md:mx-0">
                    {step.description}
                  </p>
                </div>

                {/* Icon */}
                <div className={`relative flex justify-center md:justify-start ${index === 1 ? 'md:order-1' : ''}`}>
                  <div className="relative">
                    {/* Connector line */}
                    <div className={`absolute top-1/2 w-full h-px bg-border ${index === 1 ? '-left-full' : '-right-full'} hidden md:block`} />

                    <div className="w-20 h-20 rounded-2xl bg-surface border border-border flex items-center justify-center hover:border-primary/50 transition-colors duration-300">
                      <step.icon size={36} className="text-primary" />
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* CTA */}
        <div className="text-center mt-16">
          <a
            href="https://wa.me/256754372648"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-8 py-4 bg-primary text-white text-base font-semibold rounded-full hover:bg-primary/90 transition-all duration-300"
          >
            Start Your Journey
          </a>
        </div>
      </div>
    </section>
  );
}