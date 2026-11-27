"use client";

import { Changelog } from "@/registry/fenix-ui/blocks/changelog";
import { Newsletter } from "@/registry/fenix-ui/blocks/newsletter";

export default function StartupChangelog() {
  return (
    <>
      <Changelog />
      <Newsletter title="Le novità, una volta al mese" description="Ti scriviamo quando esce qualcosa che vale la pena provare." />
    </>
  );
}
