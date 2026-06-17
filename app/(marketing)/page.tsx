import type { Metadata } from "next";
import {
  Truck,
  Warehouse,
  QrCode,
  Package,
  Send,
  ShoppingCart,
  type LucideIcon,
} from "lucide-react";
import { Hero } from "@/components/hero";
import { FaqAccordion } from "@/components/faq-accordion";
import { LeadCaptureSection } from "@/components/lead-capture-section";
import { Testimonials } from "@/components/testimonials";
import { WorkflowSection } from "@/components/workflow-section";
import { JsonLd } from "@/components/json-ld";
import { faqSchema, type FaqItem } from "@/lib/structured-data";
import { MARKETPLACE_NAMES, MARKETPLACE_NAMES_SHORT } from "@/lib/marketplaces";
import { GLASS_CARD_CLASS } from "@/lib/ui-classes";

export const metadata: Metadata = {
  alternates: { canonical: "/" },
};

const FAQ: FaqItem[] = [
  {
    question: "Сколько стоит фулфилмент?",
    answer:
      "Зависит от\u00A0объёма и\u00A0набора операций. Обработка единицы — от\u00A030\u00A0₽. Точный тариф рассчитаем после короткого брифинга.",
  },
  {
    question: "Как работает байер в\u00A0Китае?",
    answer:
      "Находим поставщика, проверяем образцы, выкупаем партию и\u00A0доставляем карго в\u00A0Москву — без\u00A0вашего участия и\u00A0языкового барьера.",
  },
  {
    question: "Какие сроки доставки?",
    answer: `Карго из\u00A0Китая — 12–18\u00A0дней. Отгрузка на\u00A0склады ${MARKETPLACE_NAMES_SHORT} — 1–3\u00A0рабочих дня после готовности партии.`,
  },
  {
    question: "Вы несёте ответственность за\u00A0товар?",
    answer:
      "Да. Полная материальная ответственность: страховка, видеонаблюдение и\u00A0фотофиксация приёмки.",
  },
  {
    question: "С\u00A0какими маркетплейсами вы\u00A0работаете?",
    answer: `Работаем с\u00A0${MARKETPLACE_NAMES}. Готовим поставки по\u00A0требованиям каждой площадки.`,
  },
];

const SERVICES: { icon: LucideIcon; title: string; text: string }[] = [
  {
    icon: Truck,
    title: "Забор груза",
    text: "Забираем товар у\u00A0поставщика, со\u00A0склада или с\u00A0рынка и\u00A0доставляем на\u00A0фулфилмент-склад.",
  },
  {
    icon: Warehouse,
    title: "Складская обработка",
    text: "Пересчёт, проверка по\u00A0ТЗ, обмен брака у\u00A0поставщика и\u00A0фотофиксация приёмки.",
  },
  {
    icon: QrCode,
    title: "Маркировка КИЗ",
    text: "«Честный\u00A0ЗНАК», штрихкоды и\u00A0стикеры площадок — по\u00A0всем требованиям.",
  },
  {
    icon: Package,
    title: "Упаковка по\u00A0стандартам",
    text: `Упаковка по\u00A0вашему ТЗ и\u00A0правилам ${MARKETPLACE_NAMES_SHORT} — без\u00A0повреждений в\u00A0пути.`,
  },
  {
    icon: Send,
    title: "Отгрузка по\u00A0РФ",
    text: "Поставки на\u00A0склады маркетплейсов и\u00A0в\u00A0любую точку России — в\u00A0срок.",
  },
  {
    icon: ShoppingCart,
    title: "Рост органических позиций",
    text: "Выкупы по\u00A0ключевым запросам — стратегия для подъёма карточки в\u00A0органической выдаче маркетплейса.",
  },
];

const cardClass = `${GLASS_CARD_CLASS} transition-colors duration-300`;

export default function HomePage() {
  return (
    <>
      <Hero />

      <WorkflowSection />

      {/* ============ SERVICES ============ */}
      <section id="services" className="container-page scroll-anchor-offset section-y">
        <h2 className="mb-section-header max-w-2xl font-heading text-section font-bold tracking-tight text-foreground">
          Фулфилмент под&nbsp;ключ
        </h2>
        <div className="grid grid-cols-1 gap-grid md:grid-cols-2 lg:grid-cols-3">
          {SERVICES.map(({ icon: Icon, title, text }) => (
            <article
              key={title}
              className={`group flex h-full flex-col gap-4 card-p hover:border-gold/40 ${cardClass}`}
            >
              <span className="glass inline-flex h-12 w-12 items-center justify-center rounded-2xl text-gold-via transition-colors duration-300 group-hover:border-gold">
                <Icon size={24} strokeWidth={1.75} className="gold-glow" />
              </span>
              <h3 className="font-heading text-card-title font-semibold tracking-tight text-foreground">
                {title}
              </h3>
              <p className="text-sm leading-relaxed text-muted">
                {text}
              </p>
            </article>
          ))}
        </div>
      </section>

      {/* ============ SOURCING ============ */}
      <section className="container-page section-y">
        <div className="mb-section-header max-w-2xl">
          <h2 className="font-heading text-section font-bold tracking-tight text-foreground">
            Закупки в&nbsp;России и&nbsp;Китае
          </h2>
          <p className="mt-4 text-lead text-muted">
            Поиск поставщика, закупка, проверка качества и&nbsp;консолидация
            партий до&nbsp;отправки.
          </p>
        </div>
        <div className="grid grid-cols-1 gap-grid lg:grid-cols-2">
          <article className={`flex h-full flex-col gap-4 card-p ${cardClass}`}>
            <h3 className="font-heading text-section font-semibold tracking-tight text-foreground">
              Байер <span className="text-liquid-gold">Москва</span>
            </h3>
            <p className="text-base leading-relaxed text-muted">
              Закупка на&nbsp;рынках «Садовод», «Южные&nbsp;ворота» и&nbsp;ТЯК&nbsp;«Москва».
              Проверяем качество на&nbsp;месте, торгуемся с&nbsp;поставщиками
              и&nbsp;забираем товар на&nbsp;склад без&nbsp;вашего участия.
            </p>
          </article>

          <article className={`flex h-full flex-col gap-4 card-p ${cardClass}`}>
            <h3 className="font-heading text-section font-semibold tracking-tight text-foreground">
              Байер <span className="text-liquid-gold">Китай</span>
            </h3>
            <p className="text-base leading-relaxed text-muted">
              Поиск фабрики, закупка оптом, контроль качества и&nbsp;карго
              до&nbsp;склада в&nbsp;Москве — под&nbsp;ключ.
            </p>
          </article>
        </div>
      </section>

      <Testimonials />

      {/* ============ FAQ (AEO) ============ */}
      <section id="faq" className="container-page scroll-anchor-offset section-y">
        <JsonLd id="json-ld-faq-home" data={faqSchema(FAQ)} />
        <h2 className="mb-section-header max-w-2xl font-heading text-section font-bold tracking-tight text-foreground">
          Часто задаваемые вопросы
        </h2>
        <FaqAccordion items={FAQ} />
      </section>

      {/* ============ LEAD CAPTURE / CALC ============ */}
      <section id="calc" className="container-page scroll-anchor-offset section-y">
        <LeadCaptureSection
          source="home-calc"
          title="Рассчитать стоимость"
          leadTitle="Заявка на&nbsp;расчёт"
          description={
            <>
              Оставьте контакты — менеджер перезвонит, подберёт тариф
              и&nbsp;ответит на&nbsp;вопросы по&nbsp;складу, маркировке
              и&nbsp;отгрузке.
            </>
          }
        />
      </section>
    </>
  );
}
