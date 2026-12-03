import type { ComponentType } from "react";
import type { GlassWallpaper } from "@/registry/fenix-ui/effects/glass-scene";

export type DocProp = {
  name: string;
  type: string;
  default?: string;
  description: string;
};

export type DocRest = {
  label: string;
  href?: string;
  source?: string;
  keys?: ReadonlyArray<string>;
};

export type DocPart = {
  name: string;
  description?: string;
  props: ReadonlyArray<DocProp>;
  rest?: DocRest;
};

export type DocExample = {
  id: string;
  title: string;
  description?: string;
  file: string;
  component: ComponentType;
  backdrop?: GlassWallpaper;
};

export type ComponentDoc = {
  usage: string;
  examples: ReadonlyArray<DocExample>;
  parts: ReadonlyArray<DocPart>;
};
