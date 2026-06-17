import Link from "next/link";
import { Logo } from "@/components/logo";
import {
  PHONE_DISPLAY,
  PHONE_HREF,
  TELEGRAM_HREF,
  WHATSAPP_HREF,
  EMAIL,
  EMAIL_HREF,
  ADDRESS_SHORT,
} from "@/lib/contacts";
import { WorkHoursStatus } from "@/components/work-hours-status";
import { DESIGN_TOKENS } from "@/lib/design-tokens";

const SERVICE_LINKS = [
  { label: "Прайс-лист услуг", href: "/services" },
  { label: "Фулфилмент для\u00A0WB", href: "/services/fulfillment-wb" },
  { label: "Фулфилмент для\u00A0Ozon", href: "/services/fulfillment-ozon" },
  { label: "Закупки в\u00A0Китае", href: "/services/china-sourcing" },
  { label: "Рассчитать стоимость", href: "/#calc" },
  { label: "Частые вопросы", href: "/#faq" },
];

const linkClass =
  "text-sm text-muted transition-colors hover:text-gold";

export function Footer() {
  return (
    <footer className="mt-auto border-t border-gold/10 bg-gold-muted/25 dark:border-muted/10 dark:bg-muted/3">
      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 sm:py-12 lg:px-8 lg:py-14">
        <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-4">
          {/* О компании */}
          <div className="flex flex-col gap-4">
            <Logo href="/" markSize={DESIGN_TOKENS.logoSizeSm} className="self-start" />
            <p className="text-sm leading-relaxed text-muted">
              Фулфилмент под&nbsp;ключ — от&nbsp;закупки в&nbsp;Китае
              до&nbsp;полки маркетплейса.
            </p>
            <div className="mt-1 flex items-center gap-3">
              <a
                href={TELEGRAM_HREF}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Telegram"
                className="inline-flex h-10 w-10 items-center justify-center rounded-2xl border border-muted/20 text-muted transition-colors hover:border-gold hover:text-gold"
              >
                <TelegramIcon />
              </a>
              <a
                href={WHATSAPP_HREF}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="WhatsApp"
                className="inline-flex h-10 w-10 items-center justify-center rounded-2xl border border-muted/20 text-muted transition-colors hover:border-gold hover:text-gold"
              >
                <WhatsAppIcon />
              </a>
            </div>
          </div>

          {/* Услуги */}
          <div className="flex flex-col gap-4">
            <h3 className="font-heading text-sm font-semibold uppercase tracking-wider text-foreground">
              Услуги
            </h3>
            <ul className="flex flex-col gap-3">
              {SERVICE_LINKS.map((link) => (
                <li key={link.label}>
                  <Link href={link.href} className={linkClass}>
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Контакты */}
          <div className="flex flex-col gap-4">
            <h3 className="font-heading text-sm font-semibold uppercase tracking-wider text-foreground">
              Контакты
            </h3>
            <ul className="flex flex-col gap-3 text-sm text-muted">
              <li>
                <Link href="/contacts" className={linkClass}>
                  {ADDRESS_SHORT}
                </Link>
              </li>
              <li>
                <a href={EMAIL_HREF} className={linkClass}>
                  {EMAIL}
                </a>
              </li>
              <li>
                <a
                  href={PHONE_HREF}
                  className="font-semibold text-foreground transition-colors hover:text-gold"
                >
                  {PHONE_DISPLAY}
                </a>
              </li>
              <li>
                <WorkHoursStatus variant="inline" />
              </li>
            </ul>
            <p className="mt-1 text-sm leading-relaxed text-muted">
              Бесплатная консультация — напишите или&nbsp;позвоните.
            </p>
          </div>

          {/* Доверие */}
          <div className="flex flex-col gap-4">
            <h3 className="font-heading text-sm font-semibold uppercase tracking-wider text-foreground">
              Доверие
            </h3>
            <p className="text-sm leading-relaxed text-muted">
              Полная материальная ответственность: страховка
              и&nbsp;видеонаблюдение на&nbsp;складе.
            </p>
            <p className="text-sm text-muted/70">
              Работаем по&nbsp;договору. Реквизиты — ниже.
            </p>
          </div>
        </div>
      </div>

      {/* Legal requisites (важно для модерации в Яндекс Директе) */}
      <div className="border-t border-muted/10">
        <div className="mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-x-8 gap-y-1 text-xs leading-relaxed text-muted/70 sm:flex-row sm:flex-wrap">
            <span>ООО «Биврёст»</span>
            <span>ОГРН 000000000000</span>
            <span>ИНН 000000000000</span>
            <span>
              Адрес склада: {ADDRESS_SHORT.replace(/\u00A0/g, " ")}
            </span>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-muted/10">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-3 px-4 py-6 text-sm text-muted sm:flex-row sm:px-6 lg:px-8">
          <p>© {new Date().getFullYear()} БИВРЁСТ. Все права защищены.</p>
          <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
            <Link href="/privacy-policy" className={linkClass}>
              Политика конфиденциальности
            </Link>
            <Link href="/terms" className={linkClass}>
              Пользовательское соглашение
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}

function TelegramIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M21.94 4.5 18.6 20.2c-.25 1.1-.91 1.37-1.84.85l-5.1-3.76-2.46 2.37c-.27.27-.5.5-1.02.5l.36-5.18 9.42-8.51c.41-.36-.09-.56-.63-.2L5.66 13.1l-5-1.57c-1.09-.34-1.11-1.09.23-1.61l19.55-7.54c.9-.34 1.7.2 1.5 1.62z" />
    </svg>
  );
}

function WhatsAppIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M12.04 2c-5.5 0-9.99 4.49-9.99 9.99 0 1.76.46 3.45 1.32 4.95L2 22l5.2-1.36c1.45.79 3.08 1.21 4.84 1.21 5.5 0 9.99-4.49 9.99-9.99S17.54 2 12.04 2zm0 18.13c-1.55 0-3.07-.42-4.39-1.2l-.31-.19-3.09.81.82-3.01-.2-.31a8.13 8.13 0 0 1-1.25-4.35c0-4.54 3.7-8.23 8.24-8.23 2.2 0 4.27.86 5.82 2.42a8.18 8.18 0 0 1 2.41 5.82c0 4.54-3.69 8.23-8.05 8.23zm4.52-6.16c-.25-.12-1.47-.72-1.69-.81-.23-.08-.39-.12-.56.12-.16.25-.64.81-.79.97-.14.17-.29.19-.54.06-.25-.12-1.05-.39-1.99-1.23-.74-.66-1.23-1.47-1.38-1.72-.14-.25-.01-.38.11-.5.11-.11.25-.29.37-.43.13-.14.17-.25.25-.41.08-.17.04-.31-.02-.43-.06-.12-.56-1.34-.76-1.84-.2-.48-.41-.42-.56-.42-.14 0-.31-.02-.47-.02s-.43.06-.66.31c-.22.25-.86.85-.86 2.07s.89 2.4 1.01 2.56c.12.17 1.75 2.67 4.23 3.74.59.26 1.05.41 1.41.52.59.19 1.13.16 1.56.1.48-.07 1.47-.6 1.68-1.18.21-.58.21-1.07.14-1.18-.06-.11-.22-.17-.47-.29z" />
    </svg>
  );
}
