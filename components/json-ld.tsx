import Script from "next/script";

/**
 * Renders JSON-LD data as a Next.js Script component to avoid raw script tags
 * directly inside the React tree while still injecting valid structured data.
 */
export function JsonLd({ id = "json-ld", data }: { id?: string; data: Record<string, unknown> }) {
  return (
    <Script
      id={id}
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}
