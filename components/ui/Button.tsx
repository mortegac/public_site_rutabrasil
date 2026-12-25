import Link from "@/components/ui/LocaleLink";

type Variant = "primary" | "outline" | "ghost";

interface ButtonProps {
  href?: string;
  variant?: Variant;
  children: React.ReactNode;
  className?: string;
  onClick?: () => void;
  external?: boolean;
}

export const buttonStyles: Record<Variant, string> = {
  primary:
    "inline-flex items-center gap-2 bg-gold text-brand border-0 rounded-full px-7 py-[14px] font-bold transition-opacity hover:opacity-90 active:scale-95",
  outline:
    "inline-flex items-center gap-2 border border-current rounded-full px-7 py-[13px] font-bold bg-transparent transition-colors hover:bg-white/10 active:scale-95",
  ghost:
    "inline-flex items-center gap-2 font-bold underline-offset-4 hover:underline transition-colors",
};

export default function Button({
  href,
  variant = "primary",
  children,
  className = "",
  external,
}: ButtonProps) {
  const cls = `${buttonStyles[variant]} ${className}`;

  if (href) {
    return (
      <Link
        href={href}
        className={cls}
        {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      >
        {children}
      </Link>
    );
  }

  return <button className={cls}>{children}</button>;
}
