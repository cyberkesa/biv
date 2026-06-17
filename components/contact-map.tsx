import { Eyebrow } from "@/components/eyebrow";
import {
  ADDRESS_FULL,
  YANDEX_MAP_EMBED,
  YANDEX_MAPS_ROUTE,
  YANDEX_MAPS_URL,
} from "@/lib/contacts";

export function ContactMap({ className = "" }: { className?: string }) {
  return (
    <div className={`glass-card relative overflow-hidden rounded-4xl p-1.5 ${className}`}>
      <div className="relative flex flex-wrap items-end justify-between gap-3 border-b border-gold/15 px-5 py-4 sm:px-6">
        <div>
          <Eyebrow>Как добраться</Eyebrow>
          <p className="mt-1 max-w-2xl text-sm leading-relaxed text-muted sm:text-base">
            {ADDRESS_FULL}
          </p>
        </div>
        <div className="flex flex-wrap gap-2">
          <a
            href={YANDEX_MAPS_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-full border border-gold/30 px-4 py-2 text-sm font-medium text-gold transition-colors hover:bg-gold-muted"
          >
            Открыть карту
          </a>
          <a
            href={YANDEX_MAPS_ROUTE}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-gold rounded-full px-4 py-2 text-sm"
          >
            Построить маршрут
          </a>
        </div>
      </div>
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 rounded-4xl bg-linear-to-br from-gold/20 via-transparent to-gold/10"
      />
      <div className="relative overflow-hidden rounded-b-3xl">
        <div className="absolute inset-x-0 top-0 z-raised h-px bg-linear-to-r from-transparent via-gold/60 to-transparent" />
        <iframe
          title="Склад Биврёст на карте"
          src={YANDEX_MAP_EMBED}
          className="aspect-video w-full border-0 sm:aspect-[21/9] lg:aspect-auto lg:min-h-map lg:max-h-map"
          loading="lazy"
          allowFullScreen
        />
      </div>
    </div>
  );
}
