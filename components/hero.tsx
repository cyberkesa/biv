import Link from "next/link";
import Image from "next/image";
import { Eyebrow } from "@/components/eyebrow";
import { Phone } from "lucide-react";
import { PHONE_DISPLAY, PHONE_HREF } from "@/lib/contacts";
import { MARKETPLACE_NAMES_SHORT } from "@/lib/marketplaces";
import { MarketplaceTrustBar } from "@/components/marketplace-logos";
import { WorkHoursBadge } from "@/components/work-hours-status";
import { DESIGN_TOKENS } from "@/lib/design-tokens";

export function Hero() {
  return (
    <>
      <section className="container-page section-y-hero">
        <div className="flex flex-col items-center gap-8 text-center md:gap-10">
          <div className="relative">
            <div
              aria-hidden="true"
              className="absolute inset-0 -m-8 rounded-full bg-gold/15 blur-3xl"
            />
            <Image
              src="/logo-mark.png"
              alt=""
              width={DESIGN_TOKENS.heroMarkSize}
              height={DESIGN_TOKENS.heroMarkSize}
              priority
              aria-hidden
              className="relative mx-auto h-auto w-[var(--size-hero-mark)] drop-shadow-gold-hero"
            />
          </div>

          <Eyebrow className="text-xs uppercase tracking-[0.2em] text-gold/70 font-medium">
            Фулфилмент полного цикла
          </Eyebrow>

          <h1 className="mx-auto max-w-4xl text-balance font-heading text-display font-extrabold tracking-tight text-foreground">
            Биврёст&nbsp;— золотой стандарт логистики.{" "}
            <span className="text-liquid-gold">
              От&nbsp;закупки в&nbsp;Китае до&nbsp;полки маркетплейса
            </span>
          </h1>

          <p className="glass-card mx-auto max-w-2xl rounded-4xl card-p text-lead text-muted sm:px-8">
            Склад в&nbsp;Москве, байер в&nbsp;Китае и&nbsp;фулфилмент под&nbsp;ключ:
            приёмка, маркировка, хранение и&nbsp;отгрузка на&nbsp;{MARKETPLACE_NAMES_SHORT}.
          </p>

          <WorkHoursBadge />

          <div className="mt-4 flex w-full flex-col items-center gap-4 sm:w-auto sm:flex-row sm:justify-center">
            <Link
              href="/#calc"
              className="btn-gold w-full rounded-full px-6 py-3 text-center text-sm sm:w-auto sm:px-8 md:px-10"
            >
              Рассчитать стоимость
            </Link>
            <Link
              href="/services/china-sourcing"
              className="glass w-full rounded-full px-6 py-3 text-center text-sm font-semibold text-gold transition-colors duration-300 hover:bg-gold-muted sm:w-auto sm:px-8 md:px-10"
            >
              Услуги байера
            </Link>

            <a
              href={PHONE_HREF}
              className="group inline-flex items-center justify-center gap-2.5 px-2 py-3 font-heading text-sm font-semibold tracking-wide text-foreground transition-colors hover:text-gold"
            >
              <span className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-gold/40 text-gold-via transition-colors group-hover:border-gold">
                <Phone size={15} strokeWidth={2} className="gold-glow" />
              </span>
              {PHONE_DISPLAY}
            </a>
          </div>

          {/* Key metrics — bento grid */}
          <div className="mt-6 w-full md:mt-8">
            <HeroBento />
          </div>
        </div>
      </section>

      {/* Trust Bar */}
      <section className="border-y border-gold/10 dark:border-muted/10">
        <div className="container-page py-6 sm:py-8 md:py-12">
          <p className="mb-6 text-center text-xs font-medium uppercase tracking-widest text-muted sm:mb-8 md:mb-10">
            Работаем со&nbsp;всеми крупными площадками
          </p>
          <MarketplaceTrustBar />
        </div>
      </section>
    </>
  );
}

type BentoItem = {
  value: string;
  label: string;
  image: string;
  imageAlt: string;
  featured?: boolean;
  layout: string;
  imagePosition?: string;
};

const BENTO_ITEMS: BentoItem[] = [
  {
    value: "500\u00A0м²",
    label: "Собственный склад в\u00A0Москве",
    image: "/bento/bento-warehouse.png",
    imageAlt: "Склад фулфилмента со\u00A0стеллажами и\u00A0коробками",
    featured: true,
    layout:
      "col-span-1 sm:col-span-2 lg:col-span-2 lg:col-start-1 lg:row-span-2 lg:row-start-1 min-h-bento-xl sm:min-h-bento-xl-sm lg:min-h-bento-hero",
    imagePosition: "object-center",
  },
  {
    value: ">30\u00A0000",
    label: "Единиц обработано",
    image: "/bento/bento-packages.png",
    imageAlt: "Сортировка посылок на\u00A0складе",
    layout:
      "col-span-1 lg:col-start-3 lg:row-start-1 min-h-bento-sm sm:min-h-bento-sm-md",
    imagePosition: "object-center",
  },
  {
    value: ">200",
    label: "Селлеров доверяют",
    image: "/bento/bento-sellers.png",
    imageAlt: "Команда селлеров маркетплейсов",
    layout:
      "col-span-1 lg:col-start-3 lg:row-start-2 min-h-bento-sm sm:min-h-bento-sm-md",
    imagePosition: "object-[center_20%]",
  },
  {
    value: "100%",
    label: "Материальная ответственность",
    image: "/bento/bento-shield.png",
    imageAlt: "Страхование и\u00A0защита груза на\u00A0складе",
    layout:
      "col-span-1 sm:col-span-2 lg:col-span-1 lg:col-start-1 lg:row-start-3 min-h-bento-sm sm:min-h-bento-sm-md",
    imagePosition: "object-center",
  },
  {
    value: "Китай → РФ",
    label: "Байер и\u00A0карго под\u00A0ключ",
    image: "/bento/bento-china-route.png",
    imageAlt: "Доставка из\u00A0Китая в\u00A0Россию",
    layout:
      "col-span-1 sm:col-span-2 lg:col-span-2 lg:col-start-2 lg:row-start-3 min-h-bento-sm sm:min-h-bento-sm-md",
    imagePosition: "object-center",
  },
];

function BentoCard({ item }: { item: BentoItem }) {
  return (
    <article
      className={`glass-card group relative overflow-hidden rounded-2xl sm:rounded-3xl ${item.layout}`}
    >
      <Image
        src={item.image}
        alt={item.imageAlt}
        fill
        sizes={
          item.featured
            ? "(max-width: 768px) 100vw, (max-width: 1280px) 66vw, 50vw"
            : "(max-width: 768px) 100vw, (max-width: 1280px) 50vw, 33vw"
        }
        className={`${item.imagePosition ?? "object-center"} object-cover transition-transform duration-500 group-hover:scale-[1.03]`}
      />
      <div className="absolute inset-0 bg-linear-to-t from-background/88 via-background/60 to-background/10 dark:from-background/95 dark:via-background/55 dark:to-background/10" />
      <div className="absolute inset-x-0 bottom-0 h-1/2 bg-linear-to-t from-background/92 to-transparent dark:from-background/90" />
      <div className="relative flex h-full min-h-[inherit] flex-col justify-end p-4 text-left sm:p-5 lg:p-6">
        <p
          className={`font-heading font-extrabold leading-none tracking-tight text-foreground ${
            item.featured ? "text-bento-featured" : "text-bento-value-md"
          }`}
        >
          {item.value}
        </p>
        <p className="mt-1.5 max-w-none text-xs leading-snug text-muted sm:max-w-[18ch] sm:text-sm">
          {item.label}
        </p>
      </div>
    </article>
  );
}

function HeroBento() {
  return (
    <div className="mx-auto w-full max-w-4xl xl:max-w-5xl 2xl:max-w-6xl">
      <p className="mb-4 text-center text-xs font-medium uppercase tracking-widest text-muted sm:mb-5">
        Биврёст в&nbsp;цифрах
      </p>
      <div
        className="grid grid-cols-1 gap-bento-gap sm:grid-cols-2 sm:gap-bento-gap-sm lg:grid-cols-3 lg:grid-rows-3 lg:gap-grid-sm"
        aria-label="Ключевые показатели Биврёст"
      >
        {BENTO_ITEMS.map((item) => (
          <BentoCard key={item.label} item={item} />
        ))}
      </div>
    </div>
  );
}
