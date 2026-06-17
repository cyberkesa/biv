import {
  PRICING_CATEGORIES,
  type PriceRow,
  type PriceSection,
} from "@/lib/pricing";
import * as Icons from "lucide-react";
import { Info, type LucideIcon } from "lucide-react";

type IconName = keyof typeof Icons;

function getIcon(iconName?: string) {
  if (!iconName) return null;
  const Icon = Icons[iconName as IconName] as LucideIcon | undefined;
  return Icon ? <Icon size={16} /> : null;
}

function PriceTableRow({
  row,
  twoColumns,
}: {
  row: PriceRow;
  twoColumns?: boolean;
}) {
  const icon = getIcon(row.icon);

  if (twoColumns) {
    return (
      <li className="flex flex-col gap-1 border-b border-muted/10 py-3.5 last:border-0 sm:grid sm:grid-cols-[1fr_auto_auto] sm:items-baseline sm:gap-x-4 sm:gap-y-1 md:gap-x-6">
        <span className="flex items-baseline gap-3 sm:col-start-1">
          {icon && <span className="text-gold flex-shrink-0">{icon}</span>}
          <span className="min-w-0 text-sm leading-snug text-foreground">
            {row.label}
          </span>
        </span>
        <span className="text-base font-bold tabular-nums text-gold sm:col-start-2 sm:text-right">
          {row.value}
        </span>
        <span className="text-base font-bold tabular-nums text-gold sm:col-start-3 sm:text-right">
          {row.valueSecondary}
        </span>
      </li>
    );
  }

  return (
    <li className="flex items-baseline justify-between gap-3 border-b border-muted/10 py-3.5 last:border-0 sm:gap-4">
      <div className="flex items-baseline gap-3 min-w-0 flex-1">
        {icon && <span className="text-gold flex-shrink-0">{icon}</span>}
        <span className="min-w-0 flex-1 text-sm leading-snug text-foreground">
          {row.label}
        </span>
      </div>
      <span
        className="hidden flex-1 border-b border-dotted border-muted/25 sm:block"
        aria-hidden="true"
      />
      <span className="shrink-0 text-base font-bold tabular-nums text-gold">
        {row.value}
      </span>
    </li>
  );
}

function PriceSectionBlock({ section }: { section: PriceSection }) {
  const twoColumns = Boolean(section.columnLabels);

  return (
    <article className="glass-card overflow-hidden rounded-4xl">
      <div className="border-b border-gold/15 bg-gold-muted/30 px-5 py-4 sm:px-6">
        <h3 className="font-heading text-card-title font-semibold text-foreground">
          {section.title}
        </h3>
        {section.subtitle && (
          <p className="mt-1 text-sm text-muted">{section.subtitle}</p>
        )}
      </div>
      <div className="px-5 py-2 sm:px-6">
        {twoColumns && section.columnLabels && (
          <div className="hidden gap-x-4 border-b border-muted/15 pb-2 pt-1 text-xs font-medium uppercase tracking-wider text-muted sm:grid sm:grid-cols-[1fr_auto_auto] sm:gap-x-6">
            <span>Направление</span>
            <span className="text-right">{section.columnLabels[0]}</span>
            <span className="text-right">{section.columnLabels[1]}</span>
          </div>
        )}
        <ul>
          {section.rows.map((row) => (
            <PriceTableRow
              key={`${section.id}-${row.label}`}
              row={row}
              twoColumns={twoColumns}
            />
          ))}
        </ul>
      </div>
      {section.footnote && (
        <div className="border-t border-muted/10 bg-gold-muted/10 px-5 py-3.5 rounded-b-3xl">
          <p className="text-sm leading-relaxed text-muted flex items-start gap-2">
            <Info size={16} className="text-gold flex-shrink-0 mt-0.5" />
            <span>{section.footnote}</span>
          </p>
        </div>
      )}
    </article>
  );
}

export function PricingTables() {
  return (
    <div className="mx-auto max-w-6xl space-y-10">
      {PRICING_CATEGORIES.map((category, idx) => (
        <div key={category.id}>
          <section
            id={category.id}
            className="scroll-anchor-offset"
          >
            <h2 className="mb-6 font-heading text-section font-bold tracking-tight text-foreground">
              {category.title}
            </h2>
            <div className="grid grid-cols-1 gap-grid-md lg:grid-cols-2">
              {category.sections.map((section) => (
                <PriceSectionBlock key={section.id} section={section} />
              ))}
            </div>
          </section>
          {idx < PRICING_CATEGORIES.length - 1 && (
            <div className="my-8 border-t border-dashed border-muted/30" />
          )}
        </div>
      ))}
    </div>
  );
}
