import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ChevronRight, Clock } from "lucide-react";
import { Eyebrow } from "@/components/eyebrow";
import { ArticleBody } from "@/components/article-body";
import { BlogCover } from "@/components/blog-cover";
import { BlogPostCard } from "@/components/blog-post-card";
import {
  BLOG_POSTS,
  getPost,
  getRelatedPosts,
} from "@/lib/blog-posts";

export function generateStaticParams() {
  return BLOG_POSTS.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = getPost(slug);

  if (!post) {
    return { title: "Статья не найдена | Биврёст" };
  }

  return {
    title: `${post.title} | Биврёст`,
    description: post.excerpt,
    alternates: { canonical: `/blog/${post.slug}` },
  };
}

export default async function ArticlePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = getPost(slug);

  if (!post) {
    notFound();
  }

  const related = getRelatedPosts(slug);

  return (
    <article className="mx-auto w-full max-w-3xl px-4 py-section-y sm:px-6 lg:px-8">
      {/* Breadcrumbs */}
      <nav
        aria-label="Хлебные крошки"
        className="flex flex-wrap items-center gap-1.5 text-sm text-muted"
      >
        <Link href="/" className="transition-colors hover:text-gold">
          Главная
        </Link>
        <ChevronRight size={14} aria-hidden="true" />
        <Link href="/blog" className="transition-colors hover:text-gold">
          Блог
        </Link>
        <ChevronRight size={14} aria-hidden="true" />
        <span className="line-clamp-1 text-foreground/70">{post.title}</span>
      </nav>

      {/* Header */}
      <header className="mt-8">
        <Eyebrow semibold>{post.category}</Eyebrow>
        <h1 className="mt-3 font-heading text-display font-extrabold tracking-tight text-foreground">
          {post.title}
        </h1>
        <div className="mt-5 flex items-center gap-3 text-sm text-muted">
          <time dateTime={post.dateTime}>{post.date}</time>
          <span aria-hidden="true">·</span>
          <span className="inline-flex items-center gap-1">
            <Clock size={14} strokeWidth={2} />
            {post.readTime}
          </span>
        </div>
      </header>

      {/* Cover */}
      <BlogCover
        post={post}
        priority
        className="mt-8 rounded-4xl glass-card"
        sizes="(max-width: 768px) 100vw, (max-width: 1536px) 768px, 960px"
      />

      {/* Content */}
      <ArticleBody post={post} />

      {/* Back to blog */}
      <div className="mt-14">
        <Link
          href="/blog"
          className="group inline-flex items-center gap-2 text-sm font-semibold text-muted transition-colors hover:text-gold"
        >
          <ArrowLeft
            size={18}
            strokeWidth={2}
            className="transition-transform duration-300 group-hover:-translate-x-1"
          />
          Назад в&nbsp;блог
        </Link>
      </div>

      {/* Read also */}
      {related.length > 0 && (
        <section className="mt-16 border-t border-muted/10 pt-section-header">
          <h2 className="mb-section-header font-heading text-section font-bold tracking-tight text-foreground">
            Читайте также
          </h2>
          <div className="grid grid-cols-1 gap-grid sm:grid-cols-2">
            {related.map((item) => (
              <BlogPostCard
                key={item.slug}
                post={item}
                variant="compact"
                headingLevel="h3"
                coverSizes="(max-width: 768px) 100vw, (max-width: 1280px) 50vw, 320px"
              />
            ))}
          </div>
        </section>
      )}
    </article>
  );
}
