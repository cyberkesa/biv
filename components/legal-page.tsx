import type { ReactNode } from "react";

export function LegalPage({
  title,
  updated,
  children,
}: {
  title: string;
  updated: string;
  children: ReactNode;
}) {
  return (
    <section className="mx-auto w-full max-w-3xl px-4 py-section-y sm:px-6 lg:px-8">
      <h1 className="font-heading text-page-title font-bold tracking-tight text-foreground">
        {title}
      </h1>
      <p className="mt-3 text-sm text-muted/80">
        Редакция от {updated}
      </p>
      <div className="legal mt-10 flex flex-col gap-6 text-muted">
        {children}
      </div>
    </section>
  );
}

export function LegalBlock({
  heading,
  children,
}: {
  heading: string;
  children: ReactNode;
}) {
  return (
    <article className="flex flex-col gap-3">
      <h2 className="font-heading text-card-title font-semibold text-foreground">
        {heading}
      </h2>
      <div className="flex flex-col gap-3 text-base leading-relaxed">
        {children}
      </div>
    </article>
  );
}
