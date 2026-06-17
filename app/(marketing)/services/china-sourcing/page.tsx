import type { Metadata } from "next";
import { ServiceLanding } from "@/components/service-landing";
import { CHINA_SOURCING } from "@/lib/service-landings";

export const metadata: Metadata = {
  title: CHINA_SOURCING.metaTitle,
  description: CHINA_SOURCING.metaDescription,
  alternates: { canonical: "/services/china-sourcing" },
};

export default function ChinaSourcingPage() {
  return <ServiceLanding content={CHINA_SOURCING} />;
}
