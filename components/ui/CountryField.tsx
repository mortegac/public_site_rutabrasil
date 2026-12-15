"use client";

import { useEffect, useRef, useState } from "react";
import CountryList from "@/components/ui/CountryList";
import { countryEmoji, countryName } from "@/lib/countries";

// Campo "País" con el mismo selector del header. `value` es el código ISO ("" = sin elegir).
export default function CountryField({ id, name, value, invalid, describedBy, onChange }: {
  id: string; name: string; value: string; invalid?: boolean; describedBy?: string; onChange: (iso: string) => void;
}) {
  const [open, setOpen] = useState(false);
  const box = useRef<HTMLDivElement>(null);
  const trigger = useRef<HTMLButtonElement>(null);
  const closeAndFocus = () => { setOpen(false); trigger.current?.focus(); };

  useEffect(() => {
    if (!open) return;
    const close = (e: MouseEvent) => !box.current?.contains(e.target as Node) && setOpen(false);
    const esc = (e: KeyboardEvent) => e.key === "Escape" && closeAndFocus();
    document.addEventListener("mousedown", close);
    document.addEventListener("keydown", esc);
    return () => { document.removeEventListener("mousedown", close); document.removeEventListener("keydown", esc); };
  }, [open]);

  return (
    <div ref={box} className="relative">
      <button
        type="button"
        ref={trigger}
        id={id}
        name={name}
        aria-haspopup="dialog"
        aria-expanded={open}
        aria-invalid={invalid ? true : undefined}
        aria-describedby={describedBy}
        onClick={() => setOpen((o) => !o)}
        className={`flex w-full cursor-pointer items-center gap-2 rounded-lg border bg-white px-3 py-2.5 text-left text-[15px] ${invalid ? "border-red-700" : "border-[#8a9c91]"}`}
      >
        {value ? <><span>{countryEmoji(value)}</span><span>{countryName(value, "es")}</span></> : <span className="text-muted">Elige tu país</span>}
        <span aria-hidden="true" className="ml-auto text-muted">▾</span>
      </button>
      {open && (
        <div role="dialog" aria-label="País" className="absolute left-0 top-[calc(100%+8px)] z-30 w-[300px] max-w-[85vw] rounded-[28px] bg-[#fffdf8] p-5 shadow-[0_18px_50px_#032b2838]">
          <p className="mb-2 font-bold text-ink">País</p>
          <CountryList country={value} onSelect={(c) => { onChange(c); closeAndFocus(); }} />
        </div>
      )}
    </div>
  );
}
