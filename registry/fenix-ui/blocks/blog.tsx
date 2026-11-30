import { ArrowRight } from "lucide-react";
import { cn } from "@/lib/utils";
import { BlockContainer, SectionHeading } from "@/registry/fenix-ui/blocks/section-heading";
import { Badge } from "@/registry/fenix-ui/ui/badge";
import { buttonVariants } from "@/registry/fenix-ui/ui/button";

type Post = { slug: string; title: string; excerpt: string; category: string; date: string; dateTime: string; author: string; minutes: number; hue: number };

type BlogProps = {
  eyebrow?: string;
  title?: string;
  description?: string;
  posts?: ReadonlyArray<Post>;
  allHref?: string;
  postHref?: (post: Post) => string;
  className?: string;
};

const defaultPosts: ReadonlyArray<Post> = [
  { slug: "a", title: "Why we rewrote our table engine", excerpt: "How we went from 2 seconds to 80 milliseconds on a million rows, and what we learned.", category: "Engineering", date: "November 18, 2026", dateTime: "2026-11-18", author: "Claire Robinson", minutes: 9, hue: 262 },
  { slug: "b", title: "Five automations every store should turn on", excerpt: "From inventory to dormant customers, the workflows that save the most time.", category: "Guides", date: "November 11, 2026", dateTime: "2026-11-11", author: "Luke Foster", minutes: 6, hue: 30 },
  { slug: "c", title: "The new mobile app design", excerpt: "Glass materials, more natural gestures and half the taps for frequent actions.", category: "Design", date: "November 4, 2026", dateTime: "2026-11-04", author: "Sarah Collins", minutes: 5, hue: 320 },
  { slug: "d", title: "How Lumen opened three stores in a year", excerpt: "The story of a company that grew without growing its admin work.", category: "Customers", date: "October 28, 2026", dateTime: "2026-10-28", author: "Emma Carter", minutes: 7, hue: 160 },
];

function Cover({ hue, className }: { hue: number; className?: string }) {
  return <div aria-hidden="true" className={cn("rounded-2xl", className)} style={{ background: `radial-gradient(80% 90% at 20% 10%, oklch(0.82 0.12 ${hue}), transparent), radial-gradient(70% 80% at 90% 90%, oklch(0.55 0.17 ${hue + 50}), transparent), oklch(0.65 0.14 ${hue + 20})` }} />;
}

function Blog({
  eyebrow = "Blog",
  title = "Stories from our team and customers",
  description = "Guides, behind the scenes and real-world case studies.",
  posts = defaultPosts,
  allHref = "#",
  postHref = (post) => `#${post.slug}`,
  className,
}: BlogProps) {
  const [featured, ...rest] = posts;
  return (
    <section data-slot="blog" className={cn("py-20 sm:py-28", className)}>
      <BlockContainer>
        <div className="flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-end">
          <SectionHeading eyebrow={eyebrow} title={title} description={description} align="start" />
          <a href={allHref} className={buttonVariants({ variant: "outline" })}>
            All articles
            <ArrowRight />
          </a>
        </div>
        {featured && (
          <a href={postHref(featured)} className="group/post mt-12 grid gap-6 rounded-3xl outline-none focus-visible:ring-3 focus-visible:ring-ring/50 md:grid-cols-2 md:items-center">
            <Cover hue={featured.hue} className="aspect-[16/10] transition-transform duration-[var(--fenix-duration-smooth)] ease-spring group-hover/post:scale-[1.01] motion-reduce:transform-none" />
            <div className="flex flex-col gap-3">
              <div className="flex items-center gap-2 text-footnote text-muted-foreground">
                <Badge variant="soft" size="sm">
                  {featured.category}
                </Badge>
                <time dateTime={featured.dateTime}>{featured.date}</time>
              </div>
              <h3 className="text-title-lg text-balance group-hover/post:underline group-hover/post:underline-offset-4">{featured.title}</h3>
              <p className="text-body text-muted-foreground">{featured.excerpt}</p>
              <p className="text-footnote text-muted-foreground">
                {featured.author} · {featured.minutes} min read
              </p>
            </div>
          </a>
        )}
        <div className="mt-12 grid gap-8 border-t border-border pt-12 md:grid-cols-3">
          {rest.map((post) => (
            <a key={post.slug} href={postHref(post)} className="group/post flex flex-col gap-3 rounded-2xl outline-none focus-visible:ring-3 focus-visible:ring-ring/50">
              <Cover hue={post.hue} className="aspect-[16/10]" />
              <div className="mt-1 flex items-center gap-2 text-footnote text-muted-foreground">
                <span className="font-medium text-foreground">{post.category}</span>
                <span aria-hidden="true">·</span>
                <time dateTime={post.dateTime}>{post.date}</time>
              </div>
              <h3 className="text-title-sm text-pretty group-hover/post:underline group-hover/post:underline-offset-4">{post.title}</h3>
              <p className="line-clamp-2 text-body-sm text-muted-foreground">{post.excerpt}</p>
            </a>
          ))}
        </div>
      </BlockContainer>
    </section>
  );
}

export { Blog };
