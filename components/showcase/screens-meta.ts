export type ScreenLayout = "app" | "auth" | "plain";

export const screens = [
  { slug: "overview", title: "Overview", group: "Main screens", layout: "app", blocks: ["dashboard-overview"], description: "KPIs with trends, charts, top customers and recent activity." },
  { slug: "customers", title: "Customer list", group: "Main screens", layout: "app", blocks: ["resource-list"], description: "Saved views, filters, sorting, selection and bulk actions." },
  { slug: "customer", title: "Customer details", group: "Main screens", layout: "app", blocks: ["resource-detail"], description: "Header with actions, tabs, a timeline with notes and a side panel." },
  { slug: "search", title: "Search results", group: "Main screens", layout: "app", blocks: ["search-results"], description: "Filters by type, sorting and highlighting of the searched words." },
  { slug: "products", title: "Product admin", group: "Main screens", layout: "app", blocks: ["crud-admin"], description: "Create, edit and delete with a drawer form, validation and undo." },
  { slug: "settings", title: "Settings", group: "Settings", layout: "app", blocks: ["settings-layout", "settings-profile", "settings-account", "settings-team", "settings-billing", "settings-notifications", "settings-api-keys"], description: "Profile, account and security, team, billing, notifications and API keys." },
  { slug: "roles", title: "Roles and permissions", group: "Settings", layout: "app", blocks: ["roles-permissions"], description: "A permission matrix by role, with groups and new roles." },
  { slug: "login", title: "Sign in", group: "Authentication", layout: "auth", blocks: ["auth-layout", "login-form"], description: "Password, email link, passkey and company SSO." },
  { slug: "signup", title: "Sign up", group: "Authentication", layout: "auth", blocks: ["signup-form"], description: "Password requirements that tick off as you type." },
  { slug: "forgot-password", title: "Reset password", group: "Authentication", layout: "auth", blocks: ["forgot-password"], description: "Sends the link and waits before you can try again." },
  { slug: "verify", title: "Code verification", group: "Authentication", layout: "auth", blocks: ["verify-code"], description: "A 6-digit code with automatic verification and an animated error." },
  { slug: "onboarding", title: "Onboarding", group: "Work", layout: "plain", blocks: ["onboarding-wizard"], description: "Four steps with progress, card choices and invites." },
  { slug: "getting-started", title: "Getting started checklist", group: "Work", layout: "app", blocks: ["onboarding-checklist"], description: "Ring progress, expandable steps and confetti at the end." },
  { slug: "inbox", title: "Inbox", group: "Work", layout: "app", blocks: ["inbox"], description: "List and reading pane side by side, resizable and keyboard friendly." },
  { slug: "chat", title: "Team chat", group: "Work", layout: "app", blocks: ["chat"], description: "Channels, reactions, attachments and a typing indicator." },
  { slug: "files", title: "File manager", group: "Work", layout: "app", blocks: ["file-manager"], description: "Folders, grid or list, drag to upload and preview." },
  { slug: "document", title: "Document editor", group: "Work", layout: "app", blocks: ["document-editor"], description: "Rich text with a toolbar, shortcuts and autosave." },
  { slug: "import", title: "CSV import", group: "Work", layout: "app", blocks: ["data-import"], description: "Automatic column mapping, error checks and progress." },
  { slug: "tasks", title: "Task list", group: "Work", layout: "app", blocks: ["task-list"], description: "Views by due date and importance, quick add and drag to reorder." },
  { slug: "kanban", title: "Kanban board", group: "Work", layout: "app", blocks: ["kanban"], description: "Columns with cards you can drag, even from the keyboard, and quick add." },
  { slug: "calendar", title: "Calendar", group: "Work", layout: "app", blocks: ["calendar-view"], description: "Month and week views, colored events and details on the side." },
  { slug: "errors", title: "Error pages", group: "System states", layout: "plain", blocks: ["error-page"], description: "404, 500, offline and maintenance, with the right actions for each case." },
  { slug: "form", title: "Form states", group: "System states", layout: "app", blocks: ["form-states"], description: "Errors on each field, saving, a locked field, view only and a server error with retry." },
] as const satisfies ReadonlyArray<{ slug: string; title: string; group: string; layout: ScreenLayout; blocks: ReadonlyArray<string>; description: string }>;

export type ScreenSlug = (typeof screens)[number]["slug"];

export const sharedBlocks = ["app-shell", "app-page-header", "notifications-panel", "action-panel", "app-demo-data", "resizable"] as const;
