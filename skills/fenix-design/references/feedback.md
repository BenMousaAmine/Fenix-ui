# Feedback: confirm, undo, announce, wait

## Confirm or undo

Ask in this order:

1. **Can the system restore it?** Then do it now and offer Undo. A confirmation on a reversible action only teaches people to press the button without reading.
2. **Does it destroy something, charge money, or reach other people?** Then confirm with `alert-dialog`.
3. **Would a mistake be very serious**, such as deleting a workspace or sending a large payment? Then add effort: type the name, or `slide-to-confirm`.
4. **None of these?** Just do it.

A good confirmation:

- names the object and the consequence: "Cancel Marta's booking? She gets an email and €120 back."
- has two buttons that say what happens: "Cancel booking" and "Keep booking"
- stays open with `loading` on the button until the server answers, and shows the error inside if it fails
- does not focus the destructive button when it opens

Undo must really work. Restore on the server, with a soft delete or a trash. Delaying the request until the toast closes loses the action if the tab closes, so use it only for things that do not matter much. Keep an Undo toast on screen for at least 8 seconds, and give important objects a second way back, such as an archive.

For several items at once, confirm or undo once for the group and say the number: "12 photos moved to trash".

## Toasts

Use one when the result would otherwise be invisible: saved in the background, sent, copied, moved elsewhere, finished after the person left the page.

Do not use one for a field error, for something already visible on screen, for a welcome message, or for information the person needs later. A toast disappears, so anything important also lives in the page.

- Title: object and past verb, 2 to 5 words: "Invoice sent".
- Description only if it adds something: the recipient, the date, the reason it failed.
- One action at most.
- `toast.promise` for work that continues while the person does something else.
- Errors with Retry stay longer than successes.

## Waiting

| Expected wait | Show |
|---|---|
| Under 1 second | Nothing, or `loading` on the pressed button |
| 1 to 10 seconds, a page or a list | `skeleton` with the shape of the final content |
| 1 to 10 seconds, one small part | `spinner` in that part |
| 2 to 10 seconds, the moment the person is waiting for | A loader that tells the story of the product, see below |
| Over 10 seconds | Real progress, what is happening now, and a way to cancel or leave |

- Wait about 200 ms before showing a loader, then keep it for at least 400 ms, so it never flashes.
- Never invent progress. `multi-step-loader` advances by itself unless `current` is set, so set `current` from the real state.
- If it can go on without the person, let them leave and announce the end with a toast.
- Old data stays visible while new data loads.
- A skeleton has the height of the content. Use `SkeletonText` from `skeleton` with the text class of the real line, and `Skeleton` with the size of images and controls.
- Some blocks ship with a loading version that already matches. The blocks catalog names it. It is a server component: use it in `loading.tsx` or as a `Suspense` fallback, and pass the number of rows you expect.

## Loaders that belong to the product

A generic spinner says "wait". A good loader says what is being prepared. Use one for the important wait of a product: the first load, a payment, a generation, an import. Use it in one or two places, not everywhere.

It is a member of the family in [identity.md](identity.md): it takes one part or one gesture of the mark and moves in the product's motion character. When the mark offers no gesture, take it from the signature or from an object of the subject. The table is the fallback, and a starting point for what the wait can tell:

| Product | What moves | What it becomes | Piece |
|---|---|---|---|
| Banking, finance | digits settling column by column | the balance | `balance-loader` |
| Shop, orders | a parcel folding shut and getting its label | the order | `parcel-loader` |
| AI, writing | scattered fragments finding their line | the first sentence | `writing-loader` |
| Analytics | bars looking for their height | the chart that arrives | `chart-loader` |
| Delivery, travel | a route drawn stop by stop | the map or the itinerary | `route-loader` |
| Calendar, booking | days filling in across the month | the calendar | `calendar-loader` |
| Files, storage | sheets sliding into a folder | the list of files | to build |
| Messages, social | bubbles taking their side | the conversation | to build |
| Education | a page turning and lines being underlined | the lesson | to build |
| Food | a ticket printing line by line | the order | to build |
| Property, hotels | windows lighting up one by one | the rooms | to build |
| Developer tools | pipeline steps connecting | the deployment | to build |
| Health | a slow, even breath, never an alarm | the record | to build |

Fenix loaders use no JavaScript, so they work in `loading.tsx` and as a `Suspense` fallback. Pass `label` with the real activity in the product's language, and set the width with `className="[--loader-size:14rem]"`. The 200 ms delay and the still frame for reduced motion are built in. They never show a made-up amount or date as if it were real: keep it that way.

How to build one:

- Draw it with plain HTML elements, or the part of the mark as inline SVG, inside `loader-frame` and with the product's tokens. No video, no animation file, no `"use client"`.
- Design the finished picture first. It is what people with reduced motion see. Then animate towards it.
- Its last frame has the place and the shape of the first frame of the content, so the content seems to grow out of it.
- One loop lasts about 2 seconds and can stop at any point without a jump.
- Only `translate`, `rotate`, `scale` and `opacity`, in CSS keyframes. A line that draws itself may use `stroke-dashoffset`.
- A short text with the real activity: "Preparing 24 labels".
- One component in `components/loaders/`, with `label` and `className` as props.
