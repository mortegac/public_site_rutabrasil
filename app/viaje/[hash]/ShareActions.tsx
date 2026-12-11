'use client';

import { useState } from 'react';

interface ShareActionsProps {
  destino: string;
  dias: number;
}

export default function ShareActions({ destino, dias }: ShareActionsProps) {
  const [copied, setCopied] = useState(false);

  const shareText = `Mira mi viaje a ${destino} (${dias} días) armado con RutaBrasil:`;

  function currentUrl() {
    return typeof window !== 'undefined' ? window.location.href : '';
  }

  async function copyLink() {
    try {
      await navigator.clipboard.writeText(currentUrl());
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      prompt('Copia este enlace', currentUrl());
    }
  }

  function openWhatsApp() {
    const url = `https://wa.me/?text=${encodeURIComponent(`${shareText} ${currentUrl()}`)}`;
    window.open(url, '_blank', 'noopener');
  }

  return (
    <div className="flex flex-wrap gap-3">
      <button
        onClick={openWhatsApp}
        className="inline-flex items-center gap-2 bg-[#25D366] text-white font-bold px-6 py-3 rounded-full hover:opacity-90 transition-opacity text-sm cursor-pointer"
      >
        <svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor" aria-hidden="true">
          <path d="M17.5 14.4c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.96-.94 1.16-.17.2-.35.22-.65.07a8.18 8.18 0 0 1-2.4-1.49 9 9 0 0 1-1.66-2.07c-.17-.3-.02-.46.13-.61.14-.13.3-.35.45-.52.15-.18.2-.3.3-.5.1-.2.05-.38-.02-.53-.08-.15-.67-1.62-.92-2.22-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.8.37-.27.3-1.04 1.02-1.04 2.5 0 1.47 1.07 2.9 1.22 3.1.15.2 2.11 3.22 5.1 4.51.71.31 1.27.5 1.7.63.72.23 1.37.2 1.88.12.58-.08 1.76-.72 2-1.41.25-.7.25-1.29.18-1.41-.08-.13-.28-.2-.58-.35z"/>
          <path d="M12.04 2a9.9 9.9 0 0 0-8.57 14.86L2 22l5.27-1.38A9.9 9.9 0 1 0 12.04 2zm0 18.11a8.2 8.2 0 0 1-4.19-1.15l-.3-.18-3.12.82.83-3.05-.2-.31a8.2 8.2 0 1 1 6.98 3.87z"/>
        </svg>
        Compartir por WhatsApp
      </button>
      <button
        onClick={copyLink}
        className="inline-flex items-center gap-2 border border-gray-300 bg-white text-ink font-semibold px-6 py-3 rounded-full hover:border-brand hover:text-brand transition-colors text-sm cursor-pointer"
      >
        <svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M10 13a5 5 0 0 0 7.5.5l3-3a5 5 0 0 0-7-7l-1.7 1.7"/>
          <path d="M14 11a5 5 0 0 0-7.5-.5l-3 3a5 5 0 0 0 7 7l1.7-1.7"/>
        </svg>
        {copied ? '¡Enlace copiado!' : 'Copiar enlace'}
      </button>
    </div>
  );
}
