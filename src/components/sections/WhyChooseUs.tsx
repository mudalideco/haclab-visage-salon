'use client';
import { SplitReveal } from '@/components/primitives/SplitReveal';
import { Check, Clock, Shield, Sparkles } from 'lucide-react';

const REASONS = [
  {
    icon: Sparkles,
    title: "Premium Products Only",
    description: "We use only top-tier beauty products from trusted international brands for lasting results.",
  },
  {
    icon: Clock,
    title: "Flexible Scheduling",
    description: "Early morning and evening slots available. We work around your busy schedule.",
  },
  {
    icon: Shield,
    title: "Trained Professionals",
    description: "Our team regularly trains on the latest techniques and trends in beauty care.",
  },
  {
    icon: Check,
    title: "Satisfaction Guaranteed",
    description: "Not happy with the result? We'll make it right. Your satisfaction is our priority.",
  },
];

export function WhyChooseUs() {
  return (
    <section className="py-20 md:py-32 bg-background">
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
              Why Visage
            </SplitReveal>
            <SplitReveal
              as="h2"
              type="words"
              stagger={0.04}
              className="text-3xl md:text-4xl lg:text-5xl font-heading font-bold text-text-primary mb-6"
            >
              Why Choose Us
            </SplitReveal>
            <SplitReveal
              as="p"
              type="words"
              stagger={0.03}
              className="text-lg text-text-secondary mb-10 leading-relaxed"
            >
              We're not just another salon. We're your partners in looking and feeling your absolute best.
              Here's what sets us apart.
            </SplitReveal>

            <div className="space-y-6">
              {REASONS.map((reason, index) => (
                <div key={index} className="flex gap-4">
                  <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center flex-shrink-0">
                    <reason.icon size={24} className="text-primary" />
                  </div>
                  <div>
                    <h3 className="font-heading font-semibold text-text-primary mb-1">{reason.title}</h3>
                    <p className="text-text-secondary text-sm">{reason.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Image Grid */}
          <div className="relative">
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-4">
                <div className="aspect-[3/4] rounded-2xl overflow-hidden">
                  <img
                    src="https://images.unsplash.com/photo-1560066984-138dadb4c035?q=80&w=600&auto=format&fit=crop"
                    alt="Salon styling"
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="aspect-square rounded-2xl overflow-hidden">
                  <img
                    src="https://images.unsplash.com/photo-1595476108010-b4d1f10d5e43?q=80&w=600&auto=format&fit=crop"
                    alt="Nail care"
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>
              <div className="space-y-4 pt-8">
                <div className="aspect-square rounded-2xl overflow-hidden">
                  <img
                    src="https://images.unsplash.com/photo-1521590832167-7bfcbaa63789?q=80&w=600&auto=format&fit=crop"
                    alt="Hair treatment"
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="aspect-[3/4] rounded-2xl overflow-hidden">
                  <img
                    src="https://images.unsplash.com/photo-1580618672591-eb180b1a973f?q=80&w=600&auto=format&fit=crop"
                    alt="Beauty session"
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>
            </div>
            {/* Accent */}
            <div className="absolute -bottom-8 -left-8 w-40 h-40 bg-primary/10 rounded-full blur-3xl -z-10" />
          </div>
        </div>
      </div>
    </section>
  );
}