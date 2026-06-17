import Link from "next/link";
import { Eyebrow } from "@/components/eyebrow";
import { Clock } from "lucide-react";
import { BlogCover } from "@/components/blog-cover";
import type { BlogPost } from "@/lib/blog-posts";
import { GLASS_CARD_CLASS } from "@/lib/ui-classes";

type BlogPostCardProps = {
  post: BlogPost;
  variant?: "full" | "compact";
  headingLevel?: "h2" | "h3";
  coverSizes?: string;
  className?: string;
};

export function BlogPostCard({
  post,
  variant = "full",
  headingLevel = "h2",
  coverSizes,
  className = "",
}: BlogPostCardProps) {
  const Heading = headingLevel;

  return (
    <article
      className={`${GLASS_CARD_CLASS} group flex h-full flex-col overflow-hidden ${className}`}
    >
      <Link href={`/blog/${post.slug}`} className="flex h-full flex-col">
        <div className="p-3 pb-0">
          <BlogCover
            post={post}
            className="rounded-3xl bg-card"
            sizes={coverSizes}
          />
        </div>

        <div
          className={
            variant === "full"
              ? "flex flex-1 flex-col gap-3 p-6"
              : "flex flex-1 flex-col gap-2 p-5"
          }
        >
          <Eyebrow semibold>{post.category}</Eyebrow>

          <Heading
            className="font-heading text-card-title font-bold leading-snug tracking-tight text-foreground transition-colors group-hover:text-gold"
          >
            {post.title}
          </Heading>

          {variant === "full" && (
            <>
              <p className="text-sm leading-relaxed text-muted">{post.excerpt}</p>
              <div className="mt-auto flex items-center gap-3 pt-2 text-xs text-muted">
                <time dateTime={post.dateTime}>{post.date}</time>
                <span aria-hidden="true">·</span>
                <span className="inline-flex items-center gap-1">
                  <Clock size={13} strokeWidth={2} />
                  {post.readTime}
                </span>
              </div>
            </>
          )}
        </div>
      </Link>
    </article>
  );
}
