# Fenix UI

**React components that look like yours, not like everyone else's.**

<picture>
  <source media="(prefers-reduced-motion: reduce)" srcset=".github/images/looks-still.webp">
  <img src=".github/images/looks.webp" width="1200" alt="The Fenix UI site changing look: a photo, a music player, a payment card and a calendar switch color, font, corners and light together.">
</picture>

One page, six looks. Only the theme changes. **[Try it live on fenix-ui.aminehub.com](https://fenix-ui.aminehub.com)**

Fenix UI gives you 62 components, 162 blocks, 124 effects and 6 complete apps for React and Tailwind CSS 4. You add them with the shadcn command, the code lands in your project, and it is yours to change. Free under the MIT license.

[Get started](#get-started) · [What is inside](#what-is-inside) · [Make it yours](#make-it-yours) · [Use it with Claude Code](#use-it-with-claude-code)

## Why another library

Most libraries give you good parts. Then every app built with them looks the same.

- **Your look comes first.** Pick a color, a family of grays, the corners and a font. Every piece follows, in light and dark.
- **It goes past buttons.** Checkout, inbox, pricing, settings, invoices, an AI chat, a bank account: whole sections, ready to connect to your data.
- **It handles the bad days.** When a payment or a save fails, people see what happened and can try again. Delete something by mistake, and undo puts it back where it was.
- **Real glass.** Bars and menus that bend what is behind them, with a solid version for people who ask for less transparency.
- **No lock-in.** There is no Fenix package to install. You own plain files, next to the shadcn components you already have.

## Get started

You need Next.js 16, React 19, Tailwind CSS 4 and TypeScript.

**1. Connect the library.** In a new app, run `npx shadcn@latest init -d` first.

```bash
npx shadcn@latest registry add "@fenix-ui=https://raw.githubusercontent.com/BenMousaAmine/Fenix-ui/main/public/r/{name}.json"
```

**2. Add the base and a first piece.**

```bash
npx shadcn@latest add @fenix-ui/base @fenix-ui/button --overwrite
```

`--overwrite` replaces the `utils.ts` and `button.tsx` that shadcn created. If you have edited them, commit first.

**3. Use the theme** in `app/globals.css`. Delete the `:root`, `.dark` and `@theme` blocks that shadcn wrote, or they win over Fenix.

```css
@import "tailwindcss";
@import "../styles/fenix/index.css";

@custom-variant dark (&:is(.dark *));

@layer base {
  * {
    @apply border-border outline-ring/50;
  }

  body {
    @apply bg-background text-foreground;
  }
}
```

<details>
<summary><b>4. Set up the layout</b> for fonts, dark mode, reduced motion and glass</summary>

```tsx
import type { ReactNode } from "react";
import { Geist, Geist_Mono } from "next/font/google";
import { ThemeProvider } from "next-themes";
import { LensFilter } from "@/components/lens-filter";
import { MotionProvider } from "@/components/motion-provider";
import "./globals.css";

const geistSans = Geist({ variable: "--font-geist-sans", subsets: ["latin"] });
const geistMono = Geist_Mono({ variable: "--font-geist-mono", subsets: ["latin"] });

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" className={`${geistSans.variable} ${geistMono.variable}`} suppressHydrationWarning>
      <body className="font-sans antialiased">
        <ThemeProvider attribute="class" defaultTheme="system" enableSystem disableTransitionOnChange>
          <MotionProvider>{children}</MotionProvider>
          <LensFilter />
        </ThemeProvider>
      </body>
    </html>
  );
}
```

</details>

Then use it like any other component:

```tsx
import { Button } from "@/components/ui/button";

<Button size="lg">Send invoice</Button>
```

## What is inside

| | How many | For example |
|---|---|---|
| **Components** | 62 | Date picker, command palette, data table, drawer, file tree, stepper |
| **Blocks** | 162 | Checkout, inbox, kanban, pricing, settings, invoice editor, AI chat |
| **Effects** | 124 | Shaders, tilting cards, text that morphs, scroll and pointer effects |
| **Templates** | 6 | Bank, store, AI assistant, SaaS site, SaaS app, social feed |
| **Loaders** | 6 | A parcel being packed, a route being drawn, a calendar filling up |

### Six apps to start from

Every page arrives as a route in your project. `npx shadcn@latest add @fenix-ui/template-bank`

<table>
  <tr>
    <td><img src="public/templates/bank.jpg" alt="Bank template: account, spending and transactions"><br><b>Bank</b> <code>template-bank</code></td>
    <td><img src="public/templates/store.jpg" alt="Store template: home page of a clothes shop"><br><b>Store</b> <code>template-store</code></td>
    <td><img src="public/templates/assistant.jpg" alt="Assistant template: AI chat with suggestions"><br><b>Assistant</b> <code>template-assistant</code></td>
  </tr>
  <tr>
    <td><img src="public/templates/startup.jpg" alt="Startup template: home page of a new product"><br><b>Startup</b> <code>template-startup</code></td>
    <td><img src="public/templates/creator.jpg" alt="Creator template: social feed with stories"><br><b>Creator</b> <code>template-creator</code></td>
    <td><img src="public/templates/workspace.jpg" alt="Workspace template: SaaS overview with charts"><br><b>Workspace</b> <code>template-workspace</code></td>
  </tr>
</table>

## Make it yours

[The site](https://fenix-ui.aminehub.com) has a panel where you choose color, corners, font, grays and glass, and the whole site changes while you do. When you like it, copy the theme and paste it after the Fenix import. That is all a theme is: one block of CSS variables.

To offer the same choice inside your app, add the ready-made panel:

```bash
npx shadcn@latest add @fenix-ui/theme-customizer
```

## Use it with Claude Code

> "Make me the page I open every morning. I run…"

<table>
  <tr>
    <td><img src=".github/images/roastery.webp" alt="A queue of boxes to pack, with the open order beside it"><br><b>…a coffee roastery.</b><br>Which box goes out next, and what is missing from it.</td>
    <td><img src=".github/images/clinic.webp" alt="A day by dental chair, with the free gaps highlighted"><br><b>…a dental clinic.</b><br>Where the next gap is, long enough for this patient.</td>
    <td><img src=".github/images/flats.webp" alt="A sentence saying two rents are missing, next to the building"><br><b>…nine rented flats.</b><br>Has everyone paid, and if not, who.</td>
  </tr>
</table>

Same request, three different pages. They are examples we built with Fenix and sample data, to show the idea behind the Fenix skill: work out who the page is for, then the layout, and only then the components.

```bash
npx skills add BenMousaAmine/Fenix-ui --skill fenix-design
```

Then ask in your own words, such as *"Make the page where I pack today's orders"*. For a new product it shows you a small preview to choose from before it writes the rest. You do not have to ask for loading states, confirmations, undo or keyboard support. They are part of the method.

The skill is plain text, in [`skills/fenix-design`](skills/fenix-design). Read it before you use it.

## Good to know

- **Glass.** Chrome, Edge and other Chromium browsers bend the light for real. Safari and Firefox show the same surfaces with a blur.
- **Accessibility.** Menus, dialogs and selects are built on [Base UI](https://base-ui.com). Fenix follows the device settings for reduced motion, less transparency and more contrast.
- **Version 1.0.** To stay on it, write `v1.0.0` instead of `main` in the registry address, and leave `MotionProvider` out of the layout: it came after that version.
- **Questions.** If something breaks or reads badly, [open an issue](https://github.com/BenMousaAmine/Fenix-ui/issues). To talk about work, find me on [LinkedIn](https://www.linkedin.com/in/benmoussa-amine).

## Run the site on your computer

The site is the documentation, with every piece live.

```bash
git clone https://github.com/BenMousaAmine/Fenix-ui.git
cd Fenix-ui
npm install
npm run dev
```

Open http://localhost:3000. The library is in [`registry/fenix-ui`](registry/fenix-ui). After changing it, run `npm run registry:build` to update the files people install.

## License

[MIT](LICENSE). Use it in personal and commercial work, open or closed. Keep the copyright notice with the code.
