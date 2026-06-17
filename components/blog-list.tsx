"use client";

import { useState } from "react";
import { BlogPostCard } from "@/components/blog-post-card";
import { BLOG_CATEGORIES, type BlogPost } from "@/lib/blog-posts";

export function BlogList({ posts }: { posts: BlogPost[] }) {
  const [active, setActive] = useState<(typeof BLOG_CATEGORIES)[number]>("Все");

  const filtered =
    active === "Все" ? posts : posts.filter((p) => p.category === active);

  return (
    <>
      <div className="no-scrollbar -mx-4 mb-section-header flex gap-3 overflow-x-auto px-4 sm:mx-0 sm:px-0">
        {BLOG_CATEGORIES.map((category) => {
          const isActive = category === active;
          return (
            <button
              key={category}
              type="button"
              onClick={() => setActive(category)}
              className={
                isActive
                  ? "btn-gold shrink-0 rounded-full px-5 py-2 text-sm"
                  : "glass shrink-0 rounded-full px-5 py-2 text-sm font-medium text-muted transition-colors hover:text-gold"
              }
            >
              {category}
            </button>
          );
        })}
      </div>

      <div className="grid grid-cols-1 gap-grid md:grid-cols-2 lg:grid-cols-3">
        {filtered.map((post) => (
          <BlogPostCard key={post.slug} post={post} />
        ))}
      </div>
    </>
  );
}
