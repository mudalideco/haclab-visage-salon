'use client';
import { SplitReveal } from '@/components/primitives/SplitReveal';
import { Scissors, Sparkles, Heart } from 'lucide-react';

const PROBLEMS = [
  {
    icon: Scissors,
    title: "Tired of mediocre haircuts?",
    description: "Generic stylists who don't understand your hair type, face shape, or personal style.",
  },
  {
    icon: Sparkles,
    title: "Juggling multiple salons?",
    description: "Running between different places for hair, nails, and massage eats up your valuable time.",
  },
  {
    icon: Heart,
    title: "Worth every penny",
    description: "Premium beauty care is an investment in yourself — and you deserve the best return.",
  },
];

export function ProblemSection() {
  return (
    <section className="py-20 md:py-32 bg-surface relative overflow-hidden">
      {/* Decorative gradient */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-96 h-96 bg-primary/5 rounded-full blur-3xl" />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <SplitReveal
            as="h2"
            type="words"
            stagger={0.04}
            className="text-3xl md:text-4xl lg:text-5xl font-heading font-bold text-text-primary mb-4"
          >
            We Understand Your Struggle
          </SplitReveal>
          <SplitReveal
            as="p"
            type="words"
            stagger={0.03}
            className="text-lg text-text-secondary max-w-2xl mx-auto"
          >
            Finding a salon that delivers consistent, exceptional results shouldn't be this hard.
          </SplitReveal>
        </div>

        <div className="grid md:grid-cols-3 gap-6 md:gap-8">
          {PROBLEMS.map((problem, index) => (
            <div
              key={index}
              className="group p-8 bg-background rounded-2xl border border-border hover:border-primary/50 transition-all duration-500"
            >
              <div className="w-14 h-14 rounded-xl bg-primary/10 flex items-center justify-center mb-6 group-hover:bg-primary/20 transition-colors duration-300">
                <problem.icon size={28} className="text-primary" />
              </div>
              <h3 className="text-xl font-heading font-semibold text-text-primary mb-3">
                {problem.title}
              </h3>
              <p className="text-text-secondary leading-relaxed">
                {problem.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}