'use client';
import { SplitReveal } from '@/components/primitives/SplitReveal';
import { User } from 'lucide-react';
import { FaInstagram } from 'react-icons/fa6';

const TEAM = [
  {
    name: "Grace Atim",
    role: "Senior Hairstylist",
    image: "https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?q=80&w=400&auto=format&fit=crop",
    specialties: ["Hair Coloring", "Braiding", "Styling"],
    instagram: "@gracehair",
  },
  {
    name: "Shamim Nambei",
    role: "Nail Technician",
    image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=400&auto=format&fit=crop",
    specialties: ["Gel Nails", "Nail Art", "Pedicure"],
    instagram: "@shamnails_",
  },
  {
    name: "Divine Amono",
    role: "Massage Therapist",
    image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?q=80&w=400&auto=format&fit=crop",
    specialties: ["Swedish Massage", "Deep Tissue", "Aromatherapy"],
    instagram: "@divinemassage",
  },
  {
    name: "More Team Members",
    role: "Various Services",
    image: "",
    specialties: ["Consultation", "Walk-ins Welcome"],
    instagram: "@visagesalon_kyanja",
  },
];

export function Team() {
  return (
    <section className="py-20 md:py-32 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <SplitReveal
            as="span"
            type="chars"
            stagger={0.03}
            className="inline-block text-sm font-semibold uppercase tracking-widest text-primary mb-4"
          >
            Our Team
          </SplitReveal>
          <SplitReveal
            as="h2"
            type="words"
            stagger={0.04}
            className="text-3xl md:text-4xl lg:text-5xl font-heading font-bold text-text-primary mb-4"
          >
            Meet Our Experts
          </SplitReveal>
          <SplitReveal
            as="p"
            type="words"
            stagger={0.03}
            className="text-lg text-text-secondary max-w-2xl mx-auto"
          >
            Our talented team of beauty professionals is ready to help you look and feel your best.
          </SplitReveal>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {TEAM.map((member, index) => (
            <div
              key={index}
              className="group relative bg-surface rounded-2xl overflow-hidden border border-border hover:border-primary/30 transition-all duration-300"
            >
              {/* Image */}
              <div className="aspect-[3/4] relative bg-muted flex items-center justify-center">
                {member.image ? (
                  <img
                    src={member.image}
                    alt={member.name}
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <User size={64} className="text-text-secondary/50" />
                )}
              </div>

              {/* Content */}
              <div className="p-5">
                <h3 className="font-heading font-semibold text-text-primary mb-1">{member.name}</h3>
                <p className="text-sm text-primary mb-3">{member.role}</p>
                <div className="flex flex-wrap gap-2 mb-4">
                  {member.specialties.map((specialty, i) => (
                    <span key={i} className="text-xs px-2 py-1 bg-background rounded-full text-text-secondary">
                      {specialty}
                    </span>
                  ))}
                </div>
                <a
                  href={`https://instagram.com/${member.instagram.replace('@', '')}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-sm text-text-secondary hover:text-primary transition-colors"
                >
                  <FaInstagram size={16} />
                  {member.instagram}
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}