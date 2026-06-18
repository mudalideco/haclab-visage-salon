'use client';
import { useState } from 'react';
import { Menu, X, Phone } from 'lucide-react';
import { FaInstagram } from 'react-icons/fa6';
import { MagneticButton } from '@/components/primitives/MagneticButton';

const NAV_LINKS = [
  { label: 'Services', href: '#services' },
  { label: 'Gallery', href: '#gallery' },
  { label: 'About', href: '#about' },
  { label: 'Contact', href: '#contact' },
];

export function Header() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-lg border-b border-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 md:h-20">
          {/* Logo */}
          <a href="#" className="flex items-center gap-2">
            <span className="text-2xl md:text-3xl font-heading font-semibold text-text-primary">
              Visage
            </span>
            <span className="text-sm md:text-base text-text-secondary">Salon</span>
          </a>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-8">
            {NAV_LINKS.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className="text-sm font-medium text-text-secondary hover:text-primary transition-colors duration-300"
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Desktop CTA */}
          <div className="hidden md:flex items-center gap-4">
            <a
              href="https://instagram.com/visagesalon_kyanja"
              target="_blank"
              rel="noopener noreferrer"
              className="p-2 text-text-secondary hover:text-primary transition-colors"
              aria-label="Instagram"
            >
              <FaInstagram size={20} />
            </a>
            <MagneticButton>
              <a
                href="https://wa.me/256754372648"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-2.5 bg-primary text-white text-sm font-medium rounded-full hover:bg-primary/90 transition-colors"
              >
                <Phone size={16} />
                Book Now
              </a>
            </MagneticButton>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden p-2 text-text-primary"
            aria-label="Toggle menu"
          >
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <div className={`md:hidden transition-all duration-300 ${isOpen ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'} overflow-hidden bg-background border-t border-border`}>
        <nav className="px-4 py-4 space-y-3">
          {NAV_LINKS.map((link) => (
            <a
              key={link.label}
              href={link.href}
              onClick={() => setIsOpen(false)}
              className="block text-base font-medium text-text-secondary hover:text-primary transition-colors py-2"
            >
              {link.label}
            </a>
          ))}
          <a
            href="https://wa.me/256754372648"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 px-5 py-3 bg-primary text-white text-sm font-medium rounded-full w-fit mt-4"
          >
            <Phone size={16} />
            Book via WhatsApp
          </a>
        </nav>
      </div>
    </header>
  );
}