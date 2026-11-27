import type { ComponentType, ReactNode } from "react";
import AssistenteAgenti from "@/registry/fenix-ui/templates/assistente/assistente-agenti";
import AssistenteChat from "@/registry/fenix-ui/templates/assistente/assistente-chat";
import AssistenteImmagini from "@/registry/fenix-ui/templates/assistente/assistente-immagini";
import { AssistenteShell } from "@/registry/fenix-ui/templates/assistente/assistente-shell";
import AssistenteUso from "@/registry/fenix-ui/templates/assistente/assistente-uso";
import AssistenteVoce from "@/registry/fenix-ui/templates/assistente/assistente-voce";
import BancaCarte from "@/registry/fenix-ui/templates/banca/banca-carte";
import BancaConto from "@/registry/fenix-ui/templates/banca/banca-conto";
import BancaFatture from "@/registry/fenix-ui/templates/banca/banca-fatture";
import BancaInvestimenti from "@/registry/fenix-ui/templates/banca/banca-investimenti";
import BancaPagamenti from "@/registry/fenix-ui/templates/banca/banca-pagamenti";
import { BancaShell } from "@/registry/fenix-ui/templates/banca/banca-shell";
import CreatorEsplora from "@/registry/fenix-ui/templates/creator/creator-esplora";
import CreatorFeed from "@/registry/fenix-ui/templates/creator/creator-feed";
import CreatorMedia from "@/registry/fenix-ui/templates/creator/creator-media";
import CreatorProfilo from "@/registry/fenix-ui/templates/creator/creator-profilo";
import { CreatorShell } from "@/registry/fenix-ui/templates/creator/creator-shell";
import CreatorStatistiche from "@/registry/fenix-ui/templates/creator/creator-statistiche";
import NegozioAccount from "@/registry/fenix-ui/templates/negozio/negozio-account";
import NegozioCategoria from "@/registry/fenix-ui/templates/negozio/negozio-categoria";
import NegozioCheckout from "@/registry/fenix-ui/templates/negozio/negozio-checkout";
import NegozioHome from "@/registry/fenix-ui/templates/negozio/negozio-home";
import NegozioProdotto from "@/registry/fenix-ui/templates/negozio/negozio-prodotto";
import NegozioResi from "@/registry/fenix-ui/templates/negozio/negozio-resi";
import { NegozioShell } from "@/registry/fenix-ui/templates/negozio/negozio-shell";
import StartupAccesso from "@/registry/fenix-ui/templates/startup/startup-accesso";
import StartupArticolo from "@/registry/fenix-ui/templates/startup/startup-articolo";
import StartupBlog from "@/registry/fenix-ui/templates/startup/startup-blog";
import StartupChangelog from "@/registry/fenix-ui/templates/startup/startup-changelog";
import StartupContatti from "@/registry/fenix-ui/templates/startup/startup-contatti";
import StartupHome from "@/registry/fenix-ui/templates/startup/startup-home";
import StartupPrezzi from "@/registry/fenix-ui/templates/startup/startup-prezzi";
import { StartupShell } from "@/registry/fenix-ui/templates/startup/startup-shell";
import WorkspaceClienti from "@/registry/fenix-ui/templates/workspace/workspace-clienti";
import WorkspaceFatturazione from "@/registry/fenix-ui/templates/workspace/workspace-fatturazione";
import WorkspaceImpostazioni from "@/registry/fenix-ui/templates/workspace/workspace-impostazioni";
import WorkspaceIntegrazioni from "@/registry/fenix-ui/templates/workspace/workspace-integrazioni";
import WorkspacePanoramica from "@/registry/fenix-ui/templates/workspace/workspace-panoramica";
import WorkspaceScheda from "@/registry/fenix-ui/templates/workspace/workspace-scheda";
import { WorkspaceShell } from "@/registry/fenix-ui/templates/workspace/workspace-shell";
import type { TemplateSlug } from "@/components/showcase/templates-meta";

type Shell = ComponentType<{ base: string; children: ReactNode }>;

export const shells: Record<TemplateSlug, Shell> = {
  startup: StartupShell,
  workspace: WorkspaceShell,
  negozio: NegozioShell,
  banca: BancaShell,
  assistente: AssistenteShell,
  creator: CreatorShell,
};

export const views: Record<TemplateSlug, Record<string, ComponentType>> = {
  startup: { "/": StartupHome, "/prezzi": StartupPrezzi, "/changelog": StartupChangelog, "/blog": StartupBlog, "/blog/articolo": StartupArticolo, "/contatti": StartupContatti, "/accesso": StartupAccesso },
  workspace: { "/": WorkspacePanoramica, "/clienti": WorkspaceClienti, "/clienti/scheda": WorkspaceScheda, "/integrazioni": WorkspaceIntegrazioni, "/fatturazione": WorkspaceFatturazione, "/impostazioni": WorkspaceImpostazioni },
  negozio: { "/": NegozioHome, "/categoria": NegozioCategoria, "/prodotto": NegozioProdotto, "/checkout": NegozioCheckout, "/account": NegozioAccount, "/resi": NegozioResi },
  banca: { "/": BancaConto, "/carte": BancaCarte, "/pagamenti": BancaPagamenti, "/investimenti": BancaInvestimenti, "/fatture": BancaFatture },
  assistente: { "/": AssistenteChat, "/immagini": AssistenteImmagini, "/agenti": AssistenteAgenti, "/voce": AssistenteVoce, "/uso": AssistenteUso },
  creator: { "/": CreatorFeed, "/profilo": CreatorProfilo, "/esplora": CreatorEsplora, "/media": CreatorMedia, "/statistiche": CreatorStatistiche },
};
