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
  { slug: "a", title: "Perché abbiamo riscritto il motore delle tabelle", excerpt: "Come siamo passati da 2 secondi a 80 millisecondi su un milione di righe, e cosa abbiamo imparato.", category: "Ingegneria", date: "18 novembre 2026", dateTime: "2026-11-18", author: "Chiara Romano", minutes: 9, hue: 262 },
  { slug: "b", title: "Cinque automazioni che ogni negozio dovrebbe attivare", excerpt: "Dalle scorte ai clienti dormienti, i flussi che fanno risparmiare più tempo.", category: "Guide", date: "11 novembre 2026", dateTime: "2026-11-11", author: "Luca Ferri", minutes: 6, hue: 30 },
  { slug: "c", title: "Il nuovo design dell'app mobile", excerpt: "Materiali in vetro, gesti più naturali e metà dei tocchi per le azioni frequenti.", category: "Design", date: "4 novembre 2026", dateTime: "2026-11-04", author: "Sara Conti", minutes: 5, hue: 320 },
  { slug: "d", title: "Come Lumen ha aperto tre negozi in un anno", excerpt: "Il caso di un'azienda che è cresciuta senza aumentare l'amministrazione.", category: "Clienti", date: "28 ottobre 2026", dateTime: "2026-10-28", author: "Giulia Rinaldi", minutes: 7, hue: 160 },
];

function Cover({ hue, className }: { hue: number; className?: string }) {
  return <div aria-hidden="true" className={cn("rounded-2xl", className)} style={{ background: `radial-gradient(80% 90% at 20% 10%, oklch(0.82 0.12 ${hue}), transparent), radial-gradient(70% 80% at 90% 90%, oklch(0.55 0.17 ${hue + 50}), transparent), oklch(0.65 0.14 ${hue + 20})` }} />;
}

function Blog({
  eyebrow = "Blog",
  title = "Storie dal team e dai clienti",
  description = "Guide, dietro le quinte e casi reali.",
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
            Tutti gli articoli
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
                {featured.author} · {featured.minutes} min di lettura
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
