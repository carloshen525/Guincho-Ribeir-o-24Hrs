import React from 'react';
import WhatsAppIcon from './WhatsAppIcon';
import { businessInfo } from '../data/content';

export default function FloatingWhatsApp() {
  return (
    <div className="fixed bottom-6 right-6 z-40 hidden sm:block">
      <a
        href={businessInfo.whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="group relative flex h-14 w-14 items-center justify-center rounded-full bg-[#22C55E] text-white shadow-2xl shadow-emerald-950/60 transition-all duration-300 hover:scale-110 hover:bg-[#16A34A] active:scale-95"
        aria-label="Abrir conversa no WhatsApp"
      >
        <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-green-400 opacity-30" />
        <WhatsAppIcon className="h-7 w-7 text-white transition-transform group-hover:scale-110" />
      </a>
    </div>
  );
}
