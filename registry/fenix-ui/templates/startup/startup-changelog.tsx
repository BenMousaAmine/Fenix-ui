"use client";

import { Changelog } from "@/registry/fenix-ui/blocks/changelog";
import { Newsletter } from "@/registry/fenix-ui/blocks/newsletter";

export default function StartupChangelog() {
  return (
    <>
      <Changelog />
      <Newsletter title="What's new, once a month" description="We write when we ship something worth trying." />
    </>
  );
}
