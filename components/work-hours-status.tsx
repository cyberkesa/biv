"use client";

import { useEffect, useState } from "react";
import { Clock } from "lucide-react";
import { getWorkHoursStatus, type WorkHoursStatus } from "@/lib/work-hours";

type WorkHoursStatusProps = {
  /** Компактная плитка в bento-сетке контактов */
  variant?: "tile" | "inline";
  className?: string;
};

function StatusBadge({ isOpen, label }: { isOpen: boolean; label: string }) {
  return (
    <span
      className={`inline-flex items-center gap-2 rounded-full border px-3 py-1 text-xs font-semibold tracking-wide ${
        isOpen
          ? "border-gold/35 bg-gold-muted/55 text-gold shadow-gold-icon dark:border-gold/45 dark:bg-gold-muted/25 dark:text-gold"
          : "border-muted/20 bg-muted/5 text-muted dark:border-muted/30 dark:bg-muted/10 dark:text-muted"
      }`}
    >
      <span
        aria-hidden="true"
        className={`h-2 w-2 shrink-0 rounded-full ${
          isOpen
            ? "bg-status-open shadow-status-open animate-pulse"
            : "bg-muted/35 dark:bg-muted/50"
        }`}
      />
      {label}
    </span>
  );
}

export function WorkHoursBadge() {
  return (
    <span className="inline-flex items-center gap-2 rounded-full border border-gold/20 bg-background/85 px-2.5 py-1 text-label font-semibold uppercase tracking-[0.18em] text-foreground/85 shadow-sm backdrop-blur-md dark:border-gold/35 dark:bg-card/80 dark:text-foreground dark:shadow-gold-icon">
      <Clock size={12} className="text-gold-via dark:text-gold" />
      <span>10:00 — 20:00</span>
    </span>
  );
}

function StatusContent({
  status,
  variant,
}: {
  status: WorkHoursStatus;
  variant: "tile" | "inline";
}) {
  if (variant === "inline") {
    return <WorkHoursBadge />;
  }

  return (
    <>
      <StatusBadge isOpen={status.isOpen} label={status.statusLabel} />
      <div className="mt-3">
        <WorkHoursBadge />
        <p className="mt-3 text-sm text-muted">{status.nextChangeLabel}</p>
      </div>
    </>
  );
}

export function WorkHoursStatus({
  variant = "tile",
  className = "",
}: WorkHoursStatusProps) {
  const [status, setStatus] = useState<WorkHoursStatus>(() => getWorkHoursStatus());

  useEffect(() => {
    const update = () => setStatus(getWorkHoursStatus());
    update();

    const intervalId = window.setInterval(update, 60_000);
    return () => window.clearInterval(intervalId);
  }, []);

  if (variant === "inline") {
    return (
      <div className={className} aria-live="polite">
        <StatusContent status={status} variant="inline" />
      </div>
    );
  }

  return (
    <div className={`flex flex-col justify-between ${className}`} aria-live="polite">
      <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-gold/25 bg-gold-muted/60 text-gold">
        <Clock size={18} strokeWidth={2} />
      </span>
      <div className="mt-4">
        <p className="text-label font-medium uppercase tracking-label text-gold">
          Режим работы
        </p>
        <div className="mt-3">
          <StatusContent status={status} variant="tile" />
        </div>
      </div>
    </div>
  );
}
