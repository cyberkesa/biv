import type { Metadata } from "next";
import { ServiceLanding } from "@/components/service-landing";
import { FULFILLMENT_OZON } from "@/lib/service-landings";

export const metadata: Metadata = {
  title: FULFILLMENT_OZON.metaTitle,
  description: FULFILLMENT_OZON.metaDescription,
  alternates: { canonical: "/services/fulfillment-ozon" },
};

export default function FulfillmentOzonPage() {
  return <ServiceLanding content={FULFILLMENT_OZON} />;
}
