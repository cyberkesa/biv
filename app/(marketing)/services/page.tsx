import type { Metadata } from "next";
import Link from "next/link";
import { EyebrowBadge } from "@/components/eyebrow";
import { PricingCatalog } from "@/components/pricing-catalog";

export const metadata: Metadata = {
  title: "Услуги и прайс-лист | БИВРЁСТ",
  description:
    "Прайс-лист Биврёст: упаковка, маркировка, проверка брака, логистика FBS и FBO, отгрузки на склады Wildberries и Ozon.",
  alternates: { canonical: "/services" },
};

export default function ServicesPricingPage() {
  return (
    <section className="container-page section-y">
      <header className="mx-auto max-w-3xl">
        <EyebrowBadge>Прайс-лист</EyebrowBadge>
        <h1 className="mt-5 font-heading text-page-title font-extrabold tracking-tight text-foreground">
          Услуги и&nbsp;<span className="text-liquid-gold">тарифы</span>
        </h1>
        <p className="mt-4 text-lead text-muted">
          Актуальные цены на&nbsp;упаковку, маркировку, проверку брака,
          хранение и&nbsp;логистику — FBS, FBO и&nbsp;отгрузки на&nbsp;склады
          маркетплейсов.
        </p>
        <p className="mt-3 text-sm text-muted/80">
          Цены указаны ориентировочно. Точный расчёт — после брифа
          с&nbsp;менеджером.
        </p>
      </header>

      <div className="mt-10 md:mt-14">
        <PricingCatalog />
      </div>

      <p className="mt-12 text-center text-sm text-muted">
        <Link href="/" className="transition-colors hover:text-gold">
          ← На&nbsp;главную
        </Link>
      </p>
    </section>
  );
}
