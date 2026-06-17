import Link from "next/link";
import { EyebrowBadge } from "@/components/eyebrow";
import { ArrowRight, Check } from "lucide-react";
import { FaqAccordion } from "@/components/faq-accordion";
import { LeadCaptureSection } from "@/components/lead-capture-section";
import { JsonLd } from "@/components/json-ld";
import { faqSchema, serviceSchema } from "@/lib/structured-data";
import type { ServiceLandingContent } from "@/lib/service-landings";
import { PHONE_DISPLAY, PHONE_HREF } from "@/lib/contacts";
import { GLASS_CARD_CLASS } from "@/lib/ui-classes";

const cardClass = GLASS_CARD_CLASS;

export function ServiceLanding({ content }: { content: ServiceLandingContent }) {
  const schema = serviceSchema({
    ...content.schema,
    url: `/services/${content.slug}`,
  });
  const schemaId = `json-ld-service-${content.slug}`;
  const faqId = `json-ld-faq-${content.slug}`;

  return (
    <>
      <JsonLd id={schemaId} data={schema} />

      {/* Hero */}
      <section className="container-page section-y">
        <EyebrowBadge>{content.badge}</EyebrowBadge>
        <h1 className="mt-5 max-w-3xl font-heading text-display font-extrabold tracking-tight text-foreground">
          {content.h1}{" "}
          <span className="text-liquid-gold">{content.h1Accent}</span>
        </h1>
        <p className="mt-6 max-w-2xl text-lead text-muted">
          {content.subtitle}
        </p>
        <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
          <a href="#service-calc" className="btn-gold rounded-full px-6 py-3 text-center text-sm font-bold sm:px-8">
            Рассчитать стоимость
          </a>
          <a
            href={PHONE_HREF}
            className="glass rounded-full px-6 py-3 text-center text-sm font-semibold text-gold transition-colors hover:bg-gold-muted sm:px-8"
          >
            {PHONE_DISPLAY}
          </a>
          {content.relatedHref && content.relatedLabel && (
            <Link
              href={content.relatedHref}
              className="text-sm font-medium text-muted transition-colors hover:text-gold"
            >
              {content.relatedLabel}
            </Link>
          )}
        </div>
      </section>

      {/* Benefits */}
      <section className="container-page section-y-compact">
        <h2 className="mb-section-header max-w-xl font-heading text-section font-bold tracking-tight text-foreground">
          Что входит в&nbsp;услугу
        </h2>
        <div className="grid grid-cols-1 gap-grid-md md:grid-cols-2 lg:grid-cols-3">
          {content.benefits.map(({ icon: Icon, title, text }) => (
            <article key={title} className={`flex flex-col gap-4 card-p ${cardClass}`}>
              <span className="inline-flex h-12 w-12 items-center justify-center rounded-2xl border border-gold/25 bg-gold-muted text-gold">
                <Icon size={22} strokeWidth={1.75} />
              </span>
              <h3 className="font-heading text-card-title font-semibold text-foreground">{title}</h3>
              <p className="text-sm leading-relaxed text-muted">{text}</p>
            </article>
          ))}
        </div>
      </section>

      {/* Steps */}
      <section className="container-page section-y-compact">
        <h2 className="mb-section-header font-heading text-section font-bold tracking-tight text-foreground">
          Как мы работаем
        </h2>
        <ol className="grid grid-cols-1 gap-grid-sm sm:grid-cols-2 lg:grid-cols-4">
          {content.steps.map((step, index) => (
            <li key={step.title} className={`flex flex-col gap-3 card-p ${cardClass}`}>
              <span className="font-heading text-bento-value-md font-extrabold text-liquid-gold">
                {String(index + 1).padStart(2, "0")}
              </span>
              <h3 className="font-heading text-card-title font-semibold text-foreground">{step.title}</h3>
              <p className="text-sm leading-relaxed text-muted">{step.text}</p>
            </li>
          ))}
        </ol>
      </section>

      {/* Pricing */}
      <section className="container-page section-y-compact">
        <div className="mb-section-header max-w-2xl">
          <h2 className="font-heading text-section font-bold tracking-tight text-foreground">
            {content.pricingTitle}
          </h2>
          <p className="mt-4 text-base leading-relaxed text-muted">{content.pricingIntro}</p>
        </div>
        <div className={`overflow-hidden ${cardClass}`}>
          <ul className="divide-y divide-slate/10">
            {content.pricing.map((row) => (
              <li
                key={row.label}
                className="flex flex-col gap-1 px-6 py-4 sm:flex-row sm:items-center sm:justify-between sm:px-8 sm:py-5"
              >
                <span className="flex items-center gap-2 text-foreground">
                  <Check size={16} className="shrink-0 text-gold" strokeWidth={2.5} />
                  {row.label}
                </span>
                <span className="pl-6 text-left font-semibold text-gold sm:pl-0 sm:text-right">
                  {row.value}
                  {row.note && (
                    <span className="ml-2 text-xs font-normal text-muted">({row.note})</span>
                  )}
                </span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* FAQ */}
      <section className="container-page section-y-compact">
        <JsonLd id={faqId} data={faqSchema(content.faq)} />
        <h2 className="mb-section-header font-heading text-section font-bold tracking-tight text-foreground">
          Вопросы по&nbsp;услуге
        </h2>
        <FaqAccordion
          items={content.faq}
          itemClassName={`group card-p ${cardClass}`}
        />
      </section>

      {/* CTA */}
      <section id="service-calc" className="container-page scroll-anchor-offset section-y">
        <LeadCaptureSection
          source={`service-${content.slug}`}
          title="Получить расчёт"
          description={
            <>
              Оставьте контакты — перезвоним, уточним объём и&nbsp;пришлём тариф
              в&nbsp;течение рабочего дня.
            </>
          }
          footer={
            <Link
              href="/contacts"
              className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-gold transition-colors hover:text-foreground"
            >
              Или приезжайте на&nbsp;склад
              <ArrowRight size={16} strokeWidth={2} />
            </Link>
          }
        />
      </section>
    </>
  );
}
