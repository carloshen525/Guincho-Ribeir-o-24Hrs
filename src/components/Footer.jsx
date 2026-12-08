import React from 'react';
import { Phone, MapPin, Clock } from 'lucide-react';
import Logo from './Logo';
import WhatsAppIcon from './WhatsAppIcon';
import { businessInfo, navLinks } from '../data/content';

const currentYear = new Date().getFullYear();

export default function Footer() {
  return (
    <footer className="relative border-t border-neutral-800/80 bg-[#07080a] pb-28 pt-16 text-sm text-neutral-400 sm:pb-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 border-b border-neutral-800/80 pb-12 md:grid-cols-2 lg:grid-cols-12 lg:gap-8">
          {/* Brand */}
          <div className="lg:col-span-5">
            <a href="#inicio" className="inline-block">
              <Logo size="large" />
            </a>

            <p className="mt-4 max-w-sm text-sm leading-relaxed text-neutral-400">
              Guincho 24 horas para remoção e transporte de veículos em{' '}
              {businessInfo.cityState}. Atendimento rápido, seguro e sem
              complicação.
            </p>

            <span className="mt-5 inline-flex items-center gap-1.5 rounded-full border border-emerald-800/40 bg-emerald-950/50 px-3 py-1 text-xs font-semibold text-emerald-400">
              <span className="h-2 w-2 animate-pulse rounded-full bg-emerald-500" />
              Atendimento 24 horas
            </span>
          </div>

          {/* Navigation */}
          <div className="lg:col-span-3">
            <h4 className="mb-4 font-['Montserrat',sans-serif] text-xs font-bold uppercase tracking-wider text-white">
              Navegação
            </h4>
            <ul className="space-y-2.5">
              {navLinks.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="transition-colors hover:text-white"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div className="lg:col-span-4">
            <h4 className="mb-4 font-['Montserrat',sans-serif] text-xs font-bold uppercase tracking-wider text-white">
              Atendimento imediato
            </h4>

            <div className="space-y-3">
              <a
                href={businessInfo.phoneCallUrl}
                className="flex items-center gap-3 text-base font-bold text-white transition-colors hover:text-[#E51920]"
              >
                <span className="flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-lg bg-[#E51920] text-white">
                  <Phone className="h-4 w-4 fill-white" />
                </span>
                <span>{businessInfo.phoneDisplay}</span>
              </a>

              <a
                href={businessInfo.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 text-base font-bold text-white transition-colors hover:text-green-400"
              >
                <span className="flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-lg bg-[#22C55E] text-white">
                  <WhatsAppIcon className="h-4 w-4 text-white" />
                </span>
                <span>Chamar no WhatsApp</span>
              </a>

              <div className="flex items-start gap-3 pt-1 text-xs text-neutral-400">
                <MapPin className="mt-0.5 h-4 w-4 flex-shrink-0 text-[#E51920]" />
                <span>{businessInfo.cityState}</span>
              </div>

              <div className="flex items-center gap-3 text-xs text-neutral-400">
                <Clock className="h-4 w-4 flex-shrink-0 text-[#E51920]" />
                <span>{businessInfo.availability}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="flex flex-col items-center justify-between gap-3 pt-6 text-xs text-neutral-500 sm:flex-row">
          <p>
            © {currentYear} {businessInfo.name} — {businessInfo.cityState}.
            Todos os direitos reservados.
          </p>
          <p className="text-[11px] font-normal tracking-wide text-neutral-600">
            Guincho, reboque e transporte de veículos 24 horas.
          </p>
        </div>
      </div>
    </footer>
  );
}
