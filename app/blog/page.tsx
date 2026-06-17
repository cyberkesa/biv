import type { Metadata } from "next";
import { BlogList } from "@/components/blog-list";
import { BLOG_POSTS } from "@/lib/blog-posts";

export const metadata: Metadata = {
  title: "Блог о фулфилменте и закупках в Китае | Биврёст",
  description:
    "Статьи и инсайды по фулфилменту, закупкам в Китае и работе с маркетплейсами.",
  alternates: { canonical: "/blog" },
};

export default function BlogPage() {
  return (
    <section className="container-page section-y">
      {/* Header block */}
      <header className="mb-section-header max-w-3xl">
        <h1 className="font-heading text-page-title font-extrabold tracking-tight text-foreground">
          База знаний <span className="text-liquid-gold">Биврёст</span>
        </h1>
        <p className="mt-4 text-lead text-muted">
          Статьи и&nbsp;инсайды по&nbsp;Китаю, маркетплейсам и&nbsp;фулфилменту.
        </p>
      </header>

      <BlogList posts={BLOG_POSTS} />
    </section>
  );
}
