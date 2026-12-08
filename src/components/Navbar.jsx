import React, { useState, useEffect } from 'react';
import { Phone, Menu, X } from 'lucide-react';
import Logo from './Logo';
import WhatsAppIcon from './WhatsAppIcon';
import { businessInfo, navLinks } from '../data/content';

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('inicio');

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);

      const sections = navLinks.map((link) => link.href.replace('#', ''));
      for (const sectionId of sections) {
        const el = document.getElementById(sectionId);
        if (el) {
          const rect = el.getBoundingClientRect();
          if (rect.top <= 140 && rect.bottom >= 140) {
            setActiveSection(sectionId);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header
      className={`fixed left-0 right-0 top-0 z-50 transition-all duration-300 ${
        isScrolled
          ? 'border-b border-neutral-800/80 bg-[#0b0d11]/95 py-2.5 shadow-lg shadow-black/40 backdrop-blur-md sm:py-3'
          : 'border-b border-neutral-800/50 bg-[#0b0d11] py-3 sm:py-3.5'
      }`}
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between gap-4">
          <a
            href="#inicio"
            className="group rounded-lg p-1 focus:outline-none focus:ring-2 focus:ring-red-500"
          >
            <Logo />
          </a>

          {/* Desktop navigation */}
          <nav className="hidden items-center gap-1 lg:flex xl:gap-2">
            {navLinks.map((link) => {
              const sectionId = link.href.replace('#', '');
              const isActive = activeSection === sectionId;

              return (
                <a
                  key={link.label}
                  href={link.href}
                  className={`relative rounded-md px-3.5 py-2 text-sm font-medium transition-colors duration-200 ${
                    isActive
                      ? 'font-semibold text-white'
                      : 'text-neutral-300 hover:bg-white/5 hover:text-white'
                  }`}
                >
                  {link.label}
                  {isActive && (
                    <span className="absolute bottom-0 left-3.5 right-3.5 h-[2px] rounded-full bg-[#E51920] shadow-[0_0_8px_#E51920]" />
                  )}
                </a>
              );
            })}
          </nav>

          {/* Desktop CTAs */}
          <div className="hidden items-center gap-2.5 sm:flex">
            <a
              href={businessInfo.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-2 rounded-lg bg-[#22C55E] px-4 py-2 text-xs font-bold text-white shadow-md shadow-emerald-950/40 transition-all hover:bg-[#16A34A] hover:shadow-emerald-700/30 active:scale-95 sm:text-sm"
              title="Chamar no WhatsApp"
            >
              <WhatsAppIcon className="h-4 w-4 text-white transition-transform group-hover:scale-110" />
              <span>WhatsApp</span>
            </a>

            <a
              href={businessInfo.phoneCallUrl}
              className="group inline-flex items-center gap-2 rounded-lg bg-[#E51920] px-4 py-2 text-xs font-bold text-white shadow-md shadow-red-950/40 transition-all hover:bg-[#c91218] hover:shadow-red-700/30 active:scale-95 sm:text-sm"
              title="Ligar agora"
            >
              <Phone className="h-4 w-4 fill-white transition-transform group-hover:rotate-12" />
              <span>Ligar agora</span>
            </a>
          </div>

          {/* Mobile controls */}
          <div className="flex items-center gap-2 sm:hidden">
            <a
              href={businessInfo.phoneCallUrl}
              className="rounded-lg bg-[#E51920] p-2 text-white shadow-sm active:scale-95"
              aria-label="Ligar agora"
            >
              <Phone className="h-4 w-4 fill-white" />
            </a>
            <button
              type="button"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="rounded-lg p-2 text-neutral-300 hover:bg-neutral-800 hover:text-white focus:outline-none"
              aria-label="Abrir menu"
            >
              {mobileMenuOpen ? (
                <X className="h-6 w-6" />
              ) : (
                <Menu className="h-6 w-6" />
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile drawer */}
      {mobileMenuOpen && (
        <div className="animate-fadeIn border-b border-neutral-800 bg-[#0c0e12] px-4 pb-6 pt-3 sm:hidden">
          <nav className="mb-4 flex flex-col space-y-1">
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className="rounded-lg px-3 py-2.5 text-base font-medium text-neutral-300 transition-colors hover:bg-neutral-800/80 hover:text-white"
              >
                {link.label}
              </a>
            ))}
          </nav>

          <div className="grid grid-cols-2 gap-2 border-t border-neutral-800 pt-3">
            <a
              href={businessInfo.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-2 rounded-lg bg-[#22C55E] py-3 text-sm font-bold text-white shadow-sm"
            >
              <WhatsAppIcon className="h-4 w-4 text-white" />
              <span>WhatsApp</span>
            </a>
            <a
              href={businessInfo.phoneCallUrl}
              className="flex items-center justify-center gap-2 rounded-lg bg-[#E51920] py-3 text-sm font-bold text-white shadow-sm"
            >
              <Phone className="h-4 w-4 fill-white" />
              <span>Ligar agora</span>
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
