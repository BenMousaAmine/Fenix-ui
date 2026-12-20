import type { ReactElement, ReactNode } from "react";
import { cn } from "@/lib/utils";

type HeaderTab = { label: string; href: string; count?: number };

type AppPageHeaderProps = {
  title: ReactNode;
  description?: ReactNode;
  meta?: ReactNode;
  actions?: ReactNode;
  tabs?: ReadonlyArray<HeaderTab>;
  activeTab?: string;
  renderLink?: (href: string, children: ReactNode, props: { className: string; "aria-current"?: "page" }) => ReactElement;
  className?: string;
};

const defaultLink: NonNullable<AppPageHeaderProps["renderLink"]> = (href, children, props) => (
  <a href={href} {...props}>
    {children}
  </a>
);

function AppPageHeader({ title, description, meta, actions, tabs, activeTab, renderLink = defaultLink, className }: AppPageHeaderProps) {
  return (
    <div data-slot="app-page-header" className={cn("flex flex-col gap-4 border-b border-border px-4 pt-6 md:px-6", !tabs && "pb-6", className)}>
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div className="flex min-w-0 flex-col gap-1">
          <h1 className="text-title-lg">{title}</h1>
          {description && <p className="text-body-sm text-muted-foreground">{description}</p>}
          {meta && <div className="mt-1 flex flex-wrap items-center gap-3 text-footnote text-muted-foreground">{meta}</div>}
        </div>
        {actions && <div className="flex flex-wrap items-center gap-2 empty:hidden">{actions}</div>}
      </div>
      {tabs && (
        <nav aria-label="Page sections" className="-mb-px flex gap-1 overflow-x-auto [scrollbar-width:none]">
          {tabs.map((tab) => {
            const active = tab.href === activeTab;
            return (
              <span key={tab.href} className="shrink-0">
                {renderLink(
                  tab.href,
                  <>
                    {tab.label}
                    {tab.count !== undefined && <span className="rounded-full bg-muted px-1.5 text-caption tabular-nums text-muted-foreground">{tab.count}</span>}
                  </>,
                  {
                    className: cn(
                      "flex items-center gap-2 border-b-2 px-3 pb-3 pt-1 text-body-sm font-medium outline-none transition-colors focus-visible:text-foreground",
                      active ? "border-primary text-foreground" : "border-transparent text-muted-foreground hover:text-foreground",
                    ),
                    ...(active ? { "aria-current": "page" as const } : {}),
                  },
                )}
              </span>
            );
          })}
        </nav>
      )}
    </div>
  );
}

export { AppPageHeader };
