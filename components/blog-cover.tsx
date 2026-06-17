import Image from "next/image";
import type { BlogPost } from "@/lib/blog-posts";

type BlogCoverProps = {
  post: Pick<BlogPost, "coverImage" | "imageAlt" | "gradient">;
  className?: string;
  sizes?: string;
  priority?: boolean;
};

export function BlogCover({
  post,
  className = "",
  sizes = "(max-width: 768px) 100vw, (max-width: 1280px) 50vw, (max-width: 1536px) 33vw, 400px",
  priority = false,
}: BlogCoverProps) {
  return (
    <div
      className={`relative aspect-video w-full overflow-hidden bg-linear-to-br ${post.gradient} ${className}`}
    >
      <Image
        src={post.coverImage}
        alt={post.imageAlt}
        fill
        sizes={sizes}
        priority={priority}
        className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-linear-to-t from-background/25 via-transparent to-transparent"
      />
    </div>
  );
}
