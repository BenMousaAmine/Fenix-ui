"use client";

import type { ComponentType, ReactNode } from "react";
import dynamic from "next/dynamic";
import type { TemplateSlug } from "@/components/showcase/templates-meta";

const AssistantAgents = dynamic(() => import("@/registry/fenix-ui/templates/assistant/assistant-agents"));
const AssistantChat = dynamic(() => import("@/registry/fenix-ui/templates/assistant/assistant-chat"));
const AssistantImages = dynamic(() => import("@/registry/fenix-ui/templates/assistant/assistant-images"));
const AssistantShell = dynamic(() => import("@/registry/fenix-ui/templates/assistant/assistant-shell").then((module) => module.AssistantShell));
const AssistantUsage = dynamic(() => import("@/registry/fenix-ui/templates/assistant/assistant-usage"));
const AssistantVoice = dynamic(() => import("@/registry/fenix-ui/templates/assistant/assistant-voice"));
const BankCards = dynamic(() => import("@/registry/fenix-ui/templates/bank/bank-cards"));
const BankAccount = dynamic(() => import("@/registry/fenix-ui/templates/bank/bank-account"));
const BankInvoices = dynamic(() => import("@/registry/fenix-ui/templates/bank/bank-invoices"));
const BankInvestments = dynamic(() => import("@/registry/fenix-ui/templates/bank/bank-investments"));
const BankPayments = dynamic(() => import("@/registry/fenix-ui/templates/bank/bank-payments"));
const BankShell = dynamic(() => import("@/registry/fenix-ui/templates/bank/bank-shell").then((module) => module.BankShell));
const CreatorExplore = dynamic(() => import("@/registry/fenix-ui/templates/creator/creator-explore"));
const CreatorFeed = dynamic(() => import("@/registry/fenix-ui/templates/creator/creator-feed"));
const CreatorMedia = dynamic(() => import("@/registry/fenix-ui/templates/creator/creator-media"));
const CreatorProfile = dynamic(() => import("@/registry/fenix-ui/templates/creator/creator-profile"));
const CreatorShell = dynamic(() => import("@/registry/fenix-ui/templates/creator/creator-shell").then((module) => module.CreatorShell));
const CreatorAnalytics = dynamic(() => import("@/registry/fenix-ui/templates/creator/creator-analytics"));
const StoreAccount = dynamic(() => import("@/registry/fenix-ui/templates/store/store-account"));
const StoreCategory = dynamic(() => import("@/registry/fenix-ui/templates/store/store-category"));
const StoreCheckout = dynamic(() => import("@/registry/fenix-ui/templates/store/store-checkout"));
const StoreHome = dynamic(() => import("@/registry/fenix-ui/templates/store/store-home"));
const StoreProduct = dynamic(() => import("@/registry/fenix-ui/templates/store/store-product"));
const StoreReturns = dynamic(() => import("@/registry/fenix-ui/templates/store/store-returns"));
const StoreShell = dynamic(() => import("@/registry/fenix-ui/templates/store/store-shell").then((module) => module.StoreShell));
const StartupLogin = dynamic(() => import("@/registry/fenix-ui/templates/startup/startup-login"));
const StartupArticle = dynamic(() => import("@/registry/fenix-ui/templates/startup/startup-article"));
const StartupBlog = dynamic(() => import("@/registry/fenix-ui/templates/startup/startup-blog"));
const StartupChangelog = dynamic(() => import("@/registry/fenix-ui/templates/startup/startup-changelog"));
const StartupContact = dynamic(() => import("@/registry/fenix-ui/templates/startup/startup-contact"));
const StartupHome = dynamic(() => import("@/registry/fenix-ui/templates/startup/startup-home"));
const StartupPricing = dynamic(() => import("@/registry/fenix-ui/templates/startup/startup-pricing"));
const StartupShell = dynamic(() => import("@/registry/fenix-ui/templates/startup/startup-shell").then((module) => module.StartupShell));
const WorkspaceCustomers = dynamic(() => import("@/registry/fenix-ui/templates/workspace/workspace-customers"));
const WorkspaceBilling = dynamic(() => import("@/registry/fenix-ui/templates/workspace/workspace-billing"));
const WorkspaceSettings = dynamic(() => import("@/registry/fenix-ui/templates/workspace/workspace-settings"));
const WorkspaceIntegrations = dynamic(() => import("@/registry/fenix-ui/templates/workspace/workspace-integrations"));
const WorkspaceOverview = dynamic(() => import("@/registry/fenix-ui/templates/workspace/workspace-overview"));
const WorkspaceCustomerDetail = dynamic(() => import("@/registry/fenix-ui/templates/workspace/workspace-customer-detail"));
const WorkspaceShell = dynamic(() => import("@/registry/fenix-ui/templates/workspace/workspace-shell").then((module) => module.WorkspaceShell));

type Shell = ComponentType<{ base: string; children: ReactNode }>;

const shells: Record<TemplateSlug, Shell> = {
  startup: StartupShell,
  workspace: WorkspaceShell,
  store: StoreShell,
  bank: BankShell,
  assistant: AssistantShell,
  creator: CreatorShell,
};

const views: Record<TemplateSlug, Record<string, ComponentType>> = {
  startup: { "/": StartupHome, "/pricing": StartupPricing, "/changelog": StartupChangelog, "/blog": StartupBlog, "/blog/article": StartupArticle, "/contact": StartupContact, "/login": StartupLogin },
  workspace: { "/": WorkspaceOverview, "/customers": WorkspaceCustomers, "/customers/detail": WorkspaceCustomerDetail, "/integrations": WorkspaceIntegrations, "/billing": WorkspaceBilling, "/settings": WorkspaceSettings },
  store: { "/": StoreHome, "/category": StoreCategory, "/product": StoreProduct, "/checkout": StoreCheckout, "/account": StoreAccount, "/returns": StoreReturns },
  bank: { "/": BankAccount, "/cards": BankCards, "/payments": BankPayments, "/investments": BankInvestments, "/invoices": BankInvoices },
  assistant: { "/": AssistantChat, "/images": AssistantImages, "/agents": AssistantAgents, "/voice": AssistantVoice, "/usage": AssistantUsage },
  creator: { "/": CreatorFeed, "/profile": CreatorProfile, "/explore": CreatorExplore, "/media": CreatorMedia, "/analytics": CreatorAnalytics },
};

export function TemplateShell({ template, base, children }: { template: TemplateSlug; base: string; children: ReactNode }) {
  const Shell = shells[template];
  return <Shell base={base}>{children}</Shell>;
}

export function TemplateView({ template, path }: { template: TemplateSlug; path: string }) {
  const View = views[template][path];
  return View ? <View /> : null;
}
