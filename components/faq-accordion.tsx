import type { FaqItem } from "@/lib/structured-data";
import { GLASS_CARD_CLASS } from "@/lib/ui-classes";

type FaqAccordionProps = {
  items: FaqItem[];
  className?: string;
  itemClassName?: string;
};

export function FaqAccordion({
  items,
  className = "mx-auto flex max-w-3xl flex-col gap-4",
  itemClassName = `${GLASS_CARD_CLASS} group card-p`,
}: FaqAccordionProps) {
  return (
    <div className={className}>
      {items.map((item) => (
        <details key={item.question} className={itemClassName}>
          <summary
            className="flex cursor-pointer list-none items-center justify-between gap-4 font-heading text-card-title font-semibold tracking-tight text-foreground transition-colors group-open:text-gold [&::-webkit-details-marker]:hidden"
          >
            {item.question}
            <span
              aria-hidden="true"
              className="text-gold transition-transform duration-300 group-open:rotate-45"
            >
              +
            </span>
          </summary>
          <p className="mt-4 text-base leading-relaxed text-muted">{item.answer}</p>
        </details>
      ))}
    </div>
  );
}
