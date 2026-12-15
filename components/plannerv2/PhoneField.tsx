import Script from "next/script";
import { useState } from "react";
import { PHONE_COUNTRIES, PHONE_SCRIPT, flagOf, formatPhone } from "@/lib/plannerv2/phone";
import { ErrorText } from "./ui";

export default function PhoneField({ dial, phone, error, label = "Número de teléfono / WhatsApp", onChange }: {
  dial: string; phone: string; error?: string; label?: string; onChange: (patch: { dial?: string; phone?: string }) => void;
}) {
  // Re-renderiza cuando carga la librería para aplicar el formato.
  const [, setReady] = useState(false);
  const shown = formatPhone(dial, phone);
  return (
    <div className="mb-4">
      <Script src={PHONE_SCRIPT} onReady={() => setReady(true)} />
      <label htmlFor="phone" className="mb-1 block font-bold text-ink">{label}</label>
      <div className={`flex min-h-11 items-center gap-1 rounded-lg border bg-white px-2 focus-within:outline-3 focus-within:outline-teal ${error ? "border-red-700" : "border-brand/30"}`}>
        <select aria-label="País del teléfono" value={dial} onChange={(e) => onChange({ dial: e.target.value })} className="min-h-11 max-w-[118px] cursor-pointer bg-transparent">
          {PHONE_COUNTRIES.map(([iso, name, code]) => (
            <option key={iso} value={code} aria-label={`${name} ${code}`}>{flagOf(iso)} {code}</option>
          ))}
        </select>
        <input
          id="phone"
          name="telefono"
          type="tel"
          autoComplete="tel-national"
          inputMode="tel"
          placeholder="(21) 99939-8171"
          value={shown}
          aria-invalid={!!error}
          aria-describedby={error ? "phone-error" : undefined}
          onChange={(e) => {
            const digits = e.target.value.replace(/\D/g, "");
            // Si solo se borró un símbolo del formato, borra también el último dígito.
            const onlySymbol = digits === phone && e.target.value.length < shown.length;
            onChange({ phone: onlySymbol ? digits.slice(0, -1) : digits });
          }}
          className="min-h-11 w-full min-w-0 flex-1 scroll-mb-32 bg-transparent px-1 outline-none!"
        />
      </div>
      <ErrorText id="phone-error">{error}</ErrorText>
    </div>
  );
}
