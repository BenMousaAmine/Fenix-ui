export type ScreenLayout = "app" | "auth" | "plain";

export const screens = [
  { slug: "panoramica", title: "Panoramica", group: "Schermate principali", layout: "app", blocks: ["dashboard-overview"], description: "KPI con andamento, grafici, clienti principali e attività recente." },
  { slug: "clienti", title: "Elenco clienti", group: "Schermate principali", layout: "app", blocks: ["resource-list"], description: "Viste salvate, filtri, ordinamento, selezione e azioni di massa." },
  { slug: "cliente", title: "Scheda cliente", group: "Schermate principali", layout: "app", blocks: ["resource-detail"], description: "Intestazione con azioni, tab, cronologia con note e pannello laterale." },
  { slug: "ricerca", title: "Risultati di ricerca", group: "Schermate principali", layout: "app", blocks: ["search-results"], description: "Filtri per tipo, ordinamento ed evidenziazione delle parole cercate." },
  { slug: "prodotti", title: "Admin prodotti", group: "Schermate principali", layout: "app", blocks: ["crud-admin"], description: "Crea, modifica ed elimina con form in drawer, validazione e annulla." },
  { slug: "impostazioni", title: "Impostazioni", group: "Impostazioni", layout: "app", blocks: ["settings-layout", "settings-profile", "settings-account", "settings-team", "settings-billing", "settings-notifications", "settings-api-keys"], description: "Profilo, account e sicurezza, team, fatturazione, notifiche e chiavi API." },
  { slug: "ruoli", title: "Ruoli e permessi", group: "Impostazioni", layout: "app", blocks: ["roles-permissions"], description: "Matrice dei permessi per ruolo, con gruppi e nuovi ruoli." },
  { slug: "accesso", title: "Accesso", group: "Accesso", layout: "auth", blocks: ["auth-layout", "login-form"], description: "Password, link via email, passkey e SSO aziendale." },
  { slug: "registrazione", title: "Registrazione", group: "Accesso", layout: "auth", blocks: ["signup-form"], description: "Requisiti della password che si spuntano mentre scrivi." },
  { slug: "password", title: "Recupero password", group: "Accesso", layout: "auth", blocks: ["forgot-password"], description: "Invio del link con attesa prima del nuovo tentativo." },
  { slug: "verifica", title: "Verifica del codice", group: "Accesso", layout: "auth", blocks: ["verify-code"], description: "Codice a 6 cifre con verifica automatica ed errore animato." },
  { slug: "benvenuto", title: "Onboarding", group: "Lavoro", layout: "plain", blocks: ["onboarding-wizard"], description: "Quattro passi con avanzamento, scelte a schede e inviti." },
  { slug: "primi-passi", title: "Checklist dei primi passi", group: "Lavoro", layout: "app", blocks: ["onboarding-checklist"], description: "Avanzamento ad anello, passi espandibili e coriandoli alla fine." },
  { slug: "inbox", title: "Inbox", group: "Lavoro", layout: "app", blocks: ["inbox"], description: "Lista e lettura affiancate e ridimensionabili, navigabili da tastiera." },
  { slug: "chat", title: "Chat del team", group: "Lavoro", layout: "app", blocks: ["chat"], description: "Canali, reazioni, allegati e indicatore di chi sta scrivendo." },
  { slug: "file", title: "File manager", group: "Lavoro", layout: "app", blocks: ["file-manager"], description: "Cartelle, griglia o lista, trascina per caricare e anteprima." },
  { slug: "documento", title: "Editor di documenti", group: "Lavoro", layout: "app", blocks: ["document-editor"], description: "Testo ricco con toolbar, scorciatoie e salvataggio automatico." },
  { slug: "importa", title: "Importazione CSV", group: "Lavoro", layout: "app", blocks: ["data-import"], description: "Collegamento automatico delle colonne, controllo degli errori e avanzamento." },
  { slug: "attivita", title: "Lista attività", group: "Lavoro", layout: "app", blocks: ["task-list"], description: "Viste per scadenza, importanti, aggiunta rapida e riordino trascinando." },
  { slug: "kanban", title: "Bacheca kanban", group: "Lavoro", layout: "app", blocks: ["kanban"], description: "Colonne con schede da trascinare, anche da tastiera, e aggiunta rapida." },
  { slug: "calendario", title: "Calendario", group: "Lavoro", layout: "app", blocks: ["calendar-view"], description: "Vista mese e settimana, eventi colorati e dettagli a lato." },
  { slug: "errori", title: "Pagine di errore", group: "Stati di sistema", layout: "plain", blocks: ["error-page"], description: "404, 500, offline e manutenzione, con le azioni giuste per ogni caso." },
] as const satisfies ReadonlyArray<{ slug: string; title: string; group: string; layout: ScreenLayout; blocks: ReadonlyArray<string>; description: string }>;

export type ScreenSlug = (typeof screens)[number]["slug"];

export const sharedBlocks = ["app-shell", "app-page-header", "notifications-panel", "action-panel", "app-demo-data", "resizable"] as const;
