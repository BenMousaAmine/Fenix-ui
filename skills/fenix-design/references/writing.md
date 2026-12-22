# Writing: the words are part of the design

The wording rules in [ux.md](ux.md) and the toasts and confirmations in [feedback.md](feedback.md) still apply. This file covers the rest: voice, tone and the strings nobody asks for by name.

## Find the voice first

1. **Collect.** Open the message files, or the pages themselves if there are none. Read menus, buttons, errors and emails. In `DESIGN.md`, read "Voice & Content Strategy".
2. **List the terms.** One line per object and per act, with every word used for it today:

   ```
   the person treated    patient, client         → patient
   ending a rental       close, end, terminate   → end
   taking off a list     remove                  → remove
   destroying for good   delete, remove          → delete
   ```

3. **Keep one word per thing.** The menu, the page title, the button, the email and the URL agree. Two words are right only when there are two acts, as with "remove" and "delete" above.
4. **Settle the language and the market.** They decide the form of address, the date, the currency and the length of labels. Italian needs a choice between "tu" and "Lei": a gym can say "Scegli il corso", a notary "Scelga l'appuntamento". Follow what the product does. If it does both, or is new, choose from the relationship between the business and the person, and say which one you chose.
5. **Record it.** Add the terms, the form of address and the capitalization to `DESIGN.md`, and tell the user in one line. A voice the owner chose on purpose stays, even if you would write it differently.

## Tone by moment

The voice stays the same. The tone follows what the person has at stake.

| Moment | Tone | Sounds like |
|---|---|---|
| Success, first steps | Warm, brief, about their work | "Your first loaf is on the menu. Customers can order it from 7:00." |
| Routine | Almost silent, labels only | "Move to Thursday" |
| Error, destructive action | Calm and exact, no jokes | "The label printer is offline. Turn it on, then print again." |
| Money | Amount, date and who pays or receives | "€640 leaves your account on 1 March." |
| Data loss, security | Serious, complete, consequence first | "Three X-rays were not saved. Keep this page open and upload them again." |

When a payment fails, say whether money moved. If the system does not know yet, say that and when it will.

## Patterns

| Rule | Bad | Good |
|---|---|---|
| A button starts with a verb and names the object. In a row that already shows the object, the verb can stand alone. A confirmation always keeps the object | "Confirmation" | "Book the van" |
| A link names what opens | "More info" | "Deposit rules for summer rentals" |
| An error says what happened and the way out, beside the thing that broke | "Invalid entry in field 4" | "The clinic is closed on 6 January. Choose another day." |
| An error describes the situation, not the person's fault | "You entered the wrong tax code" | "This tax code has 15 characters. It needs 16." |
| An empty view says what will appear and offers the first step | "No data" | "Tomorrow's orders will be listed here. Add the first one" |
| A placeholder is an example. The label stays visible above it | Placeholder "Enter plate number", no label | Label "Plate number", placeholder "AB 123 CD" |
| A limit is written before the person hits it | "Too many photos", after the upload | "Up to 8 photos", under the field |
| A setting says what happens when it is on | "Disable evening calls" | "Take calls after 18:00" |
| A disabled control has its reason beside it | A gray "Hand over keys" | "Keys can be handed over once the deposit arrives" |
| Cut words that carry nothing | "Please note that your table has been successfully reserved" | "Table for 4 reserved, Friday at 20:30" |

**Case.** Use sentence case for headings, labels, buttons and menus: "Opening hours", not "Opening Hours". Names keep their capitals. If the product already follows another policy, apply that one everywhere.

**Numbers, dates and money.** Format them with `Intl`, passing the market's locale and the business's time zone. The same price is "€1,240.50" in an English product and "1.240,50 €" in an Italian one. `it-IT` leaves out the separator in four-digit amounts unless you set `useGrouping: "always"`. Write the month as a word when 03/04 could be read two ways.

**Plurals and zero.** Each form is a whole sentence with the number inside it, never a word with an "s" glued on. Translators need to move the parts, and some languages have more than two forms. With an ICU message format:

```text
{count, plural, =0 {No bookings yet} one {# booking} other {# bookings}}
```

"No bookings yet" is for a list that has never had any. After a filter, name the filter: "No bookings for the blue room in May".

## Words that mark generated copy

| Sign | Write instead |
|---|---|
| Praise without proof: "seamless", "powerful", "effortless", "next-level" | What it does: "Print all 40 labels in one go" |
| Three adjectives in a row: "Fast, simple and secure" | The one that matters here, as a fact: "Keys ready in 10 minutes" |
| A slogan where a fact fits: "Your smile, reimagined" | "Dental check-ups in Parma, open on Saturdays" |
| "Not just a bakery, but an experience" | What is true: "Sourdough baked at 4:00, sold until it runs out" |
| Exclamation marks and cheering: "Awesome! You're all set!" | The result and what follows: "Contract signed. Pick up the keys on Monday." |
| Every card with a two-word title and a sentence of the same length | Uneven text. Some cards need only a number |

Facts come from the product or its owner. Never invent numbers, reviews or customers to fill a gap: [direction.md](direction.md) and [ux.md](ux.md) already refuse them. Leave the section out and say what is missing.

## Before you finish

Search the strings, message files included, in the product's language.

| Look for | Fix |
|---|---|
| "click here", "clicca qui", "more info", "learn more" | Name the page or document that opens |
| "successfully", "con successo", "please note", "simply" | Delete the word and read the sentence again |
| "oops", "something went wrong", "invalid", "error" alone | What happened, then the way out |
| `!` in interface text | A full stop, or nothing |
| "submit", "confirm", "OK", "yes" as a whole button | The verb of the act, with its object |
| Two words from your term list for the same act | The one you kept |
| "tu" and "Lei" forms in the same product | The form recorded in `DESIGN.md` |
| `+ "s"`, `=== 1 ?`, a sentence joined with `+` | One whole message per plural form |
| `toFixed`, `"€" +`, `toLocaleString()` with no locale | `Intl` with the market's locale |
| An input with a `placeholder` and no label | Add the label, turn the placeholder into an example |
