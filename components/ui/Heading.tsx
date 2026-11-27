import { createElement } from "react";

type Level = "h1" | "h2" | "h3" | "h4";

interface HeadingProps {
  as?: Level;
  children: React.ReactNode;
  className?: string;
  onDark?: boolean;
  id?: string;
}

const sizeMap: Record<Level, string> = {
  h1: "font-heading font-extrabold leading-[1.1] tracking-[-0.055em] text-[clamp(44px,6vw,88px)]",
  h2: "font-heading font-extrabold leading-[1.13] tracking-[-0.04em] text-[clamp(30px,4vw,48px)]",
  h3: "font-heading font-bold leading-[1.2] text-[21px]",
  h4: "font-heading font-bold leading-[1.3] text-[17px]",
};

export default function Heading({ as = "h2", children, className = "", onDark, id }: HeadingProps) {
  return createElement(
    as,
    {
      id,
      className: [
        sizeMap[as],
        onDark ? "text-white" : "text-ink",
        className,
      ].filter(Boolean).join(" "),
    },
    children,
  );
}
