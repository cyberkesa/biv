import { Eyebrow } from "@/components/eyebrow";
import { WORKFLOW_STEPS } from "@/lib/workflow";
import { GLASS_CARD_CLASS } from "@/lib/ui-classes";

const cardClass = `${GLASS_CARD_CLASS} rounded-3xl`;

export function WorkflowSection() {
  return (
    <section id="workflow" className="container-page scroll-anchor-offset section-y">
      <div className="mb-section-header max-w-2xl">
        <Eyebrow>Полный цикл</Eyebrow>
        <h2 className="mt-3 font-heading text-section font-bold tracking-tight text-foreground">
          От&nbsp;поиска товара до&nbsp;полки маркетплейса
        </h2>
        <p className="mt-4 text-lead text-muted">
          Выкуп на&nbsp;рынках или в&nbsp;Китае, приёмка, проверка по&nbsp;ТЗ,
          обмен брака, упаковка, маркировка и&nbsp;отгрузка — всё на&nbsp;одном складе.
        </p>
      </div>

      <ol className="grid grid-cols-1 gap-grid-sm sm:grid-cols-2 lg:grid-cols-3">
        {WORKFLOW_STEPS.map((step, index) => {
          const Icon = step.icon;
          return (
            <li
              key={step.title}
              className={`relative flex flex-col gap-3 p-5 sm:p-6 ${cardClass}`}
            >
              <div className="flex items-start justify-between gap-3">
                <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl border border-gold/25 bg-gold-muted text-gold">
                  <Icon size={20} strokeWidth={1.75} />
                </span>
                <span className="font-heading text-sm font-bold tabular-nums text-gold/70">
                  {String(index + 1).padStart(2, "0")}
                </span>
              </div>
              <h3 className="font-heading text-card-title font-semibold text-foreground">
                {step.title}
              </h3>
              <p className="text-sm leading-relaxed text-muted">{step.text}</p>
            </li>
          );
        })}
      </ol>
    </section>
  );
}
