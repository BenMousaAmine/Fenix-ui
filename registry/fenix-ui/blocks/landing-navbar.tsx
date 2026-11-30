"use client";

import type { LucideIcon } from "lucide-react";
import { BarChart3, BookOpen, CreditCard, LifeBuoy, Newspaper, Sparkles, Workflow, Zap } from "lucide-react";
import { cn } from "@/lib/utils";
import { buttonVariants } from "@/registry/fenix-ui/ui/button";
import { Navbar, NavbarActions, NavbarBrand, NavbarContent, NavbarLink, NavbarLinks, NavbarMobileMenu } from "@/registry/fenix-ui/ui/navbar";
import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
} from "@/registry/fenix-ui/ui/navigation-menu";

type MenuEntry = { title: string; text: string; href: string; icon: LucideIcon };

type NavEntry = { label: string; href: string; items?: ReadonlyArray<MenuEntry> };

type LandingNavbarProps = {
  brand?: string;
  links?: ReadonlyArray<NavEntry>;
  signIn?: { label: string; href: string };
  cta?: { label: string; href: string };
  material?: "frosted" | "liquid";
  position?: "sticky" | "relative";
  className?: string;
};

const defaultLinks: ReadonlyArray<NavEntry> = [
  {
    label: "Product",
    href: "#",
    items: [
      { title: "Analytics", text: "Real-time KPIs and reports", href: "#", icon: BarChart3 },
      { title: "Automations", text: "Workflows without writing code", href: "#", icon: Workflow },
      { title: "Payments", text: "Payments, refunds and invoices", href: "#", icon: CreditCard },
      { title: "AI assistant", text: "Answers from your data", href: "#", icon: Sparkles },
    ],
  },
  {
    label: "Resources",
    href: "#",
    items: [
      { title: "Documentation", text: "Guides and API reference", href: "#", icon: BookOpen },
      { title: "Blog", text: "Stories and news from the team", href: "#", icon: Newspaper },
      { title: "Changelog", text: "What shipped this week", href: "#", icon: Zap },
      { title: "Support", text: "Talk to a human", href: "#", icon: LifeBuoy },
    ],
  },
  { label: "Customers", href: "#" },
  { label: "Pricing", href: "#" },
];

function LandingNavbar({
  brand = "Fenix",
  links = defaultLinks,
  signIn = { label: "Sign in", href: "#" },
  cta = { label: "Get started for free", href: "#" },
  material = "frosted",
  position = "sticky",
  className,
}: LandingNavbarProps) {
  return (
    <Navbar material={material} hideOnScroll={position === "sticky"} className={cn(position === "relative" && "relative top-auto", className)}>
      <NavbarContent>
        <NavbarBrand href="#">
          <span className="flex size-7 items-center justify-center rounded-lg bg-primary text-primary-foreground">
            <Zap className="size-4" />
          </span>
          {brand}
        </NavbarBrand>
        <NavbarLinks>
          <NavigationMenu>
            <NavigationMenuList>
              {links.map((link) =>
                link.items ? (
                  <NavigationMenuItem key={link.label}>
                    <NavigationMenuTrigger>{link.label}</NavigationMenuTrigger>
                    <NavigationMenuContent>
                      <ul className="grid w-[34rem] max-w-[calc(100vw-2rem)] grid-cols-2 gap-1">
                        {link.items.map((item) => (
                          <li key={item.title}>
                            <NavigationMenuLink href={item.href}>
                              <span className="flex size-9 shrink-0 items-center justify-center rounded-lg bg-fenix-blue-3 text-fenix-blue-11">
                                <item.icon />
                              </span>
                              <span className="flex flex-col">
                                <span className="font-medium">{item.title}</span>
                                <span className="text-footnote text-muted-foreground">{item.text}</span>
                              </span>
                            </NavigationMenuLink>
                          </li>
                        ))}
                      </ul>
                    </NavigationMenuContent>
                  </NavigationMenuItem>
                ) : (
                  <NavigationMenuItem key={link.label}>
                    <NavbarLink href={link.href}>{link.label}</NavbarLink>
                  </NavigationMenuItem>
                ),
              )}
            </NavigationMenuList>
          </NavigationMenu>
        </NavbarLinks>
        <NavbarActions>
          <a href={signIn.href} className={cn(buttonVariants({ variant: "ghost", size: "sm" }), "hidden sm:inline-flex")}>
            {signIn.label}
          </a>
          <a href={cta.href} className={buttonVariants({ size: "sm" })}>
            {cta.label}
          </a>
          <NavbarMobileMenu>
            {links.flatMap((link) => (link.items ? link.items.map((item) => ({ label: item.title, href: item.href })) : [{ label: link.label, href: link.href }])).map((entry) => (
              <a key={entry.label} href={entry.href}>
                {entry.label}
              </a>
            ))}
            <a href={signIn.href}>{signIn.label}</a>
          </NavbarMobileMenu>
        </NavbarActions>
      </NavbarContent>
    </Navbar>
  );
}

export { LandingNavbar };
