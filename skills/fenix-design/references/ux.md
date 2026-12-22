# Think: the person before the page

Write this brief before any visual or technical decision. It stays in the conversation, and in `DESIGN.md` when it applies to the whole product.

```
Person    who opens this, and what they already know
Moment    when, how often, on which device, in what state of mind
Job       the one thing they came to finish
First     the question the first view must answer without a click
Worst     the mistake that would hurt most here
Pattern   the layout pattern that fits the job, and the obvious one you rejected
```

If the request leaves one of these open, look at the code first: names, data types and existing pages usually answer it. Make a reasonable assumption and state it. Ask only when two answers would lead to two different pages.

## Example

"Make the appointments page" for a dental clinic:

```
Person    receptionist, knows the patients by name
Moment    all day, desktop, phone in hand, often interrupted
Job       find a slot or move an appointment while the patient waits on the line
First     who is in the chair now, who is next, where is the next free slot
Worst     moving the wrong patient, or double booking
Pattern   a day timeline by chair. Rejected: a table of appointments, because it hides the gaps
```

The gaps between appointments matter more than the appointments. No component list would have said that.

## Before a redesign: what it does today

Read the code and list every function the product has: screens, menus, buttons, shortcuts, settings, states. Mark each one as kept, moved or dropped. Dropping one needs the user's yes. Go through the list again when the design is finished. Small functions such as comments, language or archive are the ones that get lost.

## Choose the pattern from the job

| The job is to | Pattern |
|---|---|
| Compare many items on the same attributes | Table with sorting, filters and saved views |
| Work through a queue in order | List with one open item beside it, and "next" on the keyboard |
| Decide one thing at a time | Single focus view, everything else hidden |
| Move things through stages | Board, if people think in stages. Otherwise a list grouped by stage |
| Place things in time | Timeline or calendar |
| Understand whether things are fine | A statement first ("3 payments need you"), then the evidence |
| Choose between a few options | Side by side, with the differences on top |
| Fill in something long | Steps that can be left and resumed, with a summary at the end |
| Create something | Canvas in the middle, tools around it |

A dashboard is not a row of four number cards above a chart by default. Show a number only if the person does something different when it changes. Say what to do about it next to it.

## The hard moments

The main path is the easy part. Before showing a design, answer these in one line each. Draw the ones that change the structure of a screen, and list the others for the build.

| Moment | The design must say |
|---|---|
| A wait of minutes | What is happening now, how long is left, what they can do meanwhile, how they are told it is ready |
| The system changed something for them | What changed, before and after, and how to keep one part and refuse another |
| They change their mind | Undo and redo, and the way back to the previous version |
| They want to do it by hand | Which parts they can touch without asking the system |
| The system can do it alone | How they choose between deciding each step and receiving the result |
| It fails halfway | What was saved and where to start again |
| None, five or fifty items | The first visit, the normal case and the crowded one |

## Let frequency set the density

- **Many times a day:** dense, keyboard shortcuts, filters that remember, no intro text, motion almost invisible.
- **Weekly:** medium density, clear headings, the last position restored.
- **Once or rarely:** one question at a time, explanations in place, defaults already chosen.

## Reduce the thinking

- One primary action per view. If two compete, the brief is not finished.
- Order content by what the person decides first, not by how the data is stored.
- Choose a good default instead of offering a setting.
- Do not ask for what the system can already know.
- Show the consequence before the action: the new total, the date it arrives, who gets the email.
- Keep the place: filters, tabs and the open item live in the URL, and going back restores scroll and selection.
- Put dangerous actions away from frequent ones.

## Words

- Use the person's words, not the system's: "Orders to ship", not "Fulfillment queue: pending".
- A button says what happens: "Send invoice", not "Submit". The toast repeats the verb: "Invoice sent".
- An error says what happened and what to do now. It does not apologize or show a code alone.
- Headings state facts when they can: "4 rooms free tonight" beats "Availability".
- Write in the language of the product, with real names, amounts and dates for that market. No lorem ipsum, no invented ratings or customers presented as real.
- Voice, tone by moment, plurals, formats and the final search are in [writing.md](writing.md).
