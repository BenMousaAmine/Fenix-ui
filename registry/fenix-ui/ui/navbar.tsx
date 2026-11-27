"use client";

import { useEffect, useState, type ComponentProps, type ReactNode } from "react";
import { mergeProps } from "@base-ui/react/merge-props";
import { useRender } from "@base-ui/react/use-render";
import { Menu } from "lucide-react";
import { cn } from "@/lib/utils";
import { Button } from "@/registry/fenix-ui/ui/button";
import { Drawer, DrawerContent, DrawerDescription, DrawerTitle, DrawerTrigger } from "@/registry/fenix-ui/ui/drawer";

type NavbarProps = ComponentProps<"header"> & {
  hideOnScroll?: boolean;
  material?: "frosted" | "liquid";
  alwaysMaterial?: boolean;
};

function Navbar({ className, hideOnScroll = true, material = "frosted", alwaysMaterial = false, ...props }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);

  useEffect(() => {
    let last = window.scrollY;
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 8);
      if (hideOnScroll) setHidden(y > last && y > 160);
      last = y;
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [hideOnScroll]);

  const active = alwaysMaterial || scrolled;

  return (
    <header
      data-slot="navbar"
      data-scrolled={scrolled || undefined}
      data-hidden={hidden || undefined}
      data-material={active ? (material === "liquid" ? "liquid-regular" : "frosted-regular") : undefined}
      data-refraction={active && material === "liquid" ? "auto" : undefined}
      className={cn(
        "sticky top-0 z-[var(--fenix-z-sticky)] w-full rounded-none border-x-0 border-t-0 shadow-none transition-[translate,background-color,border-color] duration-[var(--fenix-duration-smooth)] ease-spring data-hidden:-translate-y-full motion-reduce:data-hidden:translate-y-0",
        className,
      )}
      {...props}
    />
  );
}

function NavbarContent({ className, ...props }: ComponentProps<"div">) {
  return <div data-slot="navbar-content" className={cn("mx-auto flex h-14 max-w-content items-center gap-6 px-[var(--fenix-gutter)]", className)} {...props} />;
}

function NavbarBrand({ className, render, ...props }: useRender.ComponentProps<"a">) {
  return useRender({
    defaultTagName: "a",
    render,
    props: mergeProps<"a">({ className: cn("flex shrink-0 items-center gap-2 rounded-md font-semibold tracking-tight outline-none focus-visible:ring-3 focus-visible:ring-ring/50", className) }, props),
  });
}

function NavbarLinks({ className, ...props }: ComponentProps<"nav">) {
  return <nav data-slot="navbar-links" className={cn("hidden items-center gap-1 md:flex", className)} {...props} />;
}

type NavbarLinkProps = useRender.ComponentProps<"a"> & {
  isActive?: boolean;
};

function NavbarLink({ className, render, isActive = false, ...props }: NavbarLinkProps) {
  return useRender({
    defaultTagName: "a",
    render,
    props: mergeProps<"a">(
      {
        className: cn(
          "rounded-lg px-3 py-1.5 text-body-sm text-muted-foreground outline-none transition-colors duration-150 hover:text-foreground focus-visible:ring-3 focus-visible:ring-ring/50 aria-[current=page]:text-foreground",
          className,
        ),
        "aria-current": isActive ? "page" : undefined,
      } as ComponentProps<"a">,
      props,
    ),
  });
}

function NavbarActions({ className, ...props }: ComponentProps<"div">) {
  return <div data-slot="navbar-actions" className={cn("ml-auto flex items-center gap-2", className)} {...props} />;
}

type NavbarMobileMenuProps = {
  children: ReactNode;
  label?: string;
  className?: string;
};

function NavbarMobileMenu({ children, label = "Apri il menu", className }: NavbarMobileMenuProps) {
  return (
    <Drawer swipeDirection="up" showSwipeHandle>
      <DrawerTrigger render={<Button variant="ghost" size="icon-sm" aria-label={label} className={cn("md:hidden", className)} />}>
        <Menu />
      </DrawerTrigger>
      <DrawerContent className="pb-2">
        <DrawerTitle className="sr-only">Menu</DrawerTitle>
        <DrawerDescription className="sr-only">Link principali del sito</DrawerDescription>
        <nav className="flex flex-col gap-1 p-4 text-title-sm [&_a]:rounded-xl [&_a]:px-3 [&_a]:py-2.5 [&_a:hover]:bg-accent">{children}</nav>
      </DrawerContent>
    </Drawer>
  );
}

export { Navbar, NavbarActions, NavbarBrand, NavbarContent, NavbarLink, NavbarLinks, NavbarMobileMenu };
