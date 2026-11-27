interface EyebrowProps {
  children: React.ReactNode;
  onDark?: boolean;
  className?: string;
}

export default function Eyebrow({ children, onDark, className = "" }: EyebrowProps) {
  return (
    <p
      className={[
        "text-[11px] font-bold tracking-[0.18em] uppercase mb-4",
        onDark ? "text-gold" : "text-teal",
        className,
      ].join(" ")}
    >
      {children}
    </p>
  );
}
