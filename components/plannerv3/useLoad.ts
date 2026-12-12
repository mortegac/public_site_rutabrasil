"use client";

import { useCallback, useEffect, useRef, useState } from "react";

export interface Loaded<T> {
  data: T | undefined;
  error: boolean;
  loading: boolean;
  retry: () => void;
}

/** Carga por clave (null = nada que cargar), con caché de aciertos y reintento. */
export function useLoad<T>(key: string | null, load: (key: string) => Promise<T>): Loaded<T> {
  const [results, setResults] = useState<Record<string, { data?: T; error?: boolean }>>({});
  const cached = useRef(new Set<string>());

  useEffect(() => {
    if (key === null || cached.current.has(key)) return;
    cached.current.add(key);
    load(key).then(
      (data) => setResults((r) => ({ ...r, [key]: { data } })),
      (error) => {
        // La clave queda marcada: solo retry() vuelve a consultar (sin bucle de reintentos).
        console.warn("plannerv3: consulta fallida", error);
        setResults((r) => ({ ...r, [key]: { error: true } }));
      },
    );
  }, [key, load, results]);

  const retry = useCallback(() => {
    if (key === null) return;
    // Quitar el resultado vuelve a disparar el efecto.
    cached.current.delete(key);
    setResults((r) => Object.fromEntries(Object.entries(r).filter(([k]) => k !== key)));
  }, [key]);

  const current = key === null ? undefined : results[key];
  return { data: current?.data, error: !!current?.error, loading: key !== null && !current, retry };
}
