import type { Metadata } from "next";
import { EyebrowBadge } from "@/components/eyebrow";
import Link from "next/link";
import { ContactBento } from "@/components/contact-bento";
import { ContactMap } from "@/components/contact-map";
import { LeadCaptureSection } from "@/components/lead-capture-section";
import { PHONE_DISPLAY, PHONE_HREF } from "@/lib/contacts";

export const metadata: Metadata = {
  title: "Контакты и склад | БИВРЁСТ",
  description:
    "Адрес склада Биврёст: Московская область, Варшавское шоссе, 21-й км, с26. Телефон, email, режим работы и карта проезда.",
  alternates: { canonical: "/contacts" },
};

export default function ContactsPage() {
  return (
    <>
      <section className="container-page section-y">
        <header className="mx-auto max-w-3xl text-center">
          <EyebrowBadge>Связаться с&nbsp;нами</EyebrowBadge>
          <h1 className="mt-5 font-heading text-page-title font-extrabold tracking-tight text-foreground">
            Контакты <span className="text-liquid-gold">Биврёст</span>
          </h1>
          <p className="mt-4 text-lead text-muted">
            Склад и&nbsp;офис на&nbsp;Варшавском шоссе. Приезжайте, звоните
            или&nbsp;пишите — ответим быстро.
          </p>
        </header>

        <div className="relative mt-12 md:mt-14">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -inset-x-12 top-1/2 h-64 -translate-y-1/2 rounded-full bg-gold/10 blur-3xl dark:bg-gold/5"
          />
          <ContactBento />
        </div>

        <div className="relative mt-12 md:mt-16">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -inset-x-8 -top-8 bottom-0 mx-auto max-w-5xl rounded-full bg-gold/10 blur-3xl dark:bg-gold/5"
          />
          <ContactMap className="relative" />
        </div>

        <div className="mt-14">
          <LeadCaptureSection
          source="contacts"
          title="Оставить заявку"
          leadTitle="Связаться с&nbsp;нами"
          description={
            <>
              Нужен расчёт фулфилмента или&nbsp;консультация по&nbsp;закупкам
              в&nbsp;Китае? Оставьте контакты — перезвоним.
            </>
          }
          footer={
            <p className="mt-6 text-sm text-muted">
              Или сразу позвоните:{" "}
              <a
                href={PHONE_HREF}
                className="font-semibold text-foreground transition-colors hover:text-gold"
              >
                {PHONE_DISPLAY}
              </a>
            </p>
          }
        />
        </div>

        <p className="mt-10 text-center text-sm text-muted">
          <Link href="/" className="transition-colors hover:text-gold">
            ← На&nbsp;главную
          </Link>
        </p>
      </section>
    </>
  );
}
