import CalendarDemo from "@/components/docs/examples/calendar-demo";
import CalendarDropdown from "@/components/docs/examples/calendar-dropdown";
import CalendarRange from "@/components/docs/examples/calendar-range";
import CheckboxDemo from "@/components/docs/examples/checkbox-demo";
import CheckboxSelectAll from "@/components/docs/examples/checkbox-select-all";
import ChoiceCardCheckbox from "@/components/docs/examples/choice-card-checkbox";
import ChoiceCardDemo from "@/components/docs/examples/choice-card-demo";
import ChoiceCardIndicator from "@/components/docs/examples/choice-card-indicator";
import ComboboxDemo from "@/components/docs/examples/combobox-demo";
import ComboboxMultiple from "@/components/docs/examples/combobox-multiple";
import DatePickerDemo from "@/components/docs/examples/date-picker-demo";
import DateRangePickerDemo from "@/components/docs/examples/date-range-picker";
import FieldDemo from "@/components/docs/examples/field-demo";
import FieldWithError from "@/components/docs/examples/field-error";
import InputAppearances from "@/components/docs/examples/input-appearances";
import InputDemo from "@/components/docs/examples/input-demo";
import InputSizes from "@/components/docs/examples/input-sizes";
import LabelDemo from "@/components/docs/examples/label-demo";
import NumberInputDemo from "@/components/docs/examples/number-input-demo";
import NumberInputFormat from "@/components/docs/examples/number-input-format";
import OtpInputDemo from "@/components/docs/examples/otp-input-demo";
import OtpInputPin from "@/components/docs/examples/otp-input-pin";
import RadioGroupDemo from "@/components/docs/examples/radio-group-demo";
import RadioGroupDescriptions from "@/components/docs/examples/radio-group-descriptions";
import SelectDemo from "@/components/docs/examples/select-demo";
import SelectGroups from "@/components/docs/examples/select-groups";
import SliderDemo from "@/components/docs/examples/slider-demo";
import SliderGlass from "@/components/docs/examples/slider-glass";
import SliderRange from "@/components/docs/examples/slider-range";
import SwitchDemo from "@/components/docs/examples/switch-demo";
import SwitchGlass from "@/components/docs/examples/switch-glass";
import SwitchSizes from "@/components/docs/examples/switch-sizes";
import TextareaDemo from "@/components/docs/examples/textarea-demo";
import type { ComponentDoc, DocProp } from "@/components/docs/types";

const baseUi = (slug: string) => `https://base-ui.com/react/components/${slug}`;

const side = `"top" | "right" | "bottom" | "left" | "inline-start" | "inline-end"`;
const align = `"start" | "center" | "end"`;

const choiceProps: ReadonlyArray<DocProp> = [
  { name: "label", type: "ReactNode", description: "The main line of the card." },
  { name: "description", type: "ReactNode", description: "A second, quieter line under the label." },
  { name: "icon", type: "ReactNode", description: "Shown in a tile before the text. It turns blue when the card is chosen." },
  { name: "aside", type: "ReactNode", description: "Shown at the end of the label line, for a price or a count." },
  { name: "indicator", type: `"start" | "end" | "none"`, default: `"end"`, description: "Where the radio dot or the checkmark goes, or none to rely on the border alone." },
];

const pickerProps = (placeholder: string): ReadonlyArray<DocProp> => [
  { name: "placeholder", type: "string", default: `"${placeholder}"`, description: "Shown until a date is picked." },
  { name: "locale", type: "Partial<Locale>", description: "A date-fns locale for the label and the calendar." },
  { name: "className", type: "string", description: "Classes for the button that opens the calendar." },
  { name: "disabled", type: "boolean", default: "false", description: "Stops the calendar from opening." },
];

export const formsDocs: Record<string, ComponentDoc> = {
  label: {
    usage: `import { Label } from "@/components/ui/label";

<Label htmlFor="name">Full name</Label>`,
    examples: [{ id: "default", title: "Labels", file: "label-demo", component: LabelDemo }],
    parts: [{ name: "Label", description: "Wrap a checkbox, radio or switch to make the text clickable too.", props: [], rest: { label: "the <label> element" } }],
  },
  input: {
    usage: `import { Input } from "@/components/ui/input";

<Input type="email" placeholder="name@company.com" />`,
    examples: [
      { id: "default", title: "Email", file: "input-demo", component: InputDemo },
      { id: "sizes", title: "Sizes and disabled", file: "input-sizes", component: InputSizes },
      { id: "appearances", title: "Appearances", description: "Filled drops the border, glass is made of the frosted material for fields over pictures.", file: "input-appearances", component: InputAppearances, backdrop: "aurora" },
    ],
    parts: [
      {
        name: "Input",
        props: [
          { name: "size", type: `"sm" | "md" | "lg"`, default: `"md"`, description: "Height, padding and text size." },
          { name: "appearance", type: `"default" | "filled" | "glass"`, default: `"default"`, description: "filled has no border, glass is made of the frosted material." },
        ],
        rest: { label: "Base UI Input", href: baseUi("input"), source: "@base-ui/react/input", keys: ["value", "defaultValue", "onValueChange"] },
      },
    ],
  },
  textarea: {
    usage: `import { Textarea } from "@/components/ui/textarea";

<Textarea placeholder="Write a note" />`,
    examples: [{ id: "default", title: "Notes", file: "textarea-demo", component: TextareaDemo }],
    parts: [{ name: "Textarea", description: "It grows with what you type, from a height of 5rem.", props: [], rest: { label: "the <textarea> element" } }],
  },
  field: {
    usage: `import { Field, FieldDescription, FieldLabel } from "@/components/ui/field";

<Field>
  <FieldLabel>Workspace name</FieldLabel>
  <Input />
  <FieldDescription>Every team member can see it.</FieldDescription>
</Field>`,
    examples: [
      { id: "default", title: "Label and hint", file: "field-demo", component: FieldDemo },
      { id: "errors", title: "Errors", description: "Each FieldError shows for one kind of problem, checked by the browser or by your validate function.", file: "field-error", component: FieldWithError },
    ],
    parts: [
      {
        name: "Field",
        description: "Connects the label, the control, the hint and the errors, with the right ids and ARIA attributes.",
        props: [],
        rest: { label: "Base UI Field", href: baseUi("field"), source: "@base-ui/react/field", keys: ["name", "invalid", "disabled", "validate", "validationMode"] },
      },
      { name: "FieldLabel", props: [], rest: { label: "Base UI Field.Label", href: baseUi("field"), source: "@base-ui/react/field" } },
      { name: "FieldDescription", props: [], rest: { label: "Base UI Field.Description", href: baseUi("field"), source: "@base-ui/react/field" } },
      { name: "FieldError", props: [], rest: { label: "Base UI Field.Error", href: baseUi("field"), source: "@base-ui/react/field", keys: ["match"] } },
    ],
  },
  checkbox: {
    usage: `import { Checkbox } from "@/components/ui/checkbox";

<Label>
  <Checkbox defaultChecked />
  Email me the weekly digest
</Label>`,
    examples: [
      { id: "default", title: "States", file: "checkbox-demo", component: CheckboxDemo },
      { id: "select-all", title: "Select all", description: "A parent checkbox that is indeterminate while only some of its children are checked.", file: "checkbox-select-all", component: CheckboxSelectAll },
    ],
    parts: [
      {
        name: "Checkbox",
        description: "The checkmark and the dash enter with the micro spring.",
        props: [],
        rest: { label: "Base UI Checkbox", href: baseUi("checkbox"), source: "@base-ui/react/checkbox", keys: ["checked", "defaultChecked", "onCheckedChange", "indeterminate", "disabled", "name"] },
      },
    ],
  },
  "radio-group": {
    usage: `import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";

<RadioGroup defaultValue="monthly">
  <Label>
    <RadioGroupItem value="monthly" />
    Monthly billing
  </Label>
</RadioGroup>`,
    examples: [
      { id: "default", title: "Billing", file: "radio-group-demo", component: RadioGroupDemo },
      { id: "descriptions", title: "With descriptions", file: "radio-group-descriptions", component: RadioGroupDescriptions },
    ],
    parts: [
      { name: "RadioGroup", props: [], rest: { label: "Base UI Radio Group", href: baseUi("radio"), source: "@base-ui/react/radio-group", keys: ["value", "defaultValue", "onValueChange", "disabled", "name"] } },
      { name: "RadioGroupItem", props: [], rest: { label: "Base UI Radio", href: baseUi("radio"), source: "@base-ui/react/radio", keys: ["value", "disabled"] } },
    ],
  },
  "choice-card": {
    usage: `import { RadioCard, RadioCardGroup } from "@/components/ui/choice-card";

<RadioCardGroup defaultValue="pro">
  <RadioCard value="pro" label="Pro" description="Unlimited projects" aside="$12" />
</RadioCardGroup>`,
    examples: [
      { id: "radio", title: "Plans", file: "choice-card-demo", component: ChoiceCardDemo },
      { id: "checkbox", title: "Several choices", description: "CheckboxCard works like a checkbox, so any number can be chosen.", file: "choice-card-checkbox", component: ChoiceCardCheckbox },
      { id: "indicator", title: "Indicator", description: "The dot can go at the start, at the end, or nowhere, with an icon instead.", file: "choice-card-indicator", component: ChoiceCardIndicator },
    ],
    parts: [
      { name: "RadioCardGroup", props: [], rest: { label: "Base UI Radio Group", href: baseUi("radio"), source: "@base-ui/react/radio-group", keys: ["value", "defaultValue", "onValueChange", "disabled"] } },
      { name: "RadioCard", props: choiceProps, rest: { label: "Base UI Radio", href: baseUi("radio"), source: "@base-ui/react/radio", keys: ["value", "disabled"] } },
      { name: "CheckboxCard", props: choiceProps, rest: { label: "Base UI Checkbox", href: baseUi("checkbox"), source: "@base-ui/react/checkbox", keys: ["checked", "defaultChecked", "onCheckedChange", "disabled"] } },
    ],
  },
  switch: {
    usage: `import { Switch } from "@/components/ui/switch";

<Label>
  <Switch defaultChecked />
  Automatic updates
</Label>`,
    examples: [
      { id: "default", title: "Settings", file: "switch-demo", component: SwitchDemo },
      { id: "sizes", title: "Sizes and disabled", file: "switch-sizes", component: SwitchSizes },
      { id: "glass", title: "Glass", description: "The glass material is for switches over pictures, like in a control center.", file: "switch-glass", component: SwitchGlass, backdrop: "dusk" },
    ],
    parts: [
      {
        name: "Switch",
        props: [
          { name: "size", type: `"sm" | "md" | "lg"`, default: `"md"`, description: "The size of the track and the thumb." },
          { name: "material", type: `"solid" | "glass"`, default: `"solid"`, description: "glass makes the track of the frosted material." },
        ],
        rest: { label: "Base UI Switch", href: baseUi("switch"), source: "@base-ui/react/switch", keys: ["checked", "defaultChecked", "onCheckedChange", "disabled", "name"] },
      },
    ],
  },
  select: {
    usage: `import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";

<Select items={currencies} defaultValue="usd">
  <SelectTrigger>
    <SelectValue />
  </SelectTrigger>
  <SelectContent>
    <SelectItem value="usd">US dollar</SelectItem>
  </SelectContent>
</Select>`,
    examples: [
      { id: "default", title: "Currency", file: "select-demo", component: SelectDemo },
      { id: "groups", title: "Groups", description: "SelectGroup, SelectLabel and SelectSeparator organize a long list.", file: "select-groups", component: SelectGroups },
    ],
    parts: [
      { name: "Select", props: [], rest: { label: "Base UI Select", href: baseUi("select"), source: "@base-ui/react/select", keys: ["items", "value", "defaultValue", "onValueChange", "multiple", "disabled"] } },
      {
        name: "SelectTrigger",
        props: [{ name: "size", type: `"sm" | "md"`, default: `"md"`, description: "Height and text size of the button." }],
        rest: { label: "Base UI Select.Trigger", href: baseUi("select"), source: "@base-ui/react/select" },
      },
      {
        name: "SelectContent",
        description: "The frosted popup. It grows out of the trigger.",
        props: [
          { name: "side", type: side, default: `"bottom"`, description: "Which side of the trigger it opens on." },
          { name: "sideOffset", type: "number", default: "6", description: "Distance from the trigger, in pixels." },
          { name: "align", type: align, default: `"start"`, description: "How it lines up with the trigger." },
          { name: "alignOffset", type: "number", default: "0", description: "Extra shift along the trigger, in pixels." },
          { name: "alignItemWithTrigger", type: "boolean", default: "false", description: "Opens over the trigger with the selected item on top of it, like macOS menus." },
        ],
        rest: { label: "Base UI Select.Popup", href: baseUi("select"), source: "@base-ui/react/select" },
      },
      { name: "SelectItem", props: [], rest: { label: "Base UI Select.Item", href: baseUi("select"), source: "@base-ui/react/select", keys: ["value", "disabled"] } },
    ],
  },
  slider: {
    usage: `import { Slider } from "@/components/ui/slider";

<Slider defaultValue={40} aria-label="Volume" />`,
    examples: [
      { id: "default", title: "Volume", file: "slider-demo", component: SliderDemo },
      { id: "range", title: "Range", description: "Two values make two thumbs. minStepsBetweenValues keeps them apart.", file: "slider-range", component: SliderRange },
      { id: "glass", title: "Glass", file: "slider-glass", component: SliderGlass, backdrop: "aurora" },
    ],
    parts: [
      {
        name: "Slider",
        description: "One thumb for each value.",
        props: [{ name: "material", type: `"solid" | "glass"`, default: `"solid"`, description: "glass makes the track of the frosted material." }],
        rest: { label: "Base UI Slider", href: baseUi("slider"), source: "@base-ui/react/slider", keys: ["value", "defaultValue", "onValueChange", "onValueCommitted", "min", "max", "step", "minStepsBetweenValues", "orientation", "disabled"] },
      },
    ],
  },
  "number-input": {
    usage: `import { NumberInput } from "@/components/ui/number-input";

<NumberInput defaultValue={5} min={1} max={50} />`,
    examples: [
      { id: "default", title: "Seats", file: "number-input-demo", component: NumberInputDemo },
      { id: "format", title: "Currency and percent", description: "format takes Intl.NumberFormat options. Arrow keys, the wheel and the buttons all step.", file: "number-input-format", component: NumberInputFormat },
    ],
    parts: [
      {
        name: "NumberInput",
        props: [],
        rest: { label: "Base UI Number Field", href: baseUi("number-field"), source: "@base-ui/react/number-field", keys: ["value", "defaultValue", "onValueChange", "min", "max", "step", "format", "disabled"] },
      },
    ],
  },
  "otp-input": {
    usage: `import { OtpInput } from "@/components/ui/otp-input";

<OtpInput aria-label="6-digit verification code" />`,
    examples: [
      { id: "default", title: "Verification code", description: "Pasting a whole code fills every box.", file: "otp-input-demo", component: OtpInputDemo },
      { id: "pin", title: "PIN", file: "otp-input-pin", component: OtpInputPin },
    ],
    parts: [
      {
        name: "OtpInput",
        props: [
          { name: "length", type: "number", default: "6", description: "How many digits the code has." },
          { name: "groupSize", type: "number", default: "3", description: "Puts a dash every so many digits. 0 removes it." },
        ],
        rest: { label: "Base UI OTP Field", href: baseUi("otp-field"), source: "@base-ui/react/otp-field", keys: ["value", "defaultValue", "onValueChange", "onValueComplete", "disabled"] },
      },
    ],
  },
  calendar: {
    usage: `import { Calendar } from "@/components/ui/calendar";

<Calendar mode="single" selected={date} onSelect={setDate} />`,
    examples: [
      { id: "default", title: "One date", file: "calendar-demo", component: CalendarDemo },
      { id: "range", title: "A range over two months", file: "calendar-range", component: CalendarRange },
      { id: "dropdown", title: "Month and year menus", description: "For dates far from today, like a birthday.", file: "calendar-dropdown", component: CalendarDropdown },
    ],
    parts: [
      {
        name: "Calendar",
        description: "Built on React DayPicker, with Fenix buttons and colors.",
        props: [
          { name: "showOutsideDays", type: "boolean", default: "true", description: "Shows the days of the previous and next month in the first and last week." },
          { name: "captionLayout", type: `"label" | "dropdown" | "dropdown-months" | "dropdown-years"`, default: `"label"`, description: "A plain title, or menus to jump to a month and a year." },
        ],
        rest: { label: "React DayPicker", href: "https://daypicker.dev/api/type-aliases/DayPickerProps", source: "react-day-picker", keys: ["mode", "selected", "onSelect", "numberOfMonths", "defaultMonth", "startMonth", "endMonth", "disabled", "locale"] },
      },
    ],
  },
  "date-picker": {
    usage: `import { DatePicker } from "@/components/ui/date-picker";

<DatePicker value={date} onValueChange={setDate} />`,
    examples: [
      { id: "default", title: "One date", file: "date-picker-demo", component: DatePickerDemo },
      { id: "range", title: "A range", description: "DateRangePicker shows two months side by side on larger screens.", file: "date-range-picker", component: DateRangePickerDemo },
    ],
    parts: [
      {
        name: "DatePicker",
        description: "A button that opens a calendar and closes once a date is picked. It takes only these props.",
        props: [
          { name: "value", type: "Date", description: "The picked date." },
          { name: "onValueChange", type: "(value: Date | undefined) => void", description: "Called when a date is picked." },
          ...pickerProps("Pick a date"),
        ],
      },
      {
        name: "DateRangePicker",
        description: "The same button for a start and an end date. It takes only these props.",
        props: [
          { name: "value", type: "DateRange", description: "The picked range, with from and to." },
          { name: "onValueChange", type: "(value: DateRange | undefined) => void", description: "Called as the start and the end are picked." },
          ...pickerProps("Pick a date range"),
          { name: "months", type: "number", default: "2", description: "How many months the calendar shows." },
        ],
      },
    ],
  },
  combobox: {
    usage: `import { Combobox, ComboboxContent, ComboboxInput, ComboboxItem, ComboboxList } from "@/components/ui/combobox";

<Combobox items={cities}>
  <ComboboxInput placeholder="Search a city" />
  <ComboboxContent>
    <ComboboxList>
      {(city: string) => <ComboboxItem key={city} value={city}>{city}</ComboboxItem>}
    </ComboboxList>
  </ComboboxContent>
</Combobox>`,
    examples: [
      { id: "default", title: "Search a city", file: "combobox-demo", component: ComboboxDemo },
      { id: "multiple", title: "Several, as chips", description: "With multiple, the choices become chips that Backspace removes.", file: "combobox-multiple", component: ComboboxMultiple },
    ],
    parts: [
      { name: "Combobox", props: [], rest: { label: "Base UI Combobox", href: baseUi("combobox"), source: "@base-ui/react/combobox", keys: ["items", "value", "defaultValue", "onValueChange", "multiple"] } },
      {
        name: "ComboboxInput",
        props: [
          { name: "showClear", type: "boolean", default: "false", description: "Adds a button that clears the text and the value." },
          { name: "showTrigger", type: "boolean", default: "true", description: "Adds a button that opens the list." },
          { name: "wrapperClassName", type: "string", description: "Classes for the wrapper around the input and its buttons, for example to change the width." },
        ],
        rest: { label: "Base UI Combobox.Input", href: baseUi("combobox"), source: "@base-ui/react/combobox" },
      },
      {
        name: "ComboboxContent",
        props: [
          { name: "side", type: side, default: `"bottom"`, description: "Which side of the input it opens on." },
          { name: "sideOffset", type: "number", default: "6", description: "Distance from the input, in pixels." },
          { name: "align", type: align, default: `"start"`, description: "How it lines up with the input." },
          { name: "alignOffset", type: "number", default: "0", description: "Extra shift along the input, in pixels." },
          { name: "anchor", type: "RefObject<HTMLElement | null>", description: "What the popup lines up with. Pass the ref from useComboboxAnchor when you use chips." },
        ],
        rest: { label: "Base UI Combobox.Popup", href: baseUi("combobox"), source: "@base-ui/react/combobox" },
      },
      { name: "ComboboxItem", props: [], rest: { label: "Base UI Combobox.Item", href: baseUi("combobox"), source: "@base-ui/react/combobox", keys: ["value", "disabled"] } },
      {
        name: "ComboboxChips",
        description: "The field for several choices: the chips and the input together.",
        props: [],
        rest: { label: "Base UI Combobox.Chips", href: baseUi("combobox"), source: "@base-ui/react/combobox" },
      },
    ],
  },
};
