import type { ReactNode } from "react";
import { LeadForm } from "@/components/lead-form";

type LeadCaptureSectionProps = {
  id?: string;
  title: string;
  description: ReactNode;
  source: string;
  leadTitle?: string;
  footer?: ReactNode;
  className?: string;
};

export function LeadCaptureSection({
  id,
  title,
  description,
  source,
  leadTitle,
  footer,
  className = "grid grid-cols-1 items-start gap-8 lg:grid-cols-2 lg:gap-grid-lg",
}: LeadCaptureSectionProps) {
  return (
    <div id={id} className={className}>
      <div>
        <h2 className="font-heading text-section font-bold tracking-tight text-foreground">
          {title}
        </h2>
        <div className="mt-4 text-lead text-muted">{description}</div>
        {footer}
      </div>
      <LeadForm source={source} title={leadTitle} />
    </div>
  );
}
