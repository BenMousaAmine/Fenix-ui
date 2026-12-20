import AlertWithActions from "@/components/docs/examples/alert-actions";
import AlertAppearances from "@/components/docs/examples/alert-appearances";
import AlertDemo from "@/components/docs/examples/alert-demo";
import ProgressDemo from "@/components/docs/examples/progress-demo";
import ProgressRingDemo from "@/components/docs/examples/progress-ring";
import ProgressTones from "@/components/docs/examples/progress-tones";
import SkeletonDemo from "@/components/docs/examples/skeleton-demo";
import SkeletonTextDemo from "@/components/docs/examples/skeleton-text";
import SpinnerDemo from "@/components/docs/examples/spinner-demo";
import SpinnerSizes from "@/components/docs/examples/spinner-sizes";
import ToastDemo from "@/components/docs/examples/toast-demo";
import type { ComponentDoc } from "@/components/docs/types";

const baseUi = (slug: string) => `https://base-ui.com/react/components/${slug}`;

const tone = `"primary" | "success" | "warning" | "danger"`;

export const feedbackDocs: Record<string, ComponentDoc> = {
  spinner: {
    usage: `import { Spinner } from "@/components/ui/spinner";

<Spinner />`,
    examples: [
      { id: "variants", title: "Variants", description: "Each one slows down or stops when reduced motion is on.", file: "spinner-demo", component: SpinnerDemo },
      { id: "sizes", title: "Size and color", description: "It takes the text color. Set the size with a size class.", file: "spinner-sizes", component: SpinnerSizes },
    ],
    parts: [
      {
        name: "Spinner",
        props: [
          { name: "variant", type: `"ring" | "dots" | "bars" | "orbit" | "pulse"`, default: `"ring"`, description: "The shape of the animation." },
          { name: "label", type: "string", default: `"Loading"`, description: "What screen readers announce." },
        ],
        rest: { label: "the <svg> element" },
      },
    ],
  },
  progress: {
    usage: `import { Progress, ProgressLabel, ProgressValue } from "@/components/ui/progress";

<Progress value={64}>
  <ProgressLabel>Uploading</ProgressLabel>
  <ProgressValue />
</Progress>`,
    examples: [
      { id: "default", title: "Progress", file: "progress-demo", component: ProgressDemo },
      { id: "tones", title: "Tones and sizes", description: "With value={null} the bar keeps moving until the task has a length.", file: "progress-tones", component: ProgressTones },
      { id: "ring", title: "Ring", file: "progress-ring", component: ProgressRingDemo },
    ],
    parts: [
      {
        name: "Progress",
        props: [
          { name: "size", type: `"sm" | "md" | "lg"`, default: `"md"`, description: "Thickness of the bar." },
          { name: "tone", type: tone, default: `"primary"`, description: "Color of the bar." },
          { name: "material", type: `"solid" | "glass"`, default: `"solid"`, description: "glass uses a thin frosted track." },
        ],
        rest: { label: "Base UI Progress", href: baseUi("progress"), source: "@base-ui/react/progress", keys: ["value", "min", "max", "format"] },
      },
      {
        name: "ProgressRing",
        props: [
          { name: "value", type: "number", description: "How far along it is." },
          { name: "label", type: "string", description: "Accessible name, required." },
          { name: "max", type: "number", default: "100", description: "The value of a full ring." },
          { name: "size", type: "number", default: "64", description: "Width and height in pixels." },
          { name: "thickness", type: "number", default: "6", description: "Stroke width in pixels." },
          { name: "tone", type: tone, default: `"primary"`, description: "Color of the ring." },
          { name: "children", type: "ReactNode", default: "the percentage", description: "What to show in the middle." },
        ],
        rest: { label: "the <div> element" },
      },
      { name: "ProgressLabel", props: [], rest: { label: "Base UI Progress.Label", href: baseUi("progress"), source: "@base-ui/react/progress" } },
      { name: "ProgressValue", description: "Shows the formatted value, on the right of the label.", props: [], rest: { label: "Base UI Progress.Value", href: baseUi("progress"), source: "@base-ui/react/progress" } },
    ],
  },
  skeleton: {
    usage: `import { Skeleton } from "@/components/ui/skeleton";

<Skeleton className="h-4 w-48" />`,
    examples: [
      { id: "default", title: "Loading a card", description: "Match the shapes of the content that will replace it.", file: "skeleton-demo", component: SkeletonDemo },
      { id: "text", title: "Same height as the text", description: "SkeletonText takes the line height of the text class you give it, so nothing moves when the content arrives.", file: "skeleton-text", component: SkeletonTextDemo },
    ],
    parts: [
      { name: "Skeleton", description: "Hidden from screen readers. Announce the loading state elsewhere.", props: [], rest: { label: "the <div> element" } },
      {
        name: "SkeletonText",
        description: "One line of text. Use the same text class as the real line.",
        props: [
          { name: "width", type: "string", default: `"w-full"`, description: "Width class of the bar." },
          { name: "className", type: "string", description: "The text class of the line it stands for." },
        ],
      },
    ],
  },
  alert: {
    usage: `import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";

<Alert tone="success">
  <AlertTitle>Payment received</AlertTitle>
  <AlertDescription>$1,250.00 is in your balance.</AlertDescription>
</Alert>`,
    examples: [
      { id: "tones", title: "Tones", description: "Warning and danger use role=\"alert\", the others role=\"status\".", file: "alert-demo", component: AlertDemo },
      { id: "appearances", title: "Outline and solid", file: "alert-appearances", component: AlertAppearances },
      { id: "actions", title: "Actions and dismiss", description: "onClose adds the close button.", file: "alert-actions", component: AlertWithActions },
    ],
    parts: [
      {
        name: "Alert",
        props: [
          { name: "tone", type: `"neutral" | "info" | "success" | "warning" | "danger"`, default: `"info"`, description: "Color and icon." },
          { name: "appearance", type: `"soft" | "outline" | "solid"`, default: `"soft"`, description: "How strong the color is." },
          { name: "icon", type: "ReactNode | false", description: "Replaces the icon of the tone, or hides it with false." },
          { name: "onClose", type: "() => void", description: "Shows a close button that calls it." },
          { name: "closeLabel", type: "string", default: `"Dismiss alert"`, description: "Accessible name of the close button." },
        ],
        rest: { label: "the <div> element" },
      },
      { name: "AlertActions", description: "A row of buttons under the description.", props: [], rest: { label: "the <div> element" } },
    ],
  },
  toast: {
    usage: `import { toast, Toaster } from "@/components/ui/toast";

<Toaster position="bottom-right" />

toast.success("Changes saved");`,
    examples: [{ id: "default", title: "Toasts", description: "Swipe a toast to dismiss it. Hover the stack to spread it out.", file: "toast-demo", component: ToastDemo }],
    parts: [
      {
        name: "Toaster",
        description: "Render it once, in the root layout. Then call toast(), toast.success(), toast.error() or toast.promise() from anywhere.",
        props: [],
        rest: { label: "Sonner Toaster", href: "https://sonner.emilkowal.ski/toaster", source: "sonner", keys: ["position", "richColors", "expand", "closeButton", "duration", "visibleToasts"] },
      },
    ],
  },
};
