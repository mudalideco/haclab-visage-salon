'use client';
import { useState } from 'react';
import { SplitReveal } from '@/components/primitives/SplitReveal';
import { MagneticButton } from '@/components/primitives/MagneticButton';
import { MessageCircle, User, Phone, Calendar, Send } from 'lucide-react';

export function FinalCTA() {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    service: '',
    date: '',
    message: '',
  });

  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const whatsappMessage = `Hi Visage Salon! I'd like to book an appointment.

Name: ${formData.name}
Phone: ${formData.phone}
Service: ${formData.service}
Preferred Date: ${formData.date}
${formData.message ? `Additional notes: ${formData.message}` : ''}`;

    const whatsappUrl = `https://wa.me/256754372648?text=${encodeURIComponent(whatsappMessage)}`;
    window.open(whatsappUrl, '_blank');
    setSubmitted(true);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData(prev => ({ ...prev, [e.target.name]: e.target.value }));
  };

  return (
    <section className="py-20 md:py-32 bg-gradient-to-b from-background to-surface relative overflow-hidden">
      {/* Decorative elements */}
      <div className="absolute top-1/2 left-1/4 w-64 h-64 bg-primary/10 rounded-full blur-3xl" />
      <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-secondary/5 rounded-full blur-3xl" />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
        <SplitReveal
          as="h2"
          type="words"
          stagger={0.04}
          className="text-3xl md:text-4xl lg:text-5xl font-heading font-bold text-text-primary mb-6"
        >
          Ready to Transform?
        </SplitReveal>

        <SplitReveal
          as="p"
          type="words"
          stagger={0.03}
          className="text-lg text-text-secondary mb-10 max-w-2xl mx-auto"
        >
          Book your appointment today and experience the Visage difference.
          Send us a message on WhatsApp or fill out the form below.
        </SplitReveal>

        {submitted ? (
          <div className="bg-surface border border-border rounded-2xl p-8 max-w-lg mx-auto">
            <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-primary/20 flex items-center justify-center">
              <MessageCircle size={32} className="text-primary" />
            </div>
            <h3 className="text-xl font-heading font-semibold text-text-primary mb-2">Message Sent!</h3>
            <p className="text-text-secondary mb-4">
              Your booking request has been prepared. Click below to send it via WhatsApp.
            </p>
            <a
              href={`https://wa.me/256754372648`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-6 py-3 bg-primary text-white font-medium rounded-full hover:bg-primary/90 transition-colors"
            >
              Continue on WhatsApp
            </a>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="bg-surface border border-border rounded-2xl p-6 md:p-8 max-w-lg mx-auto text-left">
            <div className="grid sm:grid-cols-2 gap-4 mb-4">
              <div>
                <label htmlFor="name" className="block text-sm font-medium text-text-secondary mb-2">
                  Your Name
                </label>
                <div className="relative">
                  <User size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-text-secondary/50" />
                  <input
                    type="text"
                    id="name"
                    name="name"
                    required
                    value={formData.name}
                    onChange={handleChange}
                    className="w-full pl-10 pr-4 py-3 bg-background border border-border rounded-xl text-text-primary placeholder:text-text-secondary/50 focus:outline-none focus:border-primary transition-colors"
                    placeholder="Sarah Nakato"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="phone" className="block text-sm font-medium text-text-secondary mb-2">
                  Phone Number
                </label>
                <div className="relative">
                  <Phone size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-text-secondary/50" />
                  <input
                    type="tel"
                    id="phone"
                    name="phone"
                    required
                    value={formData.phone}
                    onChange={handleChange}
                    className="w-full pl-10 pr-4 py-3 bg-background border border-border rounded-xl text-text-primary placeholder:text-text-secondary/50 focus:outline-none focus:border-primary transition-colors"
                    placeholder="+256 700 000 000"
                  />
                </div>
              </div>
            </div>

            <div className="grid sm:grid-cols-2 gap-4 mb-4">
              <div>
                <label htmlFor="service" className="block text-sm font-medium text-text-secondary mb-2">
                  Service Needed
                </label>
                <div className="relative">
                  <Calendar size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-text-secondary/50" />
                  <select
                    id="service"
                    name="service"
                    required
                    value={formData.service}
                    onChange={handleChange}
                    className="w-full pl-10 pr-4 py-3 bg-background border border-border rounded-xl text-text-primary focus:outline-none focus:border-primary transition-colors appearance-none"
                  >
                    <option value="">Select service</option>
                    <option value="hair">Hair Styling</option>
                    <option value="manicure">Manicure & Pedicure</option>
                    <option value="massage">Massage Therapy</option>
                    <option value="facial">Facial Treatment</option>
                    <option value="bridal">Bridal & Events</option>
                    <option value="other">Other</option>
                  </select>
                </div>
              </div>

              <div>
                <label htmlFor="date" className="block text-sm font-medium text-text-secondary mb-2">
                  Preferred Date
                </label>
                <input
                  type="date"
                  id="date"
                  name="date"
                  value={formData.date}
                  onChange={handleChange}
                  className="w-full px-4 py-3 bg-background border border-border rounded-xl text-text-primary focus:outline-none focus:border-primary transition-colors"
                />
              </div>
            </div>

            <div className="mb-6">
              <label htmlFor="message" className="block text-sm font-medium text-text-secondary mb-2">
                Additional Notes (Optional)
              </label>
              <textarea
                id="message"
                name="message"
                rows={3}
                value={formData.message}
                onChange={handleChange}
                className="w-full px-4 py-3 bg-background border border-border rounded-xl text-text-primary placeholder:text-text-secondary/50 focus:outline-none focus:border-primary transition-colors resize-none"
                placeholder="Any specific requests or details..."
              />
            </div>

            <MagneticButton>
              <button
                type="submit"
                className="w-full flex items-center justify-center gap-2 px-6 py-4 bg-primary text-white text-base font-semibold rounded-xl hover:bg-primary/90 transition-all duration-300"
              >
                <Send size={18} />
                Book via WhatsApp
              </button>
            </MagneticButton>
          </form>
        )}
      </div>
    </section>
  );
}