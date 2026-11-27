"use client";

import { createContext, useCallback, useContext, type ComponentProps, type MouseEvent, type ReactNode } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";

const TemplateBaseContext = createContext("");

function join(base: string, path: string): string {
  if (/^(https?:|mailto:|tel:|#)/.test(path)) return path;
  const clean = path === "/" || path === "" ? "" : path.startsWith("/") ? path : `/${path}`;
  return `${base}${clean}` || "/";
}

function TemplateBase({ base, children }: { base: string; children: ReactNode }) {
  const router = useRouter();
  const onClickCapture = (event: MouseEvent<HTMLDivElement>) => {
    if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    const anchor = (event.target as HTMLElement).closest("a[href]");
    if (!(anchor instanceof HTMLAnchorElement) || anchor.target === "_blank" || anchor.hasAttribute("download")) return;
    const href = anchor.getAttribute("href") ?? "";
    if (!href.startsWith(`${base}/`) && href !== base) return;
    event.preventDefault();
    router.push(href);
  };
  return (
    <TemplateBaseContext.Provider value={base}>
      <div data-slot="template-base" className="contents" onClickCapture={onClickCapture}>
        {children}
      </div>
    </TemplateBaseContext.Provider>
  );
}

function useTemplateHref() {
  const base = useContext(TemplateBaseContext);
  return useCallback((path: string) => join(base, path), [base]);
}

function useTemplatePath(): string {
  const base = useContext(TemplateBaseContext);
  const pathname = usePathname() ?? "/";
  const rest = base && pathname.startsWith(base) ? pathname.slice(base.length) : pathname;
  return rest === "" ? "/" : rest;
}

type TemplateLinkProps = Omit<ComponentProps<typeof Link>, "href"> & { href: string };

function TemplateLink({ href, ...props }: TemplateLinkProps) {
  const to = useTemplateHref();
  return <Link href={to(href)} {...props} />;
}

export { TemplateBase, TemplateLink, useTemplateHref, useTemplatePath };
