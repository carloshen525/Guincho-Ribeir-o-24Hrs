import React from 'react';
import {
  Bike,
  CarFront,
  MapPinned,
  Siren,
  Truck,
} from 'lucide-react';
import WhatsAppIcon from './WhatsAppIcon';
import { businessInfo, services } from '../data/content';

const iconMap = {
  Bike,
  CarFront,
  MapPinned,
  Siren,
  Truck,
};

export default function Services() {
  return (
    <>
      <section className="relative overflow-hidden bg-[#10131a] py-16 text-white sm:py-20">
        <div className="mx-auto grid max-w-7xl items-center gap-8 px-4 sm:px-6 lg:grid-cols-12 lg:gap-16 lg:px-8">
          <div className="lg:col-span-5">
            <span className="text-xs font-extrabold uppercase tracking-widest text-[#E51920] sm:text-sm">
              Conte com a gente
            </span>
            <h2 className="mt-3 font-['Montserrat',sans-serif] text-3xl font-black leading-tight tracking-tight text-white sm:text-4xl">
              Guincho Ribeirão 24HRS: quando você mais precisa, estamos
              disponíveis.
            </h2>
          </div>
          <p className="border-l-2 border-[#E51920] pl-5 text-base leading-relaxed text-neutral-300 sm:text-lg lg:col-span-7">
            Sabemos que ficar parado com o veículo pode acontecer a qualquer
            momento. Por isso, oferecemos atendimento 24 horas para auxiliar
            motoristas em Ribeirão Preto e região, realizando remoção e
            transporte de veículos com segurança e cuidado.
          </p>
        </div>
      </section>

      <section
        id="servicos"
        className="scroll-mt-24 bg-[#0b0d11] py-20 text-white lg:py-24"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-3xl text-center">
            <span className="text-xs font-extrabold uppercase tracking-widest text-[#E51920] sm:text-sm">
              Nossos serviços
            </span>
            <h2 className="mt-3 font-['Montserrat',sans-serif] text-3xl font-black leading-tight tracking-tight text-white sm:text-4xl lg:text-[42px]">
              Guincho 24 horas e reboque em Ribeirão Preto
            </h2>
            <p className="mt-3 text-base leading-relaxed text-neutral-300 sm:text-lg">
              Auto socorro em Ribeirão Preto para carros, motos e outros
              veículos, com atendimento para emergências e transportes
              programados.
            </p>
          </div>

          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {services.map((service) => {
              const Icon = iconMap[service.icon];

              return (
                <article
                  key={service.title}
                  className="group rounded-2xl border border-neutral-800 bg-gradient-to-b from-[#151922] to-[#0e1117] p-6 transition-all duration-300 hover:-translate-y-1 hover:border-[#E51920]/50"
                >
                  <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl border border-neutral-700 bg-neutral-900 text-[#E51920] transition-colors group-hover:border-[#E51920] group-hover:bg-[#E51920] group-hover:text-white">
                    <Icon className="h-6 w-6" />
                  </div>
                  <h3 className="font-['Montserrat',sans-serif] text-lg font-bold text-white">
                    {service.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-neutral-300">
                    {service.description}
                  </p>
                </article>
              );
            })}
          </div>

          <div className="mt-9 text-center">
            <a
              href={businessInfo.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#22C55E] px-6 py-3.5 text-sm font-bold text-white transition-colors hover:bg-[#16A34A]"
            >
              <WhatsAppIcon className="h-5 w-5 text-white" />
              Chamar no WhatsApp
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
