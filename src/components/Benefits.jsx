import React from 'react';
import { Clock, ShieldCheck, Zap, MapPin } from 'lucide-react';
import WhatsAppIcon from './WhatsAppIcon';
import { benefits, businessInfo } from '../data/content';

const iconMap = {
  Clock,
  ShieldCheck,
  Zap,
  MapPin,
};

export default function Benefits() {
  return (
    <section
      id="beneficios"
      className="relative bg-[#0b0d11] py-20 text-white lg:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <div className="mb-2 inline-flex items-center gap-2">
            <span className="h-2 w-2 rounded-full bg-[#E51920]" />
            <span className="text-xs font-extrabold uppercase tracking-widest text-[#E51920] sm:text-sm">
              Diferenciais
            </span>
          </div>

          <h2 className="font-['Montserrat',sans-serif] text-3xl font-black uppercase leading-tight tracking-tight text-white sm:text-4xl lg:text-[42px]">
            Por que chamar a Guincho Ribeirão 24HRS?
          </h2>

          <p className="mt-3 text-base font-normal leading-relaxed text-neutral-300 sm:text-lg">
            Guincho perto de você em Ribeirão Preto, com disponibilidade 24
            horas, agilidade e cuidado com o seu veículo.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {benefits.map((benefit) => {
            const Icon = iconMap[benefit.icon] || ShieldCheck;

            return (
              <div
                key={benefit.title}
                className="group flex flex-col rounded-2xl border border-neutral-800 bg-gradient-to-b from-[#151922] to-[#0e1117] p-6 transition-all duration-300 hover:-translate-y-1 hover:border-[#E51920]/50 hover:shadow-xl hover:shadow-black/40"
              >
                <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl border border-neutral-700 bg-neutral-900 text-[#E51920] transition-colors duration-300 group-hover:border-[#E51920] group-hover:bg-[#E51920] group-hover:text-white">
                  <Icon className="h-6 w-6" />
                </div>

                <h3 className="font-['Montserrat',sans-serif] text-lg font-bold text-white">
                  {benefit.title}
                </h3>

                <p className="mt-2 text-sm leading-relaxed text-neutral-300">
                  {benefit.description}
                </p>
              </div>
            );
          })}
        </div>

        <div className="mt-10 flex flex-col items-center justify-between gap-4 rounded-2xl border border-neutral-800 bg-neutral-900/60 px-6 py-5 sm:flex-row">
          <div className="flex items-center gap-3 text-left">
            <div className="flex h-11 w-11 flex-shrink-0 items-center justify-center rounded-xl bg-[#E51920] text-white">
              <Clock className="h-5 w-5" />
            </div>
            <div>
              <p className="font-bold text-white">Pronto para atender agora</p>
              <p className="text-xs text-neutral-400">
                Atendimento 24 horas em {businessInfo.cityState}.
              </p>
            </div>
          </div>

          <a
            href={businessInfo.whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#22C55E] px-5 py-3 text-sm font-bold text-white transition-all hover:bg-[#16A34A] active:scale-95 sm:w-auto"
          >
            <WhatsAppIcon className="h-4 w-4 text-white" />
            <span>Chamar no WhatsApp</span>
          </a>
        </div>
      </div>
    </section>
  );
}
