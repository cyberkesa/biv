"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

const STORAGE_KEY = "bivrest-cookie-consent";

export function CookieBanner() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (typeof window === "undefined") return;
    if (localStorage.getItem(STORAGE_KEY) === "accepted") return;

    const timer = setTimeout(() => setVisible(true), 2000);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    if (!visible) {
      document.body.removeAttribute("data-cookie-banner");
      return;
    }

    document.body.setAttribute("data-cookie-banner", "");
    return () => {
      document.body.removeAttribute("data-cookie-banner");
    };
  }, [visible]);

  const accept = () => {
    try {
      localStorage.setItem(STORAGE_KEY, "accepted");
    } catch {
      // localStorage may be unavailable (private mode) — fail silently.
    }
    setVisible(false);
  };

  if (!visible) return null;

  return (
    <div
      role="region"
      aria-label="Уведомление об использовании cookie"
      className="fixed inset-x-0 bottom-0 z-overlay px-4 pb-4"
    >
      <div className="glass mx-auto flex max-w-7xl flex-col gap-4 rounded-4xl p-5 shadow-lg sm:flex-row sm:items-center sm:justify-between">
        <p className="text-sm leading-relaxed text-muted">
          Мы&nbsp;используем cookie для&nbsp;удобства работы с&nbsp;сайтом.
          Продолжая, вы&nbsp;соглашаетесь с&nbsp;
          <Link
            href="/privacy-policy"
            className="text-gold underline-offset-4 hover:underline"
          >
            политикой конфиденциальности
          </Link>
          .
        </p>

        <div className="flex shrink-0 items-center gap-4">
          <Link
            href="/privacy-policy"
            className="text-sm font-medium text-muted transition-colors hover:text-gold"
          >
            Подробнее
          </Link>
          <button
            type="button"
            onClick={accept}
            className="btn-gold rounded-full px-6 py-2.5 text-sm"
          >
            Принять
          </button>
        </div>
      </div>
    </div>
  );
}
