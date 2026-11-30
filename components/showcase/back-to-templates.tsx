import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export function BackToTemplates() {
  return (
    <Link href="/templates" data-material="frosted-thick" className="fixed bottom-20 left-1/2 -translate-x-1/2 md:bottom-4 z-[var(--fenix-z-toast)] inline-flex items-center gap-2 rounded-full px-4 py-2 text-footnote font-medium shadow-lg">
      <ArrowLeft className="size-4" />
      Templates
    </Link>
  );
}
