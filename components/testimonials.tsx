import { Eyebrow } from "@/components/eyebrow";
import { Star } from "lucide-react";
import { TESTIMONIALS } from "@/lib/testimonials";

export function Testimonials() {
  return (
    <section className="container-page section-y">
      <div className="mb-section-header max-w-2xl">
        <Eyebrow>Отзывы клиентов</Eyebrow>
        <h2 className="mt-3 font-heading text-section font-bold tracking-tight text-foreground">
          Селлеры о&nbsp;работе с&nbsp;Биврёст
        </h2>
      </div>

      <div className="grid grid-cols-1 gap-grid-md md:grid-cols-2 lg:grid-cols-3">
        {TESTIMONIALS.map((item) => (
          <article
            key={item.id}
            className="glass-card flex h-full flex-col gap-4 rounded-4xl card-p"
          >
            <div className="flex items-center gap-3">
              <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-liquid-gold font-heading text-sm font-bold text-on-gold">
                {item.name
                  .split(" ")
                  .map((part) => part[0])
                  .join("")
                  .slice(0, 2)}
              </span>
              <div className="min-w-0">
                <p className="font-heading font-semibold text-foreground">{item.name}</p>
                <p className="truncate text-xs text-muted">{item.role}</p>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <div className="flex gap-0.5" aria-label={`Оценка ${item.rating} из 5`}>
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star
                    key={i}
                    size={14}
                    className={
                      i < item.rating
                        ? "fill-gold text-gold"
                        : "fill-muted/15 text-muted/25"
                    }
                    strokeWidth={1.5}
                  />
                ))}
              </div>
              <span className="rounded-full border border-gold/25 px-2 py-0.5 text-label font-medium uppercase tracking-wider text-gold">
                {item.marketplace}
              </span>
            </div>

            <blockquote className="text-sm leading-relaxed text-muted">
              «{item.text}»
            </blockquote>
          </article>
        ))}
      </div>
    </section>
  );
}
