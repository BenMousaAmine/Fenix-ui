# Blocks

Sections and whole features. Installed in `components/blocks`, imported from `@/components/blocks/<name>`. Names ending in `-demo-data` are sample data: replace them.

Generated from registry.json by scripts/build-catalog.mjs. Do not edit by hand.

## Marketing

- `announcement-bar`: Dismissible announcement bar that remembers the choice.
- `landing-navbar`: Transparent navbar that turns to glass on scroll, with mega menu and mobile menu.
- `hero-centered`: Centered hero with announcement, gradient title, two CTAs and social proof.
- `hero-split`: Split hero with key points and a product screen with a border beam.
- `hero-video`: Hero with background video, animated fallback and the full video in a dialog.
- `hero-shader`: Hero on a WebGL shader with liquid glass buttons and stats.
- `hero-waitlist`: Hero with waitlist sign-up and animated confirmation.
- `hero-product`: Hero with a 3D product that straightens on scroll.
- `logo-cloud`: Customer logos in a marquee or a grid.
- `page-header`: Header for inner pages with breadcrumb.
- `trust-strip`: Ratings and certifications below the CTA.
- `feature-grid`: Feature grid with icons.
- `bento-grid`: Bento with animated previews in every cell.
- `feature-tabs`: Feature tabs with a changing preview.
- `scroll-features`: Features told on scroll with a sticky image.
- `stats`: Large numbers that count up to their value.
- `how-it-works`: Numbered steps connected by a line.
- `integrations-orbit`: Logos orbiting around the product.
- `comparison`: Us versus the alternatives table.
- `install-command`: Install command with tabs and copy.
- `pricing-calculator`: Sliders that update the price in real time.
- `roadmap`: Public roadmap in columns with votes.
- `press`: Press quotes and awards.
- `content-section`: Long-form text with image, list and quote.
- `about`: About: mission, numbers, photos, values and investors.
- `case-studies`: Case studies with results and quotes.
- `services`: Service packages with price, timeline and deliverables.
- `use-cases`: Use cases filtered by industry.
- `code-section`: Code samples with language tabs, highlighting and copy.
- `community`: Community numbers and a wall of faces.
- `security`: Certifications and security features.
- `resources`: Library of guides, ebooks and webinars with filters.
- `experience`: Resume timeline and skills.
- `event-schedule`: Event schedule split by day.
- `testimonials-wall`: Expandable wall of testimonials in columns.
- `testimonials-carousel`: Carousel of quotes that advances automatically.
- `testimonials-marquee`: Two moving rows of testimonials.
- `pricing`: Plans with an animated monthly or yearly price.
- `pricing-table`: Full plan comparison table.
- `faq`: Frequently asked questions in an accordion.
- `cta`: Closing band with the main action.
- `newsletter`: Newsletter sign-up with confirmation.
- `book-demo`: Demo booking with calendar and time slots. **Heavy:** react-day-picker.
- `team`: Team members with role and contacts.
- `careers`: Filterable open positions and benefits.
- `blog`: Featured article and latest articles.
- `changelog`: Releases with date, preview and changes.
- `contact`: Contact form, channels and map.
- `app-download`: Phone with the app, store buttons and QR code.
- `footer`: Large footer with columns, newsletter and brand.
- `cookie-banner`: Cookie consent with preferences by category.
- `promo-popup`: Exit-intent discount popup with countdown.
- `section-heading`: Eyebrow, title and description shared by all blocks, plus the container.
- `demo-logos`: Ten made-up brands to use as placeholders in blocks.
- `product-mock`: Fake product screen: dashboard, table or editor.
- `testimonial-card`: Testimonial card with stars, quote and author, plus sample data.

## App

- `dashboard-overview`: KPIs with trends, charts, top customers and recent activity. **Heavy:** recharts. Loading version: `dashboard-overview-skeleton`.
- `resource-list`: List page with saved views, filters and bulk actions. Loading version: `resource-list-skeleton`.
- `resource-detail`: Detail page with tabs, history and side panel.
- `search-results`: Search results with filters, sorting and highlighting.
- `crud-admin`: Create, edit and delete with a drawer form and undo.
- `settings-profile`: Profile with photo, personal details and preferences.
- `settings-account`: Email, password, two-step verification, sessions and danger zone.
- `settings-team`: Invites, members and roles with available seats.
- `settings-billing`: Plan, usage, payment methods and invoices.
- `settings-notifications`: Events and channels matrix, frequency and do not disturb.
- `settings-api-keys`: Create, copy once and revoke API keys.
- `roles-permissions`: Permissions matrix by role with groups.
- `login-form`: Sign in with password, email link, passkey and SSO.
- `signup-form`: Sign up with real-time password requirements.
- `forgot-password`: Password reset with resend after a wait.
- `verify-code`: Verification with a 6-digit code and resend.
- `form-states`: Profile form with errors on each field, saving, a locked field, view only, a server error with retry and undo.
- `onboarding-wizard`: Step-by-step onboarding with progress and invites.
- `onboarding-checklist`: Getting started checklist with a progress ring.
- `inbox`: Resizable list and reading pane, keyboard navigable. Loading version: `inbox-skeleton`.
- `chat`: Team chat with channels, reactions, attachments and typing indicator.
- `file-manager`: Folders, grid or list, drag-and-drop upload and preview.
- `document-editor`: Rich text editor on Tiptap with autosave. **Heavy:** @tiptap/react.
- `data-import`: CSV import with column mapping, errors and progress. **Heavy:** papaparse.
- `task-list`: Tasks by due date with quick add and drag to reorder.
- `error-page`: 404, 500, offline and maintenance error pages with the right actions.
- `app-shell`: Collapsible sidebar, breadcrumb, ⌘K search, notifications and user menu.
- `app-demo-data`: Sample data shared by the screens: team, customers, activity and notifications.
- `app-page-header`: App page header with actions, metadata and tabs.
- `action-panel`: Panel with a setting and its action, also in a danger version.
- `notifications-panel`: Notification center in a popover with tabs and mark as read. Loading version: `notifications-panel-skeleton`.
- `settings-layout`: Settings layout with navigation, sections and save bar.
- `auth-layout`: Split layout for sign-in pages, with a brand panel on a shader.

## Commerce

- `quick-view`: Product quick view in a dialog with colors, sizes and quantity.
- `mini-cart`: Side cart with quantity, free shipping and subtotal.
- `reviews-summary`: Average, filterable star distribution and helpful reviews.
- `order-tracking`: Step-by-step shipping status with carrier updates.
- `product-compare`: Comparison table with add, remove and differences only.
- `recently-viewed`: Carousel of recently viewed products.
- `product-page`: Product page with gallery and zoom, variants, quantity and details.
- `category-page`: Catalog with filters, sorting, active filters and quick view.
- `category-preview`: Mosaic grid of categories.
- `promo-section`: Limited-time offer with countdown and product bundle.
- `purchase-benefits`: Shipping, returns, payments and support in a row or in cards.
- `shop-the-look`: Image with clickable hotspots and a list of the items in the look.
- `recent-purchases`: Subtle notifications of recent purchases.
- `order-history`: Orders with status, tracking, reorder and invoice. Loading version: `order-history-skeleton`.
- `customer-account`: Customer area with loyalty points, orders, wishlist and addresses.
- `returns`: Guided return: products, reason, refund and label.
- `store-locator`: Store search with list, map and store details.
- `checkout`: Three-step checkout with validation, shipping, payment and confirmation.
- `commerce-demo-data`: Catalog, orders and price formatting for the e-commerce blocks.
- `product-art`: Placeholder product image with gradient and icon, tinted by the selected color.
- `cart`: Cart provider with lines per variant, quantity and subtotal.
- `wishlist-button`: Wishlist heart with a particle burst.
- `product-card`: Product card with colors, badges, wishlist, quick view and add to cart.
- `color-swatches`: Color picker with an animated ring and sold out variants.
- `size-guide`: Size picker and size guide in cm or inches.
- `free-shipping-bar`: Bar that shows how much is left for free shipping.
- `discount-code`: Discount code field with validation, error and applied code.
- `order-summary`: Order summary with discount, shipping, tax and a collapsible mobile version.
- `subscription-selector`: One-time purchase or subscription with discount and frequency.

## Fintech

- `transaction-list`: Transactions by day with search, filters and details in a drawer.
- `account-switcher`: Menu to switch between accounts with their balances.
- `balance-card`: Balance with 30-day trend, privacy and quick actions. **Heavy:** recharts.
- `spending-categories`: Spending donut by category compared with the previous month. **Heavy:** recharts.
- `budget`: Budget by category with spending pace and editable limits.
- `card-controls`: Card with 3D tilt, freeze, hidden details, limits and permissions.
- `send-money`: Three-step bank transfer with keypad and press-and-hold confirmation.
- `currency-converter`: Currency exchange with swap, fee and rate trend. **Heavy:** recharts.
- `ticker`: Quote ticker that flashes on every change.
- `portfolio`: Value, chart by period, allocation and sortable holdings. **Heavy:** recharts. Loading version: `portfolio-skeleton`.
- `invoice-editor`: Invoice with reorderable lines, tax by rate and withholding tax.
- `fintech-demo-data`: Accounts, transactions, contacts, securities, rates and amount formatting.
- `animated-amount`: Amount that rolls to the new value and can be hidden.

## AI

- `prompt-input`: Growing prompt field with attachments, / commands, microphone and stop.
- `ai-chat`: Full AI chat with conversations, live replies, stop and regenerate.
- `voice-mode`: Voice mode with a sphere that reacts to sound and a transcript.
- `image-generator`: Image generator with styles, formats, variations and preview.
- `agent-run`: Agent at work with steps, log, pause, stop and result.
- `artifact-workspace`: Chat side by side with a resizable preview with versions and code.
- `ai-demo-data`: Models, conversations, replies, sources, tools and agent steps for the AI blocks.
- `message-content`: Formatted reply text: headings, lists, copyable code and quotes.
- `model-picker`: Model picker with intelligence, speed and context.
- `chat-message`: User or assistant message with reasoning, tools, sources and actions.
- `reasoning-panel`: Collapsible reasoning with time and steps that appear while it thinks.
- `tool-call-card`: Tool called by the AI with status, input and result.
- `sources-list`: Cards for the sources cited in the reply.

## Social

- `feed-post`: Post with photo grid, like with a burst, double tap and share.
- `post-composer`: New post with ring counter, photos, audience and scheduling.
- `social-feed`: Feed with tabs, incoming new posts and infinite loading.
- `profile-header`: Profile header with cover, follow, notifications and tabs.
- `comments-thread`: Comments with nested replies, likes and sorting.
- `stories`: Stories with rings, full-screen viewer, progress bars and pause.
- `media-gallery`: Mosaic gallery with lightbox, swiping and zoom.
- `podcast-player`: Podcast player with waveform, chapters, skips and speed.
- `video-player`: Video player with full controls, captions, shortcuts and full screen.
- `creator-stats`: Creator stats: KPIs, top posts and audience.
- `social-demo-data`: Users, posts, comments, stories, gallery, podcasts and captions.
- `media-placeholder`: Landscape generated from a seed, in place of real photos.
- `social-avatar`: Avatar with story ring and name with a verified check.

## SaaS operations

- `workspace-switcher`: Workspace switcher with plan, role and shortcuts.
- `upgrade-dialog`: Upgrade to a higher plan with billing, confirmation and confetti.
- `plan-usage`: Current plan and usage with thresholds and a limit warning.
- `trial-banner`: Free trial notice as a bar or a card with days left.
- `webhooks`: Endpoints, events, signing secret, deliveries and retry.
- `event-log`: Live log with level and service filters and JSON details.
- `audit-log`: Audit log by day with categories and search.
- `feature-flags`: Flags per environment with production confirmation and gradual rollout.
- `connected-integrations`: Connected integrations with authorization and disconnect.
- `status-page`: Service status with 90-day uptime and incidents.
- `saas-demo-data`: Workspaces, plans, usage, webhooks, events, activity, flags, integrations and status.

## Liquid Glass

- `glass-tab-bar`: Floating iOS style tab bar with a glass lens that slides to the active tab and a separate action button.
- `glass-sidebar`: macOS style floating sidebar with sections, counts and a highlighted current item.
- `glass-spotlight`: Spotlight style search with grouped results, keyboard navigation and a real listbox.
- `glass-widgets`: Weather, calendar, stocks and battery widgets in liquid glass.
- `glass-notifications`: Lock screen style notification stack that expands, opens and dismisses.
- `glass-format-toolbar`: Floating formatting toolbar with marks, alignment, lists, link and a rewrite action.
- `glass-bottom-sheet`: iOS style bottom sheet with peek, half and full heights and a drag handle that snaps.
- `glass-photo-card`: Photo card with a glass caption, location, author, badge and like button.
- `glass-dock`: Glass dock with spring magnification, labels, open apps, notifications and arrow key navigation.
- `glass-now-playing`: Glass music player with artwork, position, controls, favorites and volume.
- `glass-control-center`: Control center with glass tiles, toggles, do not disturb, brightness and volume.
- `glass-menu-bar`: Glass menu bar with app name, menus, status and clock.

## Interactive and devices

- `kanban`: Board with columns and cards to drag with mouse, touch and keyboard, plus quick add. Loading version: `kanban-skeleton`.
- `calendar-view`: Calendar with month and week views, colored events and details. Loading version: `calendar-view-skeleton`.
- `browser-mockup`: Browser window with an address bar around any content.
- `terminal`: Terminal that types commands and output when it scrolls into view.
- `multi-step-loader`: Multi-step loader, inline or full screen.
- `animated-list`: List where new items enter at the top and push the others down.
- `image-compare`: Before and after comparison with a draggable, keyboard-friendly divider.
- `world-map`: Dotted world map with animated arcs between locations. **Heavy:** dotted-map.
- `device-screen`: Screen that scales real React content and tilts with the pointer, for mockups.
- `laptop-mockup`: CSS 3D laptop with real React content on the screen.
- `phone-mockup`: CSS 3D phone with real React content on the screen.

## Whole pages

- `article-page`: Article page with table of contents, progress and related articles.
- `help-center`: Help center with instant search and categories.
- `integrations-directory`: Integrations directory with filters and details.
- `legal-page`: Legal page with summary and numbered table of contents.
- `coming-soon`: Launch page with countdown and waitlist.
