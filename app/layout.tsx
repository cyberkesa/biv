import type { Metadata, Viewport } from "next";
import { Manrope } from "next/font/google";
import { ThemeProvider } from "@/components/theme-provider";
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { CookieBanner } from "@/components/cookie-banner";
import { JsonLd } from "@/components/json-ld";
import { ScrollToTopButton } from "@/components/scroll-to-top";
import { SITE_URL } from "@/lib/site";
import { MARKETPLACE_NAMES_SHORT } from "@/lib/marketplaces";
import { organizationSchema } from "@/lib/structured-data";
import { DESIGN_TOKENS } from "@/lib/design-tokens";
import "./globals.css";

const manrope = Manrope({
  variable: "--font-manrope",
  subsets: ["latin", "cyrillic"],
  weight: ["400", "500", "600", "700", "800"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title:
    "БИВРЁСТ — Фулфилмент для маркетплейсов | Москва и Китай",
  description:
    `Фулфилмент в Москве: склад 500 м², байер в Китае, маркировка «Честный ЗНАК», отгрузка на ${MARKETPLACE_NAMES_SHORT.replace(/\u00A0/g, " ")}.`,
  alternates: {
    canonical: "/",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: [
    { media: "(prefers-color-scheme: dark)", color: DESIGN_TOKENS.backgroundDark },
    { media: "(prefers-color-scheme: light)", color: DESIGN_TOKENS.backgroundLight },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="ru"
      suppressHydrationWarning
      className={`${manrope.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <JsonLd id="json-ld-organization" data={organizationSchema} />
        <ThemeProvider
          attribute="class"
          defaultTheme="dark"
          enableSystem
          disableTransitionOnChange
        >
          <Header />
          <main className="flex-1">{children}</main>
          <ScrollToTopButton />
          <Footer />
          <CookieBanner />
        </ThemeProvider>
      </body>
    </html>
  );
}
