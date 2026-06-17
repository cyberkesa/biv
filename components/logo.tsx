import Link from "next/link";
import { LogoMark } from "@/components/logo-mark";
import { DESIGN_TOKENS } from "@/lib/design-tokens";

type LogoProps = {
  className?: string;
  markSize?: number;
  showText?: boolean;
  /** Hide wordmark below this breakpoint when showText is true. */
  textFrom?: "sm" | "lg" | "xl";
  href?: string;
  onClick?: () => void;
};

export function Logo({
  className = "",
  markSize = DESIGN_TOKENS.logoSizeLg,
  showText = true,
  textFrom = "sm",
  href = "/",
  onClick,
}: LogoProps) {
  const textVisibility =
    showText
      ? textFrom === "sm"
        ? "hidden sm:inline"
        : textFrom === "lg"
          ? "hidden lg:inline"
          : "hidden xl:inline"
      : "";
  const content = (
    <>
      <span className="relative shrink-0">
        <span
          aria-hidden="true"
          className="absolute inset-0 scale-150 rounded-full bg-gold/20 blur-xl"
        />
        <LogoMark size={markSize} className="relative drop-shadow-gold-mark" />
      </span>
      {showText ? (
        <span
          className={`font-heading text-xl font-extrabold tracking-tight text-foreground ${textVisibility}`}
        >
          БИВ<span className="text-liquid-gold">РЁСТ</span>
        </span>
      ) : null}
    </>
  );

  const classes = `group inline-flex items-center gap-2.5 ${className}`;

  if (href) {
    return (
      <Link
        href={href}
        onClick={onClick}
        aria-label="Биврёст — на главную страницу"
        className={classes}
      >
        {content}
      </Link>
    );
  }

  return <span className={classes}>{content}</span>;
}
