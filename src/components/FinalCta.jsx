import React from 'react';
import { Phone, Clock } from 'lucide-react';
import WhatsAppIcon from './WhatsAppIcon';
import { businessInfo } from '../data/content';

export default function FinalCta() {
  return (
    <section
      id="contato"
      className="relative overflow-hidden bg-gradient-to-br from-[#b91118] via-[#8f0d13] to-[#3a0608] py-20 text-white lg:py-24"
    >
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_rgba(255,255,255,0.16),_transparent_55%)]" />
      <div className="absolute -bottom-24 -left-24 h-72 w-72 rounded-full bg-black/30 blur-3xl" />

      <div className="relative mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
        <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-white/20 bg-black/20 px-3.5 py-1.5">
          <Clock className="h-3.5 w-3.5 text-white" />
          <span className="text-[10px] font-bold uppercase tracking-[0.16em] text-white sm:text-xs">
            Atendimento 24 horas em {businessInfo.cityState}
          </span>
        </div>

        <h2 className="font-['Montserrat',sans-serif] text-3xl font-black leading-tight tracking-tight text-white sm:text-5xl lg:text-6xl">
          Seu veículo parou? Não fique esperando.
        </h2>

        <p className="mx-auto mt-4 max-w-2xl text-base font-normal leading-relaxed text-red-50 sm:text-lg">
          Entre em contato agora pelo WhatsApp e solicite seu atendimento de
          guincho.
        </p>

        <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <a
            href={businessInfo.whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex w-full items-center justify-center gap-2.5 rounded-xl bg-[#22C55E] px-7 py-4 text-base font-bold text-white shadow-2xl shadow-black/30 transition-all hover:bg-[#16A34A] active:scale-[0.98] sm:w-auto"
          >
            <WhatsAppIcon className="h-5 w-5 text-white transition-transform group-hover:scale-110" />
            <span>Solicitar Guincho 24H</span>
          </a>

          <a
            href={businessInfo.phoneCallUrl}
            className="inline-flex w-full items-center justify-center gap-2 rounded-xl border border-white/25 bg-black/20 px-6 py-4 text-sm font-bold text-white backdrop-blur-sm transition-all hover:bg-black/30 active:scale-[0.98] sm:w-auto"
          >
            <Phone className="h-4 w-4 fill-white" />
            <span>Ligar: {businessInfo.phoneDisplay}</span>
          </a>
        </div>

        <p className="mt-6 text-xs font-medium text-red-100/80">
          Remoção e transporte de veículos com segurança e chegada rápida.
        </p>
      </div>
    </section>
  );
}
