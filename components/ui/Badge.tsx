interface BadgeProps {
  children: React.ReactNode;
  variant?: "price" | "days" | "tag" | "accent";
  className?: string;
}

const variantStyles = {
  price: "bg-gold/20 text-gold border border-gold/40 font-bold",
  days:  "bg-brand/10 text-brand border border-brand/20",
  tag:   "bg-sand text-ink border border-sand-dark",
  accent:"bg-teal text-white border-0",
};

export default function Badge({ children, variant = "tag", className = "" }: BadgeProps) {
  return (
    <span
      className={`inline-block text-[11px] px-[10px] py-[3px] rounded-full ${variantStyles[variant]} ${className}`}
    >
      {children}
    </span>
  );
}
