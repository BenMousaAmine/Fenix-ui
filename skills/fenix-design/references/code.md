# Build: light by construction

Examples use the paths of an installed project (`@/components/ui/...`). Types and functions such as `getBookings` stand for the project's own.

## Shape of a page

```
app/bookings/page.tsx            server: reads params, starts the requests, places Suspense
app/bookings/loading.tsx         skeleton with the final layout
app/bookings/error.tsx           what happened and Retry
app/bookings/actions.ts          server actions: check access, validate, change, revalidate
components/bookings/*.tsx        one file per part, client only where needed
lib/bookings.ts                  reading data and pure calculations, no React
```

Create only the files the page needs. Do not add a hook, a context or a wrapper with a single use.

## Page

```tsx
import { Suspense } from "react";
import { BookingList } from "@/components/bookings/booking-list";
import { BookingListSkeleton } from "@/components/bookings/booking-list-skeleton";
import { FreeRooms } from "@/components/bookings/free-rooms";
import { FreeRoomsSkeleton } from "@/components/bookings/free-rooms-skeleton";

export default function BookingsPage() {
  return (
    <main>
      <Suspense fallback={<FreeRoomsSkeleton />}>
        <FreeRooms />
      </Suspense>
      <Suspense fallback={<BookingListSkeleton />}>
        <BookingList />
      </Suspense>
    </main>
  );
}
```

Each part reads its own data on the server and streams when ready, so a slow one does not hold the others. If one component needs two independent results, use `Promise.all`.

## Client parts

- Push `"use client"` down: a list stays on the server, the row's menu is the client part. A file without the directive still becomes client code when a client file imports it, so splitting a client component into many files makes it readable, not lighter.
- A server component can pass server content to a client component as `children` or as a prop. Use this for tabs, drawers, collapsible areas and the still parts of an interactive screen.
- A function cannot cross from server to client unless it is a server action. An element passed to `render`, such as `render={<Button />}`, needs a client file.
- Filters, tabs, sorting and the open item belong in the URL, not in `useState`.
- `useTransition` for an action that waits. `useOptimistic` when success is very likely and the change is visible. `useDeferredValue` for a filter over a long list.
- Use `memo`, `useMemo` and `useCallback` only for a measured problem. If the React Compiler is on, leave them out.

## A change, end to end

```tsx
"use client";

import { useTransition } from "react";
import { Button } from "@/components/ui/button";
import { toast } from "@/components/ui/toast";
import { archiveBooking, restoreBooking } from "@/app/bookings/actions";

async function undoArchive(id: string) {
  const result = await restoreBooking(id);
  if (!result.ok) toast.error("Booking not restored", { description: result.message });
}

async function archive(id: string) {
  const result = await archiveBooking(id);
  if (!result.ok) {
    toast.error("Booking not archived", { description: result.message, action: { label: "Retry", onClick: () => archive(id) } });
    return;
  }
  toast("Booking archived", { duration: 8000, action: { label: "Undo", onClick: () => undoArchive(id) } });
}

export function ArchiveBookingButton({ id }: { id: string }) {
  const [pending, startTransition] = useTransition();
  return (
    <Button variant="ghost" size="sm" loading={pending} onClick={() => startTransition(() => archive(id))}>
      Archive
    </Button>
  );
}
```

Server actions are public endpoints: check the session and validate the input inside each one. Return expected failures as values, such as `{ ok: false, message }`, and throw only for the unexpected.

## Weight

- The catalog marks heavy pieces. Load them with `next/dynamic` and a fallback of the same size, unless they are the first thing on the page. A 3D scene is always loaded this way, behind its poster, also in the first view: see [scenes.md](scenes.md).
- One animated background per page. Canvas and shader effects stop when off screen.
- Reserve the space of images, charts and late content. Nothing moves after it appears.
- Parse and format dates and amounts on the server when the locale is known there.

## Going deeper

If Vercel's `react-best-practices` skill is available in the session, use it to review data loading, bundle size and re-renders on anything larger than one page.
