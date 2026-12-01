"use client";

import { MessageCircle } from "lucide-react";
import { buildWhatsAppUrl } from "@/lib/whatsapp";

export function WhatsAppButton() {
  const href = buildWhatsAppUrl();

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with us on WhatsApp"
      className="fixed bottom-5 right-5 z-50 inline-flex items-center gap-2.5 rounded-full bg-whatsapp-600 px-4 py-3 text-sm font-semibold text-white shadow-[0_12px_28px_-6px_rgba(30,142,51,0.34)] ring-2 ring-whatsapp-500/40 transition-all duration-200 hover:bg-whatsapp-700 hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-whatsapp-600 sm:bottom-6 sm:right-6"
    >
      <span className="flex h-5 w-5 items-center justify-center rounded-full bg-whatsapp-500 text-white">
        <MessageCircle className="h-3.5 w-3.5 fill-current" aria-hidden="true" />
      </span>
      <span className="hidden sm:inline">WhatsApp Us</span>
    </a>
  );
}
