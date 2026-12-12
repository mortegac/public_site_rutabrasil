import Script from "next/script";
import { useCallback, useEffect, useRef } from "react";

// Igual que public/planner.html: misma site key y render explícito en español.
const SITEKEY = "0x4AAAAAAGrAY-lHl3QqcrdA";
const SRC = "https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit";

interface TurnstileApi {
  render(el: HTMLElement, options: Record<string, unknown>): string;
  remove(id: string): void;
}
const api = () => (window as Window & { turnstile?: TurnstileApi }).turnstile;

/** El token es de un solo uso: el widget se desmonta al enviar y se crea de nuevo si falla. */
export default function Turnstile({ onToken }: { onToken: (token: string) => void }) {
  const box = useRef<HTMLDivElement>(null);
  const widget = useRef<string | null>(null);

  const mount = useCallback(() => {
    const t = api();
    if (!t || !box.current || widget.current !== null) return;
    widget.current = t.render(box.current, {
      sitekey: SITEKEY,
      language: "es",
      callback: onToken,
      "expired-callback": () => onToken(""),
      "error-callback": () => onToken(""),
    });
  }, [onToken]);

  useEffect(() => {
    mount();
    return () => {
      if (widget.current !== null) api()?.remove(widget.current);
      widget.current = null;
      onToken("");
    };
  }, [mount, onToken]);

  return (
    <>
      <Script src={SRC} onReady={mount} />
      <div ref={box} className="min-h-[65px]" />
    </>
  );
}
