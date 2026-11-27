type Model = { id: string; name: string; description: string; speed: 1 | 2 | 3; intelligence: 1 | 2 | 3; context: string; badge?: string };

type Source = { id: number; title: string; domain: string; url: string; snippet: string };

type ToolCall = { id: string; name: string; label: string; input: Record<string, string | number | boolean>; output: string; status: "running" | "done" | "error"; duration: number };

type AssistantTurn = { reasoning: ReadonlyArray<string>; thinkingSeconds: number; tools?: ReadonlyArray<ToolCall>; text: string; sources?: ReadonlyArray<Source> };

type Message = { id: string; role: "user" | "assistant"; text: string; reasoning?: ReadonlyArray<string>; thinkingSeconds?: number; tools?: ReadonlyArray<ToolCall>; sources?: ReadonlyArray<Source>; attachments?: ReadonlyArray<string> };

type Conversation = { id: string; title: string; group: "Oggi" | "Ieri" | "Ultimi 7 giorni" | "Questo mese"; messages: ReadonlyArray<Message> };

const models: ReadonlyArray<Model> = [
  { id: "pro", name: "Fenix Pro", description: "Il più capace, per ragionamenti lunghi e codice", speed: 2, intelligence: 3, context: "1M token", badge: "Consigliato" },
  { id: "rapido", name: "Fenix Rapido", description: "Risposte veloci per le attività di tutti i giorni", speed: 3, intelligence: 2, context: "200k token" },
  { id: "mini", name: "Fenix Mini", description: "Leggerissimo, ideale per riassunti e traduzioni", speed: 3, intelligence: 1, context: "64k token" },
];

const suggestions: ReadonlyArray<{ title: string; prompt: string; icon: "code" | "plane" | "mail" | "chart" }> = [
  { title: "Scrivi un hook React", prompt: "Scrivi un hook React per salvare uno stato nel localStorage", icon: "code" },
  { title: "Organizza un viaggio", prompt: "Organizza tre giorni a Lisbona a marzo, con budget medio", icon: "plane" },
  { title: "Rispondi a un cliente", prompt: "Scrivi una email gentile a un cliente che chiede un rimborso fuori tempo", icon: "mail" },
  { title: "Analizza dei dati", prompt: "Quali sono i trend del mercato e-commerce in Italia nel 2026?", icon: "chart" },
];

const slashCommands: ReadonlyArray<{ command: string; description: string }> = [
  { command: "/riassumi", description: "Riassume un testo o un documento" },
  { command: "/traduci", description: "Traduce in un'altra lingua" },
  { command: "/spiega", description: "Spiega in modo semplice" },
  { command: "/immagine", description: "Genera un'immagine dalla descrizione" },
  { command: "/codice", description: "Scrive o corregge del codice" },
];

const marketSources: ReadonlyArray<Source> = [
  { id: 1, title: "Osservatorio e-commerce B2C, rapporto 2026", domain: "osservatorio.example", url: "https://osservatorio.example/2026", snippet: "Gli acquisti online degli italiani superano i 62 miliardi di euro, con una crescita del 7%." },
  { id: 2, title: "Pagamenti digitali in Italia", domain: "pagamenti.example", url: "https://pagamenti.example/report", snippet: "Il pagamento a rate e i wallet crescono più di carte e bonifici." },
  { id: 3, title: "Logistica dell'ultimo miglio", domain: "logistica.example", url: "https://logistica.example/ultimo-miglio", snippet: "Il ritiro nei punti di prossimità copre ormai un ordine su quattro." },
];

const codeTurn: AssistantTurn = {
  reasoning: ["Serve un hook generico, tipizzato con un parametro T.", "Bisogna leggere il valore iniziale solo nel browser per evitare errori di idratazione.", "Conviene sincronizzare le schede con l'evento storage."],
  thinkingSeconds: 4,
  text: "Ecco un hook **tipizzato** che salva lo stato nel `localStorage` e resta sincronizzato tra le schede:\n\n```tsx\nimport { useEffect, useState } from \"react\";\n\nexport function useLocalStorage<T>(key: string, initial: T) {\n  const [value, setValue] = useState<T>(initial);\n\n  useEffect(() => {\n    const saved = window.localStorage.getItem(key);\n    if (saved !== null) setValue(JSON.parse(saved) as T);\n  }, [key]);\n\n  useEffect(() => {\n    window.localStorage.setItem(key, JSON.stringify(value));\n  }, [key, value]);\n\n  return [value, setValue] as const;\n}\n```\n\nCome usarlo:\n\n- Importa l'hook nel componente\n- Chiamalo con una chiave unica, per esempio `useLocalStorage(\"tema\", \"chiaro\")`\n- Usa il valore come un normale `useState`\n\nVuoi che aggiunga anche la sincronizzazione tra schede?",
};

const tripTurn: AssistantTurn = {
  reasoning: ["Marzo a Lisbona è mite, si può camminare molto.", "Budget medio: alloggio in centro, cene in tasca, un'esperienza speciale.", "Raggruppo le zone per non perdere tempo negli spostamenti."],
  thinkingSeconds: 3,
  tools: [{ id: "t1", name: "meteo", label: "Previsioni meteo", input: { città: "Lisbona", mese: "marzo" }, output: "Media 17 °C, 6 giorni di pioggia", status: "done", duration: 0.8 }],
  text: "### Tre giorni a Lisbona\n\nA marzo ci sono circa **17 °C** e qualche pioggia, quindi porta una giacca leggera.\n\n1. **Giorno 1, Alfama e Baixa.** Tram 28 la mattina, pranzo a base di sardine, tramonto al Miradouro da Senhora do Monte.\n2. **Giorno 2, Belém.** Monastero, Torre e i pastéis appena sfornati. La sera fado nel Bairro Alto.\n3. **Giorno 3, LX Factory e Cascais.** Mercato del design la mattina, treno per il mare nel pomeriggio.\n\nBudget indicativo: **450–600 €** a persona, volo escluso.",
};

const mailTurn: AssistantTurn = {
  reasoning: ["Il tono deve essere gentile ma chiaro sulla regola.", "Offrire un'alternativa concreta aiuta a non perdere il cliente."],
  thinkingSeconds: 2,
  text: "**Oggetto:** La tua richiesta di rimborso\n\nCiao Marta,\n\ngrazie per averci scritto. Purtroppo l'ordine è stato consegnato più di 30 giorni fa, quindi non possiamo rimborsarlo.\n\nPossiamo però offrirti un **buono di pari valore**, valido un anno, oppure il cambio con un altro prodotto. Dimmi tu cosa preferisci e ci pensiamo noi.\n\nUn saluto,\nGiulia, assistenza clienti",
};

const marketTurn: AssistantTurn = {
  reasoning: ["Cerco fonti recenti sul mercato italiano.", "Metto in fila numeri, pagamenti e logistica."],
  thinkingSeconds: 6,
  tools: [
    { id: "t2", name: "ricerca_web", label: "Ricerca sul web", input: { query: "e-commerce Italia 2026 dati", risultati: 8 }, output: "8 risultati trovati", status: "done", duration: 1.4 },
    { id: "t3", name: "leggi_pagina", label: "Lettura di 3 pagine", input: { pagine: 3 }, output: "3 pagine lette", status: "done", duration: 2.1 },
  ],
  sources: marketSources,
  text: "Il mercato italiano continua a crescere, ma più lentamente di prima.\n\n- **Valore:** gli acquisti online superano i 62 miliardi, +7% sull'anno prima [1]\n- **Pagamenti:** wallet e pagamento a rate crescono più delle carte [2]\n- **Consegne:** un ordine su quattro viene ritirato in un punto di prossimità [3]\n\nIn sintesi: meno corsa al prezzo, più attenzione a pagamenti flessibili e consegne comode.",
};

function replyFor(prompt: string): AssistantTurn {
  const text = prompt.toLowerCase();
  if (/(hook|react|codice|funzione|typescript|\/codice)/.test(text)) return codeTurn;
  if (/(viaggio|lisbona|giorni|vacanza)/.test(text)) return tripTurn;
  if (/(email|mail|cliente|rimborso)/.test(text)) return mailTurn;
  if (/(mercato|trend|dati|analizza)/.test(text)) return marketTurn;
  return {
    reasoning: ["Capisco cosa mi viene chiesto.", "Rispondo in modo breve e pratico."],
    thinkingSeconds: 2,
    text: `Ho capito: **${prompt.slice(0, 80)}**.\n\nEcco come la vedo:\n\n- Parti dall'obiettivo più importante\n- Dividi il lavoro in passi piccoli\n- Controlla il risultato prima di andare avanti\n\nVuoi che approfondisca uno di questi punti?`,
  };
}

const conversations: ReadonlyArray<Conversation> = [
  {
    id: "c1",
    title: "Trend e-commerce 2026",
    group: "Oggi",
    messages: [
      { id: "m1", role: "user", text: suggestions[3]?.prompt ?? "" },
      { id: "m2", role: "assistant", text: marketTurn.text, reasoning: marketTurn.reasoning, thinkingSeconds: marketTurn.thinkingSeconds, tools: marketTurn.tools, sources: marketTurn.sources },
    ],
  },
  { id: "c2", title: "Hook per il localStorage", group: "Oggi", messages: [{ id: "m3", role: "user", text: suggestions[0]?.prompt ?? "" }, { id: "m4", role: "assistant", text: codeTurn.text, reasoning: codeTurn.reasoning, thinkingSeconds: codeTurn.thinkingSeconds }] },
  { id: "c3", title: "Weekend a Lisbona", group: "Ieri", messages: [{ id: "m5", role: "user", text: suggestions[1]?.prompt ?? "" }, { id: "m6", role: "assistant", text: tripTurn.text, reasoning: tripTurn.reasoning, thinkingSeconds: tripTurn.thinkingSeconds, tools: tripTurn.tools }] },
  { id: "c4", title: "Email per un rimborso", group: "Ultimi 7 giorni", messages: [{ id: "m7", role: "user", text: suggestions[2]?.prompt ?? "" }, { id: "m8", role: "assistant", text: mailTurn.text }] },
  { id: "c5", title: "Idee per il nome del podcast", group: "Questo mese", messages: [] },
  { id: "c6", title: "Ripasso di statistica", group: "Questo mese", messages: [] },
];

const agentPlan: ReadonlyArray<{ id: string; title: string; detail: string; seconds: number; tool?: string }> = [
  { id: "s1", title: "Capisco l'obiettivo", detail: "Confronto di 5 CRM per un team di 12 persone", seconds: 1.2 },
  { id: "s2", title: "Cerco le fonti", detail: "14 pagine trovate, 6 utili", seconds: 2.4, tool: "ricerca_web" },
  { id: "s3", title: "Leggo prezzi e funzioni", detail: "Prezzi aggiornati a novembre 2026", seconds: 3.1, tool: "leggi_pagina" },
  { id: "s4", title: "Preparo la tabella", detail: "5 prodotti, 8 criteri", seconds: 1.8, tool: "foglio_calcolo" },
  { id: "s5", title: "Scrivo il riepilogo", detail: "Raccomandazione con pro e contro", seconds: 2.2 },
];

const voiceScript: ReadonlyArray<{ role: "user" | "assistant"; text: string }> = [
  { role: "user", text: "Mi ricordi cosa ho in agenda domani mattina?" },
  { role: "assistant", text: "Alle nove hai la riunione con il team design, poi alle undici la chiamata con il fornitore." },
  { role: "user", text: "Sposta la chiamata al pomeriggio." },
  { role: "assistant", text: "Fatto, ora è alle quindici. Vuoi che avvisi il fornitore con una email?" },
];

function hashOf(text: string): number {
  let hash = 0;
  for (const char of text) hash = (hash * 31 + (char.codePointAt(0) ?? 0)) >>> 0;
  return hash;
}

export { agentPlan, conversations, hashOf, marketSources, models, replyFor, slashCommands, suggestions, voiceScript };
export type { AssistantTurn, Conversation, Message, Model, Source, ToolCall };
