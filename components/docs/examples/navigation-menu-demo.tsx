"use client";

import { FileText, Inbox, Link2, Share2 } from "lucide-react";
import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
  navigationMenuTriggerStyle,
} from "@/registry/fenix-ui/ui/navigation-menu";

const products = [
  { title: "Dashboard", text: "Real-time KPIs and charts", icon: FileText },
  { title: "Payments", text: "Collections, refunds and invoices", icon: Inbox },
  { title: "Automations", text: "Workflows without writing code", icon: Share2 },
  { title: "Integrations", text: "Over 80 connected apps", icon: Link2 },
];

export default function NavigationMenuDemo() {
  return (
    <NavigationMenu>
      <NavigationMenuList>
        <NavigationMenuItem>
          <NavigationMenuTrigger>Product</NavigationMenuTrigger>
          <NavigationMenuContent>
            <ul className="grid w-[32rem] max-w-[calc(100vw-2rem)] gap-1 sm:grid-cols-2">
              {products.map((item) => (
                <li key={item.title}>
                  <NavigationMenuLink href="#">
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
        <NavigationMenuItem>
          <NavigationMenuTrigger>Resources</NavigationMenuTrigger>
          <NavigationMenuContent>
            <ul className="grid w-64 gap-1">
              {["Documentation", "Guides", "Changelog", "Community"].map((title) => (
                <li key={title}>
                  <NavigationMenuLink href="#">
                    <span className="font-medium">{title}</span>
                  </NavigationMenuLink>
                </li>
              ))}
            </ul>
          </NavigationMenuContent>
        </NavigationMenuItem>
        <NavigationMenuItem>
          <NavigationMenuLink href="#" className={navigationMenuTriggerStyle()}>
            Pricing
          </NavigationMenuLink>
        </NavigationMenuItem>
      </NavigationMenuList>
    </NavigationMenu>
  );
}
