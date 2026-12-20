"use client";

import { CalendarDays, Fingerprint, GitPullRequest, History, KeyRound, LockKeyhole, MessagesSquare, Star } from "lucide-react";
import { About } from "@/registry/fenix-ui/blocks/about";
import { BentoGrid } from "@/registry/fenix-ui/blocks/bento-grid";
import { CaseStudies } from "@/registry/fenix-ui/blocks/case-studies";
import { CodeSection } from "@/registry/fenix-ui/blocks/code-section";
import { Community } from "@/registry/fenix-ui/blocks/community";
import { Comparison } from "@/registry/fenix-ui/blocks/comparison";
import { ContentSection } from "@/registry/fenix-ui/blocks/content-section";
import { demoBrands } from "@/registry/fenix-ui/blocks/demo-logos";
import { EventSchedule } from "@/registry/fenix-ui/blocks/event-schedule";
import { Experience } from "@/registry/fenix-ui/blocks/experience";
import { FeatureGrid } from "@/registry/fenix-ui/blocks/feature-grid";
import { FeatureTabs } from "@/registry/fenix-ui/blocks/feature-tabs";
import { HowItWorks } from "@/registry/fenix-ui/blocks/how-it-works";
import { InstallCommand } from "@/registry/fenix-ui/blocks/install-command";
import { IntegrationsOrbit } from "@/registry/fenix-ui/blocks/integrations-orbit";
import { Press } from "@/registry/fenix-ui/blocks/press";
import { PricingCalculator } from "@/registry/fenix-ui/blocks/pricing-calculator";
import { Resources } from "@/registry/fenix-ui/blocks/resources";
import { Roadmap } from "@/registry/fenix-ui/blocks/roadmap";
import { ScrollFeatures } from "@/registry/fenix-ui/blocks/scroll-features";
import { Security } from "@/registry/fenix-ui/blocks/security";
import { Services } from "@/registry/fenix-ui/blocks/services";
import { Stats } from "@/registry/fenix-ui/blocks/stats";
import { UseCases } from "@/registry/fenix-ui/blocks/use-cases";
import { BlockFrame } from "@/components/showcase/blocks-frame";

const sampleStats = [
  { value: 4200, label: "sample customers", suffix: "+" },
  { value: 1.8, label: "sample volume", prefix: "$", suffix: "M", decimals: 1 },
  { value: 99.95, label: "sample uptime", suffix: "%", decimals: 2 },
  { value: 38, label: "sample countries" },
];

const sampleSecurity = [
  { icon: LockKeyhole, title: "Encryption", text: "Say what you encrypt, and how." },
  { icon: KeyRound, title: "Single sign-on", text: "Name the identity providers you support." },
  { icon: History, title: "Audit log", text: "Say what you record and for how long." },
  { icon: Fingerprint, title: "Two-factor authentication", text: "Say who has to use it." },
];

const sampleAbout = [
  { value: "2019", label: "sample founding year" },
  { value: "48", label: "sample team size" },
  { value: "3", label: "sample offices" },
  { value: "12", label: "sample countries" },
];

const sampleCommunity = [
  { icon: Star, value: "1.2k", label: "sample stars" },
  { icon: MessagesSquare, value: "640", label: "sample members" },
  { icon: GitPullRequest, value: "85", label: "sample contributors" },
  { icon: CalendarDays, value: "Monthly", label: "sample meetups" },
];

const sampleCases = demoBrands.slice(0, 3).map((brand, index) => ({
  brand,
  sector: ["E-commerce", "Logistics", "Agency"][index] ?? "",
  metric: ["+38%", "−12 h", "3×"][index] ?? "",
  metricLabel: "sample result",
  quote: "A real sentence from your customer goes here.",
  href: "#",
  hue: [262, 200, 320][index] ?? 262,
}));

const blocks = [
  { name: "feature-grid", title: "Feature grid", node: <FeatureGrid /> },
  { name: "bento-grid", title: "Bento grid", node: <BentoGrid /> },
  { name: "feature-tabs", title: "Feature tabs", node: <FeatureTabs /> },
  { name: "scroll-features", title: "Scroll story", node: <ScrollFeatures /> },
  { name: "stats", title: "Stats", node: <Stats title="Your numbers" description="Sample values. The block shows only what you pass." stats={sampleStats} /> },
  { name: "how-it-works", title: "How it works", node: <HowItWorks /> },
  { name: "integrations-orbit", title: "Integrations orbit", node: <IntegrationsOrbit /> },
  { name: "comparison", title: "Comparison", node: <Comparison /> },
  { name: "install-command", title: "Install command", node: <InstallCommand /> },
  { name: "pricing-calculator", title: "Pricing calculator", node: <PricingCalculator /> },
  { name: "roadmap", title: "Public roadmap", node: <Roadmap /> },
  { name: "press", title: "Awards and press", node: <Press /> },
  { name: "content-section", title: "Content section", node: <ContentSection /> },
  { name: "about", title: "About", node: <About stats={sampleAbout} investors={demoBrands.slice(5, 9)} investorsTitle="Your investors or partners" /> },
  { name: "case-studies", title: "Case studies", node: <CaseStudies cases={sampleCases} /> },
  { name: "services", title: "Services", node: <Services /> },
  { name: "use-cases", title: "Use cases by industry", node: <UseCases /> },
  { name: "code-section", title: "Code section", node: <CodeSection /> },
  { name: "community", title: "Community", node: <Community stats={sampleCommunity} contributors={48} /> },
  { name: "security", title: "Security and compliance", node: <Security features={sampleSecurity} cta={{ label: "Visit the trust center", href: "#" }} /> },
  { name: "resources", title: "Resources", node: <Resources /> },
  { name: "experience", title: "Experience", node: <Experience /> },
  { name: "event-schedule", title: "Event schedule", node: <EventSchedule /> },
] as const;

export function BlocksStory() {
  return (
    <div>
      {blocks.map((block) => (
        <BlockFrame key={block.name} name={block.name} title={block.title}>
          {block.node}
        </BlockFrame>
      ))}
    </div>
  );
}
