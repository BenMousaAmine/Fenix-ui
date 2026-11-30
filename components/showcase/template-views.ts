import type { ComponentType, ReactNode } from "react";
import AssistantAgents from "@/registry/fenix-ui/templates/assistant/assistant-agents";
import AssistantChat from "@/registry/fenix-ui/templates/assistant/assistant-chat";
import AssistantImages from "@/registry/fenix-ui/templates/assistant/assistant-images";
import { AssistantShell } from "@/registry/fenix-ui/templates/assistant/assistant-shell";
import AssistantUsage from "@/registry/fenix-ui/templates/assistant/assistant-usage";
import AssistantVoice from "@/registry/fenix-ui/templates/assistant/assistant-voice";
import BankCards from "@/registry/fenix-ui/templates/bank/bank-cards";
import BankAccount from "@/registry/fenix-ui/templates/bank/bank-account";
import BankInvoices from "@/registry/fenix-ui/templates/bank/bank-invoices";
import BankInvestments from "@/registry/fenix-ui/templates/bank/bank-investments";
import BankPayments from "@/registry/fenix-ui/templates/bank/bank-payments";
import { BankShell } from "@/registry/fenix-ui/templates/bank/bank-shell";
import CreatorExplore from "@/registry/fenix-ui/templates/creator/creator-explore";
import CreatorFeed from "@/registry/fenix-ui/templates/creator/creator-feed";
import CreatorMedia from "@/registry/fenix-ui/templates/creator/creator-media";
import CreatorProfile from "@/registry/fenix-ui/templates/creator/creator-profile";
import { CreatorShell } from "@/registry/fenix-ui/templates/creator/creator-shell";
import CreatorAnalytics from "@/registry/fenix-ui/templates/creator/creator-analytics";
import StoreAccount from "@/registry/fenix-ui/templates/store/store-account";
import StoreCategory from "@/registry/fenix-ui/templates/store/store-category";
import StoreCheckout from "@/registry/fenix-ui/templates/store/store-checkout";
import StoreHome from "@/registry/fenix-ui/templates/store/store-home";
import StoreProduct from "@/registry/fenix-ui/templates/store/store-product";
import StoreReturns from "@/registry/fenix-ui/templates/store/store-returns";
import { StoreShell } from "@/registry/fenix-ui/templates/store/store-shell";
import StartupLogin from "@/registry/fenix-ui/templates/startup/startup-login";
import StartupArticle from "@/registry/fenix-ui/templates/startup/startup-article";
import StartupBlog from "@/registry/fenix-ui/templates/startup/startup-blog";
import StartupChangelog from "@/registry/fenix-ui/templates/startup/startup-changelog";
import StartupContact from "@/registry/fenix-ui/templates/startup/startup-contact";
import StartupHome from "@/registry/fenix-ui/templates/startup/startup-home";
import StartupPricing from "@/registry/fenix-ui/templates/startup/startup-pricing";
import { StartupShell } from "@/registry/fenix-ui/templates/startup/startup-shell";
import WorkspaceCustomers from "@/registry/fenix-ui/templates/workspace/workspace-customers";
import WorkspaceBilling from "@/registry/fenix-ui/templates/workspace/workspace-billing";
import WorkspaceSettings from "@/registry/fenix-ui/templates/workspace/workspace-settings";
import WorkspaceIntegrations from "@/registry/fenix-ui/templates/workspace/workspace-integrations";
import WorkspaceOverview from "@/registry/fenix-ui/templates/workspace/workspace-overview";
import WorkspaceCustomerDetail from "@/registry/fenix-ui/templates/workspace/workspace-customer-detail";
import { WorkspaceShell } from "@/registry/fenix-ui/templates/workspace/workspace-shell";
import type { TemplateSlug } from "@/components/showcase/templates-meta";

type Shell = ComponentType<{ base: string; children: ReactNode }>;

export const shells: Record<TemplateSlug, Shell> = {
  startup: StartupShell,
  workspace: WorkspaceShell,
  store: StoreShell,
  bank: BankShell,
  assistant: AssistantShell,
  creator: CreatorShell,
};

export const views: Record<TemplateSlug, Record<string, ComponentType>> = {
  startup: { "/": StartupHome, "/pricing": StartupPricing, "/changelog": StartupChangelog, "/blog": StartupBlog, "/blog/article": StartupArticle, "/contact": StartupContact, "/login": StartupLogin },
  workspace: { "/": WorkspaceOverview, "/customers": WorkspaceCustomers, "/customers/detail": WorkspaceCustomerDetail, "/integrations": WorkspaceIntegrations, "/billing": WorkspaceBilling, "/settings": WorkspaceSettings },
  store: { "/": StoreHome, "/category": StoreCategory, "/product": StoreProduct, "/checkout": StoreCheckout, "/account": StoreAccount, "/returns": StoreReturns },
  bank: { "/": BankAccount, "/cards": BankCards, "/payments": BankPayments, "/investments": BankInvestments, "/invoices": BankInvoices },
  assistant: { "/": AssistantChat, "/images": AssistantImages, "/agents": AssistantAgents, "/voice": AssistantVoice, "/usage": AssistantUsage },
  creator: { "/": CreatorFeed, "/profile": CreatorProfile, "/explore": CreatorExplore, "/media": CreatorMedia, "/analytics": CreatorAnalytics },
};
