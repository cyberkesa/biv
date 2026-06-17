import Link from "next/link";
import { LeadCaptureSection } from "@/components/lead-capture-section";
import { PricingStickyNav } from "@/components/pricing-sticky-nav";
import { PricingTables } from "@/components/pricing-tables";
import { SERVICE_LANDING_LINKS } from "@/lib/pricing";

export function PricingCatalog() {
  return (
    <>
      <PricingStickyNav />
      <PricingTables />

      <section className="container-page mt-16">
        <LeadCaptureSection
          source="pricing"
          title="Нужен расчёт под ваш товар?"
          leadTitle="Заявка на&nbsp;расчёт"
          description={
            <>
              Оставьте заявку — менеджер посчитает стоимость по операциям
              и&nbsp;логистике с учётом объёма.
            </>
          }
          footer={
            <ul className="mt-6 flex flex-col gap-2">
              {SERVICE_LANDING_LINKS.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="text-sm font-medium text-gold transition-colors hover:text-foreground"
                  >
                    {link.label} →
                  </Link>
                </li>
              ))}
            </ul>
          }
        />
      </section>
    </>
  );
}
