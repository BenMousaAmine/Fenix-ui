"use client";

import { Tabs as TabsPrimitive } from "@base-ui/react/tabs";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

function Tabs({ className, ...props }: TabsPrimitive.Root.Props) {
  return (
    <TabsPrimitive.Root
      data-slot="tabs"
      className={cn("group/tabs flex gap-3 data-[orientation=horizontal]:flex-col", className)}
      {...props}
    />
  );
}

const tabsListVariants = cva("group/tabs-list relative inline-flex w-fit items-center text-muted-foreground group-data-[orientation=vertical]/tabs:flex-col", {
  variants: {
    variant: {
      segment: "h-9 rounded-xl bg-muted p-0.5",
      line: "h-10 gap-1 border-b border-border group-data-[orientation=vertical]/tabs:h-fit group-data-[orientation=vertical]/tabs:border-b-0 group-data-[orientation=vertical]/tabs:border-r",
      pill: "h-9 gap-1",
      glass: "h-10 gap-0.5 rounded-full p-1",
    },
    size: {
      sm: "h-8",
      md: "",
      lg: "h-11",
    },
  },
  defaultVariants: {
    variant: "segment",
    size: "md",
  },
});

function TabsList({ className, variant = "segment", size = "md", children, ...props }: TabsPrimitive.List.Props & VariantProps<typeof tabsListVariants>) {
  return (
    <TabsPrimitive.List
      data-slot="tabs-list"
      data-variant={variant}
      data-size={size}
      data-material={variant === "glass" ? "liquid-regular" : undefined}
      data-refraction={variant === "glass" ? "auto" : undefined}
      className={cn(tabsListVariants({ variant, size }), className)}
      {...props}
    >
      <TabsPrimitive.Indicator
        data-slot="tabs-indicator"
        className={cn(
          "absolute transition-[left,top,width,height] duration-[var(--fenix-duration-snappy)] ease-spring motion-reduce:transition-none",
          variant === "segment" &&
            "left-(--active-tab-left) top-(--active-tab-top) h-(--active-tab-height) w-(--active-tab-width) rounded-[calc(var(--radius-xl)-2px)] bg-card shadow-sm",
          variant === "pill" && "left-(--active-tab-left) top-(--active-tab-top) h-(--active-tab-height) w-(--active-tab-width) rounded-full bg-primary shadow-xs",
          variant === "glass" && "left-(--active-tab-left) top-(--active-tab-top) h-(--active-tab-height) w-(--active-tab-width) rounded-full bg-card/75 shadow-sm ring-1 ring-[var(--fenix-material-rim)]",
          variant === "line" &&
            "-bottom-px left-(--active-tab-left) h-0.5 w-(--active-tab-width) rounded-full bg-primary group-data-[orientation=vertical]/tabs:-right-px group-data-[orientation=vertical]/tabs:bottom-auto group-data-[orientation=vertical]/tabs:left-auto group-data-[orientation=vertical]/tabs:top-(--active-tab-top) group-data-[orientation=vertical]/tabs:h-(--active-tab-height) group-data-[orientation=vertical]/tabs:w-0.5",
        )}
      />
      {children}
    </TabsPrimitive.List>
  );
}

function TabsTrigger({ className, ...props }: TabsPrimitive.Tab.Props) {
  return (
    <TabsPrimitive.Tab
      data-slot="tabs-trigger"
      className={cn(
        "relative z-10 inline-flex h-full flex-1 select-none items-center justify-center gap-1.5 whitespace-nowrap rounded-[calc(var(--radius-xl)-2px)] px-3 text-body-sm font-medium outline-none transition-colors duration-150 hover:text-foreground focus-visible:ring-3 focus-visible:ring-ring/50 data-active:text-foreground data-disabled:pointer-events-none data-disabled:opacity-[var(--fenix-opacity-disabled)] group-data-[variant=line]/tabs-list:rounded-md group-data-[variant=pill]/tabs-list:rounded-full group-data-[variant=pill]/tabs-list:px-3.5 group-data-[variant=pill]/tabs-list:data-active:text-primary-foreground group-data-[variant=pill]/tabs-list:not-data-active:hover:bg-accent group-data-[variant=glass]/tabs-list:rounded-full group-data-[variant=glass]/tabs-list:px-4 group-data-[variant=glass]/tabs-list:text-foreground/70 group-data-[variant=glass]/tabs-list:data-active:text-foreground group-data-[size=sm]/tabs-list:px-2.5 group-data-[size=sm]/tabs-list:text-footnote group-data-[size=lg]/tabs-list:px-4 group-data-[size=lg]/tabs-list:text-body group-data-[orientation=vertical]/tabs:h-9 group-data-[orientation=vertical]/tabs:w-full group-data-[orientation=vertical]/tabs:justify-start [&_svg]:size-4 [&_svg]:shrink-0",
        className,
      )}
      {...props}
    />
  );
}

function TabsContent({ className, ...props }: TabsPrimitive.Panel.Props) {
  return <TabsPrimitive.Panel data-slot="tabs-content" className={cn("flex-1 text-body-sm outline-none", className)} {...props} />;
}

export { Tabs, TabsContent, TabsList, TabsTrigger, tabsListVariants };
