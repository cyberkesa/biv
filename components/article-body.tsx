import type { ArticleBlock } from "@/lib/blog-articles";
import { getArticleContent } from "@/lib/blog-articles";
import type { BlogPost } from "@/lib/blog-posts";

function Block({ block }: { block: ArticleBlock }) {
  switch (block.type) {
    case "p":
      return <p>{block.text}</p>;
    case "h2":
      return (
        <h2 className="mt-4 font-heading text-section font-bold tracking-tight text-liquid-gold">
          {block.text}
        </h2>
      );
    case "h3":
      return (
        <h3 className="mt-4 font-heading text-card-title font-semibold tracking-tight text-gold">
          {block.text}
        </h3>
      );
    case "ul":
      return (
        <ul className="flex flex-col gap-2 pl-5 marker:text-gold [&>li]:list-disc">
          {block.items.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      );
    case "blockquote":
      return (
        <blockquote className="glass rounded-4xl border-l-2 border-gold px-6 py-4 text-foreground/80 italic">
          {block.text}
        </blockquote>
      );
  }
}

export function ArticleBody({ post }: { post: BlogPost }) {
  const blocks = getArticleContent(post.slug);

  return (
    <div className="mt-10 flex flex-col gap-6 text-base leading-relaxed text-foreground/85">
      <p className="text-lead text-muted">{post.excerpt}</p>
      {blocks.map((block, index) => (
        <Block key={`${post.slug}-${index}`} block={block} />
      ))}
    </div>
  );
}
