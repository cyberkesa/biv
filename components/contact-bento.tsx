import type { ReactNode } from "react";
import Image from "next/image";
import Link from "next/link";
import { Mail, MapPin, Phone, Warehouse } from "lucide-react";
import { WorkHoursStatus } from "@/components/work-hours-status";
import {
  ADDRESS_REGION,
  ADDRESS_STREET,
  EMAIL,
  EMAIL_HREF,
  PHONE_DISPLAY,
  PHONE_HREF,
  TELEGRAM_HREF,
  WAREHOUSE_AREA,
  WHATSAPP_HREF,
  YANDEX_MAPS_ROUTE,
} from "@/lib/contacts";

function TileLabel({ children }: { children: ReactNode }) {
  return (
    <p className="text-label font-medium uppercase tracking-label text-gold">
      {children}
    </p>
  );
}

function AddressTile() {
  return (
    <article className="glass-card group relative col-span-1 min-h-bento-md overflow-hidden rounded-3xl sm:col-span-2 lg:col-span-2 lg:col-start-1 lg:row-span-2 lg:row-start-1 lg:min-h-bento-lg">
      <Image
        src="/bento/bento-warehouse.png"
        alt=""
        fill
        sizes="(max-width: 768px) 100vw, (max-width: 1280px) 66vw, 50vw"
        className="object-cover transition-transform duration-700 group-hover:scale-[1.04]"
        aria-hidden
      />
      <div className="absolute inset-0 bg-linear-to-t from-background/95 via-background/72 to-background/20 dark:from-background/98 dark:via-background/78 dark:to-background/25" />
      <div className="absolute inset-x-0 bottom-0 h-2/3 bg-linear-to-t from-background/95 to-transparent dark:from-background/92" />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-linear-to-br from-gold/15 via-transparent to-transparent opacity-80"
      />

      <div className="relative flex h-full min-h-[inherit] flex-col justify-between p-5 sm:p-6 lg:p-8">
        <span className="inline-flex h-12 w-12 items-center justify-center rounded-2xl border border-gold/35 bg-background/40 text-gold backdrop-blur-sm">
          <MapPin size={22} strokeWidth={1.75} className="gold-glow" />
        </span>

        <div>
          <TileLabel>Адрес склада</TileLabel>
          <p className="mt-3 font-heading text-lg font-semibold leading-snug text-foreground sm:text-xl">
            {ADDRESS_REGION}
          </p>
          <p className="mt-1.5 max-w-md text-base leading-relaxed text-muted sm:text-lg">
            {ADDRESS_STREET}
          </p>
          <Link
            href={YANDEX_MAPS_ROUTE}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-gold transition-colors hover:text-foreground"
          >
            Построить маршрут
            <span aria-hidden="true">→</span>
          </Link>
        </div>
      </div>
    </article>
  );
}

function PhoneTile() {
  return (
    <article className="glass-card relative col-span-1 flex min-h-bento-md-sm flex-col overflow-hidden rounded-3xl lg:col-start-3 lg:row-span-2 lg:row-start-1 lg:min-h-bento-lg">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-linear-to-br from-gold/30 via-gold-muted/50 to-transparent"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-6 -top-8 h-32 w-32 rounded-full bg-gold/25 blur-3xl sm:-right-10 sm:-top-10 sm:h-40 sm:w-40"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-6 -left-6 h-28 w-28 rounded-full bg-gold-via/20 blur-2xl"
      />

      <div className="relative flex h-full flex-col justify-between p-5 sm:p-6 lg:p-7">
        <span className="inline-flex h-12 w-12 items-center justify-center rounded-2xl border border-gold/40 bg-background/35 text-gold backdrop-blur-sm">
          <Phone size={22} strokeWidth={1.75} className="gold-glow" />
        </span>

        <div>
          <TileLabel>Телефон</TileLabel>
          <a
            href={PHONE_HREF}
            className="mt-3 block font-heading text-bento-value-md font-extrabold tracking-tight text-foreground transition-colors hover:text-gold"
          >
            {PHONE_DISPLAY}
          </a>
          <p className="mt-2 text-sm leading-relaxed text-muted">
            Ответим в&nbsp;рабочее время — без&nbsp;ожидания на&nbsp;линии.
          </p>
          <a
            href={PHONE_HREF}
            className="btn-gold mt-5 inline-flex w-full items-center justify-center rounded-full px-5 py-3 text-sm font-bold sm:w-auto"
          >
            Позвонить сейчас
          </a>
        </div>
      </div>
    </article>
  );
}

function EmailTile() {
  return (
    <article className="glass-card flex min-h-bento-sm flex-col justify-between rounded-3xl p-5 sm:p-6 lg:col-start-4 lg:row-start-1">
      <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-gold/25 bg-gold-muted/60 text-gold">
        <Mail size={18} strokeWidth={2} />
      </span>
      <div>
        <TileLabel>Email</TileLabel>
        <a
          href={EMAIL_HREF}
          className="mt-2 block text-base font-semibold text-foreground transition-colors hover:text-gold sm:text-lg"
        >
          {EMAIL}
        </a>
      </div>
    </article>
  );
}

function HoursTile() {
  return (
    <article className="glass-card flex min-h-bento-sm flex-col rounded-3xl p-5 sm:p-6 lg:col-start-4 lg:row-start-2">
      <WorkHoursStatus variant="tile" className="h-full" />
    </article>
  );
}

function WarehouseTile() {
  return (
    <article className="glass-card relative flex min-h-bento-sm flex-col justify-between overflow-hidden rounded-3xl p-5 sm:p-6 lg:col-start-1 lg:row-start-3">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-4 top-0 h-24 w-24 rounded-full bg-gold/10 blur-2xl"
      />
      <span className="relative inline-flex h-10 w-10 items-center justify-center rounded-xl border border-gold/25 bg-gold-muted/60 text-gold">
        <Warehouse size={18} strokeWidth={2} />
      </span>
      <div className="relative">
        <TileLabel>Склад</TileLabel>
        <p className="mt-2 font-heading text-bento-value-md font-extrabold leading-none tracking-tight text-liquid-gold">
          {WAREHOUSE_AREA}
        </p>
        <p className="mt-2 text-sm leading-snug text-muted">
          Собственная площадь под&nbsp;хранение и&nbsp;обработку
        </p>
      </div>
    </article>
  );
}

function TelegramIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M21.94 4.5 18.6 20.2c-.25 1.1-.91 1.37-1.84.85l-5.1-3.76-2.46 2.37c-.27.27-.5.5-1.02.5l.36-5.18 9.42-8.51c.41-.36-.09-.56-.63-.2L5.66 13.1l-5-1.57c-1.09-.34-1.11-1.09.23-1.61l19.55-7.54c.9-.34 1.7.2 1.5 1.62z" />
    </svg>
  );
}

function WhatsAppIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M12.04 2c-5.5 0-9.99 4.49-9.99 9.99 0 1.76.46 3.45 1.32 4.95L2 22l5.2-1.36c1.45.79 3.08 1.21 4.84 1.21 5.5 0 9.99-4.49 9.99-9.99S17.54 2 12.04 2zm0 18.13c-1.55 0-3.07-.42-4.39-1.2l-.31-.19-3.09.81.82-3.01-.2-.31a8.13 8.13 0 0 1-1.25-4.35c0-4.54 3.7-8.23 8.24-8.23 2.2 0 4.27.86 5.82 2.42a8.18 8.18 0 0 1 2.41 5.82c0 4.54-3.69 8.23-8.05 8.23zm4.52-6.16c-.25-.12-1.47-.72-1.69-.81-.23-.08-.39-.12-.56.12-.16.25-.64.81-.79.97-.14.17-.29.19-.54.06-.25-.12-1.05-.39-1.99-1.23-.74-.66-1.23-1.47-1.38-1.72-.14-.25-.01-.38.11-.5.11-.11.25-.29.37-.43.13-.14.17-.25.25-.41.08-.17.04-.31-.02-.43-.06-.12-.56-1.34-.76-1.84-.2-.48-.41-.42-.56-.42-.14 0-.31-.02-.47-.02s-.43.06-.66.31c-.22.25-.86.85-.86 2.07s.89 2.4 1.01 2.56c.12.17 1.75 2.67 4.23 3.74.59.26 1.05.41 1.41.52.59.19 1.13.16 1.56.1.48-.07 1.47-.6 1.68-1.18.21-.58.21-1.07.14-1.18-.06-.11-.22-.17-.47-.29z" />
    </svg>
  );
}

function MessengerLink({
  href,
  label,
  hint,
  icon,
}: {
  href: string;
  label: string;
  hint: string;
  icon: ReactNode;
}) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="group flex w-full items-center gap-3 rounded-2xl border border-gold/20 bg-background/35 px-3.5 py-3 transition-all duration-300 hover:border-gold/45 hover:bg-gold-muted/50"
    >
      <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-liquid-gold text-on-gold shadow-gold-icon">
        {icon}
      </span>
      <span className="min-w-0 flex-1">
        <span className="block text-sm font-semibold text-foreground">{label}</span>
        <span className="block truncate text-xs text-muted">{hint}</span>
      </span>
      <span
        aria-hidden="true"
        className="shrink-0 text-gold opacity-40 transition-all group-hover:translate-x-0.5 group-hover:opacity-100"
      >
        →
      </span>
    </a>
  );
}

function MessengersTile() {
  return (
    <article className="glass-card flex min-h-bento-sm flex-col justify-between gap-4 rounded-3xl p-5 sm:col-span-2 sm:p-6 lg:col-span-1 lg:col-start-2 lg:row-start-3">
      <TileLabel>Мессенджеры</TileLabel>
      <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2 lg:grid-cols-1">
        <MessengerLink
          href={TELEGRAM_HREF}
          label="Telegram"
          hint="Быстрый ответ"
          icon={<TelegramIcon />}
        />
        <MessengerLink
          href={WHATSAPP_HREF}
          label="WhatsApp"
          hint="Голосовые и файлы"
          icon={<WhatsAppIcon />}
        />
      </div>
    </article>
  );
}

function AccentStrip() {
  return (
    <article className="glass-card relative col-span-1 flex min-h-bento-sm flex-col justify-center overflow-hidden rounded-3xl p-5 sm:col-span-2 sm:p-6 lg:col-span-2 lg:col-start-3 lg:row-start-3">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-linear-to-r from-transparent via-gold/12 to-gold/22"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-6 bottom-0 h-20 w-20 rounded-full bg-gold-via/15 blur-2xl"
      />
      <p className="relative font-heading text-lg font-bold leading-snug text-foreground sm:text-xl">
        Склад на&nbsp;Варшавском шоссе —{" "}
        <span className="text-liquid-gold">приезжайте без&nbsp;записи</span>
      </p>
      <p className="relative mt-2 text-sm text-muted">
        Выгрузка, осмотр и&nbsp;консультация на&nbsp;месте
      </p>
    </article>
  );
}

export function ContactBento() {
  return (
    <div
      className="grid grid-cols-1 gap-bento-gap sm:grid-cols-2 sm:gap-bento-gap-sm lg:grid-cols-4 lg:grid-rows-3 lg:gap-grid-sm"
      aria-label="Контактная информация Биврёст"
    >
      <AddressTile />
      <PhoneTile />
      <EmailTile />
      <HoursTile />
      <WarehouseTile />
      <MessengersTile />
      <AccentStrip />
    </div>
  );
}
