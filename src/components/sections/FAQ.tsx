'use client';
import { useState } from 'react';
import { SplitReveal } from '@/components/primitives/SplitReveal';
import { ChevronDown } from 'lucide-react';

const FAQS = [
  {
    question: "Do I need an appointment or can I walk in?",
    answer: "While walk-ins are welcome, we recommend booking an appointment to ensure we can accommodate you at your preferred time. You can easily book via WhatsApp at +256 754 372648.",
  },
  {
    question: "What are your operating hours?",
    answer: "We're open Monday to Saturday from 8:00 AM to 7:00 PM, and Sundays from 10:00 AM to 5:00 PM. Hours may vary on public holidays — contact us to confirm.",
  },
  {
    question: "Do you offer services for both men and women?",
    answer: "Absolutely! Visage Salon is a unisex salon, welcoming clients of all genders. We offer a full range of services tailored to everyone's needs.",
  },
  {
    question: "What payment methods do you accept?",
    answer: "We accept Cash, Mobile Money (MTN, Airtel), and Bank transfers. Payment is due at the time of service.",
  },
  {
    question: "Do you offer gift certificates?",
    answer: "Yes! Gift certificates are available for any amount. They're perfect for birthdays, anniversaries, or just because. Contact us via WhatsApp to purchase.",
  },
  {
    question: "What brands do you use for hair and beauty products?",
    answer: "We use premium international brands including Matrix, Olaplex, OPI for nails, and Dermalogica for facials. All products are carefully selected for quality and safety.",
  },
];

export function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <section className="py-20 md:py-32 bg-background">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <SplitReveal
            as="span"
            type="chars"
            stagger={0.03}
            className="inline-block text-sm font-semibold uppercase tracking-widest text-primary mb-4"
          >
            FAQ
          </SplitReveal>
          <SplitReveal
            as="h2"
            type="words"
            stagger={0.04}
            className="text-3xl md:text-4xl lg:text-5xl font-heading font-bold text-text-primary mb-4"
          >
            Frequently Asked Questions
          </SplitReveal>
          <SplitReveal
            as="p"
            type="words"
            stagger={0.03}
            className="text-lg text-text-secondary"
          >
            Find answers to common questions about our services.
          </SplitReveal>
        </div>

        <div className="space-y-4">
          {FAQS.map((faq, index) => (
            <div
              key={index}
              className="border border-border rounded-xl overflow-hidden"
            >
              <button
                onClick={() => setOpenIndex(openIndex === index ? null : index)}
                className="w-full flex items-center justify-between p-5 text-left bg-surface hover:bg-muted transition-colors"
              >
                <span className="font-medium text-text-primary pr-4">{faq.question}</span>
                <ChevronDown
                  size={20}
                  className={`text-text-secondary flex-shrink-0 transition-transform duration-300 ${
                    openIndex === index ? 'rotate-180' : ''
                  }`}
                />
              </button>
              <div
                className={`overflow-hidden transition-all duration-300 ${
                  openIndex === index ? 'max-h-96' : 'max-h-0'
                }`}
              >
                <p className="p-5 pt-0 text-text-secondary leading-relaxed">
                  {faq.answer}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}