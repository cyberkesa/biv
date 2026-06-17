"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Logo } from "@/components/logo";
import { Phone } from "lucide-react";
import { ThemeToggle } from "@/components/theme-toggle";
import { PHONE_DISPLAY, PHONE_HREF } from "@/lib/contacts";
import { DESIGN_TOKENS } from "@/lib/design-tokens";

const NAV_LINKS = [
  { label: "Услуги", href: "/services" },
  { label: "Тарифы", href: "/#calc" },
  { label: "Китай", href: "/services/china-sourcing" },
  { label: "Блог", href: "/blog" },
  { label: "Контакты", href: "/contacts" },
];

export function Header() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <>
      <header className="sticky top-4 z-header px-4 sm:px-6 lg:px-8">
        <div
          className="glass mx-auto flex h-16 w-full max-w-lg items-center justify-between gap-3 rounded-full border-gold/25 px-4 backdrop-blur-2xl sm:max-w-2xl lg:max-w-7xl lg:px-6"
        >
          <Logo
            href="/"
            onClick={() => setOpen(false)}
            markSize={DESIGN_TOKENS.logoSizeMd}
            textFrom="sm"
            className="min-w-0 shrink-0"
          />

          <nav
            className="hidden min-w-0 flex-1 items-center justify-center gap-5 px-2 lg:flex xl:gap-8"
            aria-label="Основная навигация"
          >
            {NAV_LINKS.map((link) => (
              <Link
                key={link.label}
                href={link.href}
                className="shrink-0 whitespace-nowrap text-sm font-medium text-muted transition-colors hover:text-gold"
              >
                {link.label}
              </Link>
            ))}
          </nav>

          <div className="hidden shrink-0 items-center gap-3 lg:flex">
            <ThemeToggle />
            <a
              href={PHONE_HREF}
              className="whitespace-nowrap text-sm font-semibold tabular-nums text-foreground transition-colors hover:text-gold"
            >
              {PHONE_DISPLAY}
            </a>
            <Link
              href="/#calc"
              className="btn-gold whitespace-nowrap rounded-full px-5 py-2.5 text-sm"
            >
              Рассчитать стоимость
            </Link>
          </div>

          <div className="relative z-[65] flex shrink-0 items-center gap-2 lg:hidden">
            <a
              href={PHONE_HREF}
              aria-label={`Позвонить ${PHONE_DISPLAY}`}
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-gold/40 text-gold-via transition-colors hover:border-gold"
            >
              <Phone size={18} strokeWidth={2} className="gold-glow" />
            </a>
            <ThemeToggle />
            <button
              type="button"
              aria-label={open ? "Закрыть меню" : "Открыть меню"}
              aria-expanded={open}
              onClick={() => setOpen((v) => !v)}
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-muted/20 text-foreground transition-colors hover:border-gold hover:text-gold"
            >
              <BurgerIcon open={open} />
            </button>
          </div>
        </div>
      </header>

      {/* Mobile menu — rendered outside header to avoid stacking context issues */}
      <div
        className={`fixed inset-0 z-mobile-menu bg-background/80 backdrop-blur-2xl transition-opacity duration-300 ease-in-out lg:hidden ${
          open ? "visible pointer-events-auto opacity-100" : "invisible pointer-events-none opacity-0"
        }`}
      >
        <nav className="flex h-full flex-col items-center justify-center gap-2 px-6 pb-10 pt-[var(--header-offset)]">
          {NAV_LINKS.map((link) => (
            <Link
              key={link.label}
              href={link.href}
              onClick={() => setOpen(false)}
              className="font-heading text-3xl font-bold tracking-tight text-foreground transition-colors hover:text-gold"
            >
              {link.label}
            </Link>
          ))}

          <a
            href={PHONE_HREF}
            className="mt-6 inline-flex items-center gap-3 text-xl font-semibold text-foreground transition-colors hover:text-gold"
          >
            <span className="glass inline-flex h-11 w-11 items-center justify-center rounded-full text-gold-via">
              <Phone size={20} strokeWidth={2} className="gold-glow" />
            </span>
            {PHONE_DISPLAY}
          </a>

          <Link
            href="/#calc"
            onClick={() => setOpen(false)}
            className="btn-gold mt-4 w-full max-w-xs rounded-full px-6 py-4 text-center text-base"
          >
            Рассчитать стоимость
          </Link>
        </nav>
      </div>
    </>
  );
}

function BurgerIcon({ open }: { open: boolean }) {
  return (
    <span className="relative block h-4 w-5">
      <span
        className={`absolute left-0 block h-0.5 w-5 bg-foreground transition-all duration-300 ${
          open ? "top-1/2 -translate-y-1/2 rotate-45" : "top-0"
        }`}
      />
      <span
        className={`absolute left-0 top-1/2 block h-0.5 w-5 -translate-y-1/2 bg-foreground transition-opacity duration-300 ${
          open ? "opacity-0" : "opacity-100"
        }`}
      />
      <span
        className={`absolute left-0 block h-0.5 w-5 bg-foreground transition-all duration-300 ${
          open ? "top-1/2 -translate-y-1/2 -rotate-45" : "bottom-0"
        }`}
      />
    </span>
  );
}
