import type { Metadata } from "next";
import { ServiceLanding } from "@/components/service-landing";
import { FULFILLMENT_WB } from "@/lib/service-landings";

export const metadata: Metadata = {
  title: FULFILLMENT_WB.metaTitle,
  description: FULFILLMENT_WB.metaDescription,
  alternates: { canonical: "/services/fulfillment-wb" },
};

export default function FulfillmentWbPage() {
  return <ServiceLanding content={FULFILLMENT_WB} />;
}
