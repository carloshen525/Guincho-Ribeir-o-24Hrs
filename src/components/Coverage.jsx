import React from 'react';
import { MapPin, Clock, CheckCircle2, Phone } from 'lucide-react';
import WhatsAppIcon from './WhatsAppIcon';
import { businessInfo, serviceGallery } from '../data/content';

export default function Coverage() {
  return (
    <section
      id="atendimento"
      className="relative overflow-hidden bg-[#0d0f14] py-20 text-white lg:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl">
          <div className="mb-2 inline-flex items-center gap-2">
            <span className="h-2 w-2 rounded-full bg-[#E51920]" />
            <span className="text-xs font-extrabold uppercase tracking-widest text-[#E51920] sm:text-sm">
              Cobertura
            </span>
          </div>

          <h2 className="font-['Montserrat',sans-serif] text-3xl font-black uppercase leading-tight tracking-tight text-white sm:text-4xl lg:text-[42px]">
            Reboque Ribeirão Preto e atendimento na região
          </h2>

          <p className="mt-3 text-base font-normal leading-relaxed text-neutral-300 sm:text-lg">
            Procurando guincho perto de mim? Fale com a Guincho Ribeirão 24HRS
            para solicitar remoção e transporte em Ribeirão Preto e região,
            todos os dias, a qualquer hora.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* Main location image */}
          <div className="lg:col-span-7">
            <div className="relative h-full min-h-[320px] overflow-hidden rounded-3xl border border-neutral-800 shadow-2xl">
              <img
                src="/images/preview-estrada.jpg"
                alt={`Atendimento de guincho na estrada em ${businessInfo.cityState}`}
                className="h-full w-full object-cover"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent" />

              <div className="absolute inset-x-5 bottom-5 sm:inset-x-6 sm:bottom-6">
                <div className="flex flex-wrap items-center gap-2.5">
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-black/50 px-3 py-1.5 text-xs font-bold text-white backdrop-blur-sm">
                    <MapPin className="h-3.5 w-3.5 text-[#E51920]" />
                    {businessInfo.cityState}
                  </span>
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-black/50 px-3 py-1.5 text-xs font-bold text-white backdrop-blur-sm">
                    <Clock className="h-3.5 w-3.5 text-[#E51920]" />
                    24 horas
                  </span>
                </div>

                <p className="mt-3 max-w-md text-sm font-medium text-neutral-200 sm:text-base">
                  Base operacional com atendimento urbano e rodoviário.
                </p>
              </div>
            </div>
          </div>

          {/* Coverage details */}
          <div className="lg:col-span-5">
            <div className="flex h-full flex-col rounded-3xl border border-neutral-800 bg-[#12151d] p-6 sm:p-8">
              <h3 className="font-['Montserrat',sans-serif] text-xl font-black text-white sm:text-2xl">
                Onde atendemos
              </h3>

              <p className="mt-2 text-sm leading-relaxed text-neutral-300">
                Atendimento em {businessInfo.cityState} e localidades próximas.
              </p>

              <ul className="mt-5 space-y-3">
                {businessInfo.areasServed.map((area) => (
                  <li
                    key={area}
                    className="flex items-start gap-2.5 text-sm text-neutral-200"
                  >
                    <CheckCircle2 className="mt-0.5 h-4 w-4 flex-shrink-0 text-[#E51920]" />
                    <span>{area}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-6 flex items-start gap-3 rounded-xl border border-neutral-800 bg-neutral-900/70 p-4">
                <MapPin className="mt-0.5 h-5 w-5 flex-shrink-0 text-[#E51920]" />
                <div>
                  <span className="block text-[10px] font-bold uppercase tracking-wider text-neutral-400">
                    Localização
                  </span>
                  <span className="block text-sm font-semibold text-white">
                    {businessInfo.cityState}
                  </span>
                  <span className="mt-1 block text-xs text-neutral-400">
                    {businessInfo.availability}
                  </span>
                </div>
              </div>

              <div className="mt-auto flex flex-col gap-2.5 pt-6">
                <a
                  href={businessInfo.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#22C55E] px-5 py-3.5 text-sm font-bold text-white transition-all hover:bg-[#16A34A] active:scale-95"
                >
                  <WhatsAppIcon className="h-4 w-4 text-white" />
                  <span>Chamar no WhatsApp</span>
                </a>

                <a
                  href={businessInfo.phoneCallUrl}
                  className="inline-flex items-center justify-center gap-2 rounded-xl border border-neutral-700 bg-neutral-800 px-5 py-3 text-sm font-semibold text-white transition-all hover:bg-neutral-700 active:scale-95"
                >
                  <Phone className="h-4 w-4 text-[#E51920]" />
                  <span>Ligar: {businessInfo.phoneDisplay}</span>
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Service gallery */}
        <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-3">
          {serviceGallery.map((image) => (
            <figure
              key={image.src}
              className="group relative overflow-hidden rounded-2xl border border-neutral-800 bg-neutral-900"
            >
              <img
                src={image.src}
                alt={image.alt}
                className="h-52 w-full object-cover transition-transform duration-500 group-hover:scale-105"
                loading="lazy"
              />
              <figcaption className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/90 via-black/50 to-transparent px-4 pb-4 pt-12 text-sm font-bold text-white">
                {image.caption}
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
