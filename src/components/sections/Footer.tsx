'use client';
import { MapPin, Phone, Clock } from 'lucide-react';
import { FaInstagram, FaFacebook } from 'react-icons/fa6';

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-background border-t border-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Main Footer */}
        <div className="py-12 md:py-16 grid md:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12">
          {/* Brand */}
          <div className="lg:col-span-1">
            <div className="mb-4">
              <span className="text-2xl font-heading font-semibold text-text-primary">Visage</span>
              <span className="text-lg text-text-secondary"> Salon</span>
            </div>
            <p className="text-text-secondary text-sm mb-4">
              Premium unisex salon in Kyanja offering expert hair styling, nail care, and massage
              therapies. Your transformation starts here.
            </p>
            <div className="flex gap-3">
              <a
                href="https://instagram.com/visagesalon_kyanja"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-lg bg-surface border border-border flex items-center justify-center text-text-secondary hover:text-primary hover:border-primary/50 transition-colors"
                aria-label="Instagram"
              >
                <FaInstagram size={18} />
              </a>
              <a
                href="https://facebook.com/Visage-Salon-Kyanja"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-lg bg-surface border border-border flex items-center justify-center text-text-secondary hover:text-primary hover:border-primary/50 transition-colors"
                aria-label="Facebook"
              >
                <FaFacebook size={18} />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-heading font-semibold text-text-primary mb-4">Quick Links</h4>
            <ul className="space-y-2">
              {['Services', 'Gallery', 'About', 'Contact'].map((link) => (
                <li key={link}>
                  <a
                    href={`#${link.toLowerCase()}`}
                    className="text-text-secondary text-sm hover:text-primary transition-colors"
                  >
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="font-heading font-semibold text-text-primary mb-4">Services</h4>
            <ul className="space-y-2">
              {[
                'Hair Styling',
                'Manicure & Pedicure',
                'Massage Therapy',
                'Facial Treatments',
                'Bridal & Events',
              ].map((service) => (
                <li key={service}>
                  <a href="#services" className="text-text-secondary text-sm hover:text-primary transition-colors">
                    {service}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-heading font-semibold text-text-primary mb-4">Contact</h4>
            <ul className="space-y-3">
              <li>
                <a
                  href="https://maps.google.com/?q=Kyanja+Ring+Road+Kampala+Uganda"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-start gap-3 text-text-secondary text-sm hover:text-primary transition-colors"
                >
                  <MapPin size={16} className="flex-shrink-0 mt-0.5" />
                  Kyanja Ring Road, Kampala
                </a>
              </li>
              <li>
                <a
                  href="tel:+256754372648"
                  className="flex items-center gap-3 text-text-secondary text-sm hover:text-primary transition-colors"
                >
                  <Phone size={16} className="flex-shrink-0" />
                  +256 754 372648
                </a>
              </li>
              <li className="flex items-start gap-3 text-text-secondary text-sm">
                <Clock size={16} className="flex-shrink-0 mt-0.5" />
                <span>Mon-Sat: 8AM-7PM<br />Sun: 10AM-5PM</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="py-6 border-t border-border flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-sm text-text-secondary">
            © {currentYear} Visage Salon. All rights reserved.
          </p>
          <p className="text-sm text-text-secondary">
            Powered by{' '}
            <a
              href="https://haclab.net"
              target="_blank"
              rel="noopener noreferrer"
              className="text-text-secondary hover:text-primary transition-colors font-medium"
            >
              Haclab Co Ltd
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}