"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { ArrowLeft, Check, ChevronsUpDown, ChevronUp, Copy, EyeOff, Monitor, Smartphone, Tablet } from "lucide-react";
import { cn } from "@/lib/utils";
import { LookDrawer } from "@/components/showcase/look/look-panel";
import { screens } from "@/components/showcase/screens-meta";
import { templates } from "@/components/showcase/templates-meta";
import { THEME_CSS_KEY } from "@/registry/fenix-ui/components/theme-script";
import { LIQUID_GLASS_EVENT } from "@/registry/fenix-ui/lib/liquid-glass";
import { DropdownMenu, DropdownMenuContent, DropdownMenuGroup, DropdownMenuLabel, DropdownMenuRadioGroup, DropdownMenuRadioItem, DropdownMenuSeparator, DropdownMenuTrigger } from "@/registry/fenix-ui/ui/dropdown-menu";

type PreviewPage = { label: string; href: string; group?: string; install?: string };

type PreviewCollection = { id: string; label: string; kind: "Sites" | "Apps" | "Pages"; exit: { label: string; href: string }; install: string; pages: ReadonlyArray<PreviewPage> };

const collections: ReadonlyArray<PreviewCollection> = [
  ...templates.map((template) => ({
    id: template.slug,
    label: template.title,
    kind: "Sites" as const,
    exit: { label: "Templates", href: "/templates" },
    install: `npx shadcn@latest add @fenix-ui/template-${template.slug}`,
    pages: template.pages.map((page) => ({ label: page.title, href: `/templates/${template.slug}${page.path === "/" ? "" : page.path}` })),
  })),
  {
    id: "screens",
    label: "App screens",
    kind: "Apps",
    exit: { label: "Templates", href: "/templates#screens" },
    install: "npx shadcn@latest add @fenix-ui/app-shell",
    pages: screens.map((screen) => ({ label: screen.title, href: `/templates/screens/${screen.slug}`, group: screen.group, install: `npx shadcn@latest add ${screen.blocks.map((block) => `@fenix-ui/${block}`).join(" ")}` })),
  },
  {
    id: "dashboard",
    label: "Dashboard",
    kind: "Apps",
    exit: { label: "Templates", href: "/templates#dashboard" },
    install: "npx shadcn@latest add @fenix-ui/app-shell @fenix-ui/dashboard-overview",
    pages: [{ label: "Overview", href: "/templates/dashboard" }],
  },
  {
    id: "pages",
    label: "Content pages",
    kind: "Pages",
    exit: { label: "Blocks", href: "/blocks/pages" },
    install: "npx shadcn@latest add @fenix-ui/article-page",
    pages: [
      { label: "Article", href: "/pages/article", install: "npx shadcn@latest add @fenix-ui/article-page" },
      { label: "Help center", href: "/pages/help", install: "npx shadcn@latest add @fenix-ui/help-center" },
      { label: "Integrations", href: "/pages/integrations", install: "npx shadcn@latest add @fenix-ui/integrations-directory" },
      { label: "Privacy policy", href: "/pages/privacy", install: "npx shadcn@latest add @fenix-ui/legal-page" },
      { label: "Coming soon", href: "/pages/coming-soon", install: "npx shadcn@latest add @fenix-ui/coming-soon" },
    ],
  },
];

const kinds = ["Sites", "Apps", "Pages"] as const;

type Device = "desktop" | "tablet" | "mobile";

const devices: ReadonlyArray<{ id: Device; label: string; icon: ReactNode; width: number; height: number }> = [
  { id: "desktop", label: "Desktop", icon: <Monitor />, width: 0, height: 0 },
  { id: "tablet", label: "Tablet", icon: <Tablet />, width: 820, height: 1180 },
  { id: "mobile", label: "Phone", icon: <Smartphone />, width: 390, height: 844 },
];

function locate(pathname: string) {
  for (const collection of collections) {
    const page = collection.pages.find((item) => item.href === pathname);
    if (page) return { collection, page };
  }
  return null;
}

function groupsOf(pages: ReadonlyArray<PreviewPage>) {
  const map = new Map<string, Array<PreviewPage>>();
  pages.forEach((page) => map.set(page.group ?? "", [...(map.get(page.group ?? "") ?? []), page]));
  return [...map.entries()];
}

const controlClass = "inline-flex h-9 min-w-0 items-center gap-1.5 rounded-full px-3 text-footnote font-medium outline-none transition-colors hover:bg-accent focus-visible:ring-3 focus-visible:ring-ring/50";

function useIsEmbedded() {
  const [embedded, setEmbedded] = useState(true);
  useEffect(() => setEmbedded(window.self !== window.top), []);
  return embedded;
}

function DeviceFrame({ device, src, onNavigate }: { device: (typeof devices)[number]; src: string; onNavigate: (path: string) => void }) {
  const ref = useRef<HTMLIFrameElement>(null);
  const [scale, setScale] = useState(1);

  useEffect(() => {
    const fit = () => setScale(Math.min(1, (window.innerHeight - 136) / device.height, (window.innerWidth - 32) / device.width));
    fit();
    window.addEventListener("resize", fit);
    return () => window.removeEventListener("resize", fit);
  }, [device]);

  useEffect(() => {
    const reload = () => ref.current?.contentWindow?.location.reload();
    const onStorage = (event: StorageEvent) => {
      if (event.key === THEME_CSS_KEY || event.key === "theme") reload();
    };
    window.addEventListener(LIQUID_GLASS_EVENT, reload);
    window.addEventListener("fenix-theme-change", reload);
    window.addEventListener("storage", onStorage);
    return () => {
      window.removeEventListener(LIQUID_GLASS_EVENT, reload);
      window.removeEventListener("fenix-theme-change", reload);
      window.removeEventListener("storage", onStorage);
    };
  }, []);

  useEffect(() => {
    const root = document.documentElement;
    const previous = root.style.overflow;
    root.style.overflow = "hidden";
    return () => {
      root.style.overflow = previous;
    };
  }, []);

  return (
    <div className="fixed inset-0 z-[calc(var(--fenix-z-toast)-1)] flex items-start justify-center overflow-hidden bg-fenix-gray-3/95 pt-[max(1.5rem,env(safe-area-inset-top))] backdrop-blur-sm">
      <div style={{ width: device.width * scale, height: device.height * scale }}>
        <iframe
          ref={ref}
          src={src}
          title={`${device.label} preview`}
          onLoad={() => {
            const path = ref.current?.contentWindow?.location.pathname;
            if (path && path !== src) onNavigate(path);
          }}
          className="origin-top-left rounded-[2rem] border-[6px] border-fenix-gray-12 bg-background shadow-2xl"
          style={{ width: device.width, height: device.height, transform: `scale(${scale})` }}
        />
      </div>
    </div>
  );
}

export function PreviewBar() {
  const pathname = usePathname();
  const router = useRouter();
  const embedded = useIsEmbedded();
  const [device, setDevice] = useState<Device>("desktop");
  const [hidden, setHidden] = useState(false);
  const [copied, setCopied] = useState(false);
  const current = locate(pathname);

  if (embedded || !current) return null;
  const { collection, page } = current;
  const install = page.install ?? collection.install;
  const frame = devices.find((item) => item.id === device);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(install);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1500);
    } catch {
      setCopied(false);
    }
  };

  if (hidden) {
    return (
      <button type="button" onClick={() => setHidden(false)} aria-label="Show preview toolbar" data-material="frosted-thick" className="fixed bottom-[calc(4.5rem+max(0.5rem,env(safe-area-inset-bottom)))] left-1/2 z-[var(--fenix-z-toast)] inline-flex size-10 -translate-x-1/2 items-center justify-center rounded-full shadow-lg outline-none focus-visible:ring-3 focus-visible:ring-ring/50 md:bottom-[max(1rem,env(safe-area-inset-bottom))]">
        <ChevronUp className="size-4" aria-hidden="true" />
      </button>
    );
  }

  return (
    <>
      {frame && frame.id !== "desktop" && <DeviceFrame device={frame} src={pathname} onNavigate={(path) => router.replace(path)} />}
      <div role="toolbar" aria-label="Preview" data-material="frosted-thick" className="fixed bottom-[calc(4.5rem+max(0.5rem,env(safe-area-inset-bottom)))] left-1/2 z-[var(--fenix-z-toast)] flex max-w-[calc(100vw-1rem-2*max(env(safe-area-inset-left),env(safe-area-inset-right)))] -translate-x-1/2 items-center gap-0.5 rounded-full p-1 shadow-lg md:bottom-[max(1rem,env(safe-area-inset-bottom))]">
        <Link href={collection.exit.href} aria-label={`Back to ${collection.exit.label}`} title={`Back to ${collection.exit.label}`} className={cn(controlClass, "px-2.5")}>
          <ArrowLeft className="size-4 shrink-0" aria-hidden="true" />
          <span className="hidden lg:inline">{collection.exit.label}</span>
        </Link>
        <span aria-hidden="true" className="mx-0.5 h-5 w-px shrink-0 bg-border" />
        <DropdownMenu>
          <DropdownMenuTrigger aria-label="Choose a template" className={cn(controlClass, "max-w-36 sm:max-w-none")}>
            <span className="truncate">{collection.label}</span>
            <ChevronsUpDown className="size-3.5 shrink-0 text-muted-foreground" aria-hidden="true" />
          </DropdownMenuTrigger>
          <DropdownMenuContent side="top" align="start" className="max-h-[min(30rem,70dvh)] overflow-y-auto">
            <DropdownMenuRadioGroup value={collection.id} onValueChange={(value: string) => {
              const target = collections.find((item) => item.id === value);
              if (target?.pages[0]) router.push(target.pages[0].href);
            }}>
              {kinds.map((kind, index) => (
                <DropdownMenuGroup key={kind}>
                  {index > 0 && <DropdownMenuSeparator />}
                  <DropdownMenuLabel>{kind}</DropdownMenuLabel>
                  {collections
                    .filter((item) => item.kind === kind)
                    .map((item) => (
                      <DropdownMenuRadioItem key={item.id} value={item.id}>
                        {item.label}
                      </DropdownMenuRadioItem>
                    ))}
                </DropdownMenuGroup>
              ))}
            </DropdownMenuRadioGroup>
          </DropdownMenuContent>
        </DropdownMenu>
        {collection.pages.length > 1 && (
          <DropdownMenu>
            <DropdownMenuTrigger aria-label="Choose a page" className={cn(controlClass, "max-w-36 text-muted-foreground sm:max-w-none")}>
              <span className="truncate">{page.label}</span>
              <ChevronsUpDown className="size-3.5 shrink-0" aria-hidden="true" />
            </DropdownMenuTrigger>
            <DropdownMenuContent side="top" align="start" className="max-h-[min(30rem,70dvh)] overflow-y-auto">
              <DropdownMenuRadioGroup value={page.href} onValueChange={(value: string) => router.push(value)}>
                {groupsOf(collection.pages).map(([group, pages], index) => (
                  <DropdownMenuGroup key={group || index}>
                    {index > 0 && <DropdownMenuSeparator />}
                    {group && <DropdownMenuLabel>{group}</DropdownMenuLabel>}
                    {pages.map((item) => (
                      <DropdownMenuRadioItem key={item.href} value={item.href}>
                        {item.label}
                      </DropdownMenuRadioItem>
                    ))}
                  </DropdownMenuGroup>
                ))}
              </DropdownMenuRadioGroup>
            </DropdownMenuContent>
          </DropdownMenu>
        )}
        <span aria-hidden="true" className="mx-0.5 hidden h-5 w-px shrink-0 bg-border md:block" />
        <div role="radiogroup" aria-label="Device" className="hidden items-center md:flex">
          {devices.map((item) => (
            <button key={item.id} type="button" role="radio" aria-checked={device === item.id} aria-label={item.label} title={item.label} onClick={() => setDevice(item.id)} className={cn(controlClass, "px-2.5 aria-checked:bg-accent [&_svg]:size-4")}>
              {item.icon}
            </button>
          ))}
        </div>
        <span aria-hidden="true" className="mx-0.5 h-5 w-px shrink-0 bg-border" />
        <LookDrawer className="rounded-full" />
        <button type="button" onClick={() => void copy()} aria-label="Copy install command" title={install} className={cn(controlClass, "hidden px-2.5 sm:inline-flex")}>
          {copied ? <Check className="size-4 text-success-text" aria-hidden="true" /> : <Copy className="size-4" aria-hidden="true" />}
          <span className="hidden xl:inline">{copied ? "Copied" : "Install"}</span>
        </button>
        <button type="button" onClick={() => setHidden(true)} aria-label="Hide preview toolbar" title="Hide toolbar" className={cn(controlClass, "px-2.5")}>
          <EyeOff className="size-4" aria-hidden="true" />
        </button>
      </div>
    </>
  );
}
