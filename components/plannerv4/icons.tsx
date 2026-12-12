// Iconos de contorno (estilo SVG Repo): trazo 2px, extremos redondeados, sin relleno.
const icon = (d: string) =>
  function Icon() {
    return (
      <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2"
        strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false">
        <path d={d} />
      </svg>
    );
  };

export const UpIcon = icon("M12 19V5M5 12l7-7 7 7");
export const DownIcon = icon("M12 5v14M19 12l-7 7-7-7");
export const SwapIcon = icon("M4 7h14l-3-3M20 17H6l3 3");
export const TrashIcon = icon("M4 7h16M10 11v6M14 11v6M6 7l1 13h10l1-13M9 7V4h6v3");
export const LockIcon = icon("M6 11h12v10H6zM8 11V7a4 4 0 0 1 8 0v4");
export const UnlockIcon = icon("M6 11h12v10H6zM8 11V7a4 4 0 0 1 7.5-2");
export const PinIcon = icon("M12 21s-7-6.2-7-11a7 7 0 0 1 14 0c0 4.800-7 11-7 11zM12 12.500a2.500 2.500 0 1 0 0-5 2.500 2.500 0 0 0 0 5z");
export const UndoIcon = icon("M9 14 4 9l5-5M4 9h10a6 6 0 0 1 0 12h-3");
export const CheckIcon = icon("M5 12l5 5 9-11");
