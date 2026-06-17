import type { ReactNode } from "react";

type EyebrowProps = {
  children: ReactNode;
  className?: string;
  semibold?: boolean;
};

/** Uppercase gold label — site eyebrow typography (0.75rem, wide tracking). */
export function Eyebrow({ children, className = "", semibold = false }: EyebrowProps) {
  return (
    <span
      className={`text-eyebrow uppercase tracking-eyebrow text-gold ${
        semibold ? "font-semibold" : "font-medium"
      } ${className}`}
    >
      {children}
    </span>
  );
}

/** Frosted pill with eyebrow label (hero badges, page headers). */
export function EyebrowBadge({ children, className = "" }: { children: ReactNode; className?: string }) {
  return (
    <span className={`glass inline-flex rounded-full px-4 py-1.5 ${className}`}>
      <Eyebrow>{children}</Eyebrow>
    </span>
  );
}
