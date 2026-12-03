import { actionsDocs } from "@/components/docs/actions";
import { contentDocs } from "@/components/docs/content";
import { dataDocs } from "@/components/docs/data";
import { feedbackDocs } from "@/components/docs/feedback";
import { formsDocs } from "@/components/docs/forms";
import { mediaDocs } from "@/components/docs/media";
import { navigationDocs } from "@/components/docs/navigation";
import { overlaysDocs } from "@/components/docs/overlays";
import type { ComponentDoc } from "@/components/docs/types";

export const componentDocs: Record<string, ComponentDoc> = { ...actionsDocs, ...formsDocs, ...overlaysDocs, ...navigationDocs, ...dataDocs, ...feedbackDocs, ...contentDocs, ...mediaDocs };
