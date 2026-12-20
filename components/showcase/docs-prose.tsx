import type { ReactNode } from "react";
import Link from "next/link";
import { CodeBlock } from "@/components/showcase/copy";

type DocSectionInfo = { id: string; title: string };

function DocTitle({ title, children }: { title: string; children: ReactNode }) {
  return (
    <header>
      <h1 className="text-balance text-[clamp(2.25rem,5cqw,3rem)] font-semibold leading-[1.06] tracking-[-0.03em]">{title}</h1>
      <p className="mt-4 max-w-[60ch] text-pretty text-body-lg text-muted-foreground">{children}</p>
    </header>
  );
}

function DocSection({ id, title, children }: DocSectionInfo & { children: ReactNode }) {
  return (
    <section id={id} aria-labelledby={`${id}-title`} className="mt-12 flex flex-col gap-4 text-body [&>p]:max-w-[68ch] [&>ul]:max-w-[68ch]">
      <h2 id={`${id}-title`} className="text-title">
        {title}
      </h2>
      {children}
    </section>
  );
}

function InlineCode({ children }: { children: ReactNode }) {
  return <code className="rounded-md bg-muted px-1.5 py-0.5 font-mono text-[0.875em]">{children}</code>;
}

function TextLink({ href, children }: { href: string; children: ReactNode }) {
  return (
    <Link href={href} className="font-medium underline underline-offset-4 outline-none hover:text-info-text focus-visible:ring-3 focus-visible:ring-ring/50">
      {children}
    </Link>
  );
}

function Bullets({ items }: { items: ReadonlyArray<ReactNode> }) {
  return (
    <ul className="flex list-disc flex-col gap-2 pl-5 marker:text-muted-foreground">
      {items.map((item, index) => (
        <li key={index}>{item}</li>
      ))}
    </ul>
  );
}

function Steps({ children }: { children: ReactNode }) {
  return (
    <div className="pl-4 pt-2">
      <ol className="flex flex-col [counter-reset:step]">{children}</ol>
    </div>
  );
}

function Step({ title, code, label, children }: { title: string; code?: string; label?: string; children?: ReactNode }) {
  return (
    <li className="relative flex min-w-0 flex-col gap-3 border-l border-border pb-9 pl-8 [counter-increment:step] before:absolute before:-left-4 before:flex before:size-8 before:items-center before:justify-center before:rounded-full before:border before:border-border before:bg-card before:text-footnote before:font-semibold before:tabular-nums before:content-[counter(step)] last:border-transparent last:pb-0">
      <h3 className="pt-1 text-body font-semibold">{title}</h3>
      {children && <div className="max-w-[64ch] text-body text-muted-foreground [&_code]:text-foreground">{children}</div>}
      {code && <CodeBlock code={code} label={label} />}
    </li>
  );
}

type FactRow = { id: string; name: ReactNode; text: ReactNode };

function Facts({ head, rows }: { head: readonly [string, string]; rows: ReadonlyArray<FactRow> }) {
  return (
    <div className="overflow-x-auto">
      <table className="w-full text-left text-body-sm">
        <thead>
          <tr className="border-b border-border text-footnote text-muted-foreground">
            <th scope="col" className="w-2/5 py-2 pr-6 font-medium">
              {head[0]}
            </th>
            <th scope="col" className="py-2 font-medium">
              {head[1]}
            </th>
          </tr>
        </thead>
        <tbody>
          {rows.map((row) => (
            <tr key={row.id} className="border-b border-border align-top">
              <th scope="row" className="py-3 pr-6 font-medium">
                {row.name}
              </th>
              <td className="py-3 text-muted-foreground">{row.text}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export { Bullets, DocSection, DocTitle, Facts, InlineCode, Step, Steps, TextLink };
export type { DocSectionInfo };
