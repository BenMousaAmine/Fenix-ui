type Model = { id: string; name: string; description: string; speed: 1 | 2 | 3; intelligence: 1 | 2 | 3; context: string; badge?: string };

type Source = { id: number; title: string; domain: string; url: string; snippet: string };

type ToolCall = { id: string; name: string; label: string; input: Record<string, string | number | boolean>; output: string; status: "running" | "done" | "error"; duration: number };

type AssistantTurn = { reasoning: ReadonlyArray<string>; thinkingSeconds: number; tools?: ReadonlyArray<ToolCall>; text: string; sources?: ReadonlyArray<Source> };

type Message = { id: string; role: "user" | "assistant"; text: string; reasoning?: ReadonlyArray<string>; thinkingSeconds?: number; tools?: ReadonlyArray<ToolCall>; sources?: ReadonlyArray<Source>; attachments?: ReadonlyArray<string> };

type Conversation = { id: string; title: string; group: "Today" | "Yesterday" | "Previous 7 days" | "This month"; messages: ReadonlyArray<Message> };

const models: ReadonlyArray<Model> = [
  { id: "pro", name: "Fenix Pro", description: "The most capable, for long reasoning and code", speed: 2, intelligence: 3, context: "1M tokens", badge: "Recommended" },
  { id: "fast", name: "Fenix Fast", description: "Quick answers for everyday tasks", speed: 3, intelligence: 2, context: "200k tokens" },
  { id: "mini", name: "Fenix Mini", description: "Ultra-light, ideal for summaries and translations", speed: 3, intelligence: 1, context: "64k tokens" },
];

const suggestions: ReadonlyArray<{ title: string; prompt: string; icon: "code" | "plane" | "mail" | "chart" }> = [
  { title: "Write a React hook", prompt: "Write a React hook that saves state to localStorage", icon: "code" },
  { title: "Plan a trip", prompt: "Plan three days in Lisbon in March on a mid-range budget", icon: "plane" },
  { title: "Reply to a customer", prompt: "Write a kind email to a customer asking for a refund after the deadline", icon: "mail" },
  { title: "Analyze some data", prompt: "What are the e-commerce market trends in the United States in 2026?", icon: "chart" },
];

const slashCommands: ReadonlyArray<{ command: string; description: string }> = [
  { command: "/summarize", description: "Summarizes a text or document" },
  { command: "/translate", description: "Translates into another language" },
  { command: "/explain", description: "Explains in simple terms" },
  { command: "/image", description: "Generates an image from a description" },
  { command: "/code", description: "Writes or fixes code" },
];

const marketSources: ReadonlyArray<Source> = [
  { id: 1, title: "B2C e-commerce observatory, 2026 report", domain: "observatory.example", url: "https://observatory.example/2026", snippet: "US online spending tops $62B, up 7% year over year." },
  { id: 2, title: "Digital payments in the United States", domain: "payments.example", url: "https://payments.example/report", snippet: "Buy now, pay later and wallets are growing faster than cards and bank transfers." },
  { id: 3, title: "Last-mile logistics", domain: "logistics.example", url: "https://logistics.example/last-mile", snippet: "Pickup points now handle one order in four." },
];

const codeTurn: AssistantTurn = {
  reasoning: ["It needs a generic hook, typed with a T parameter.", "The initial value should only be read in the browser to avoid hydration errors.", "It's worth syncing tabs with the storage event."],
  thinkingSeconds: 4,
  text: "Here's a **typed** hook that saves state to `localStorage` and stays in sync across tabs:\n\n```tsx\nimport { useEffect, useState } from \"react\";\n\nexport function useLocalStorage<T>(key: string, initial: T) {\n  const [value, setValue] = useState<T>(initial);\n\n  useEffect(() => {\n    const saved = window.localStorage.getItem(key);\n    if (saved !== null) setValue(JSON.parse(saved) as T);\n  }, [key]);\n\n  useEffect(() => {\n    window.localStorage.setItem(key, JSON.stringify(value));\n  }, [key, value]);\n\n  return [value, setValue] as const;\n}\n```\n\nHow to use it:\n\n- Import the hook into your component\n- Call it with a unique key, for example `useLocalStorage(\"theme\", \"light\")`\n- Use the value like a regular `useState`\n\nWant me to add cross-tab syncing too?",
};

const tripTurn: AssistantTurn = {
  reasoning: ["March in Lisbon is mild, good for lots of walking.", "Mid-range budget: a central stay, casual dinners, one special experience.", "I'll group the neighborhoods to save time getting around."],
  thinkingSeconds: 3,
  tools: [{ id: "t1", name: "weather", label: "Weather forecast", input: { city: "Lisbon", month: "March" }, output: "Average 17 °C, 6 rainy days", status: "done", duration: 0.8 }],
  text: "### Three days in Lisbon\n\nIn March it's around **17 °C** with some rain, so pack a light jacket.\n\n1. **Day 1, Alfama and Baixa.** Tram 28 in the morning, sardines for lunch, sunset at the Miradouro da Senhora do Monte.\n2. **Day 2, Belém.** The monastery, the tower and freshly baked pastéis. Fado in Bairro Alto in the evening.\n3. **Day 3, LX Factory and Cascais.** Design market in the morning, train to the sea in the afternoon.\n\nRough budget: **$450–600** per person, flights excluded.",
};

const mailTurn: AssistantTurn = {
  reasoning: ["The tone should be kind but clear about the policy.", "Offering a concrete alternative helps keep the customer."],
  thinkingSeconds: 2,
  text: "**Subject:** Your refund request\n\nHi Martha,\n\nThanks for reaching out. Unfortunately your order was delivered more than 30 days ago, so we can't refund it.\n\nWe can, however, offer you **store credit of the same value**, valid for one year, or an exchange for another product. Just let me know which you prefer and we'll take care of the rest.\n\nBest,\nEmma, Customer support",
};

const marketTurn: AssistantTurn = {
  reasoning: ["Looking for recent sources on the US market.", "Lining up numbers, payments and logistics."],
  thinkingSeconds: 6,
  tools: [
    { id: "t2", name: "web_search", label: "Web search", input: { query: "US e-commerce 2026 data", results: 8 }, output: "8 results found", status: "done", duration: 1.4 },
    { id: "t3", name: "read_page", label: "Reading 3 pages", input: { pages: 3 }, output: "3 pages read", status: "done", duration: 2.1 },
  ],
  sources: marketSources,
  text: "The US market keeps growing, but more slowly than before.\n\n- **Value:** online spending tops $62B, +7% year over year [1]\n- **Payments:** wallets and buy now, pay later are growing faster than cards [2]\n- **Delivery:** one order in four is collected at a pickup point [3]\n\nIn short: less of a race on price, more attention to flexible payments and convenient delivery.",
};

function replyFor(prompt: string): AssistantTurn {
  const text = prompt.toLowerCase();
  if (/(hook|react|code|function|typescript|\/code)/.test(text)) return codeTurn;
  if (/(trip|lisbon|days|vacation)/.test(text)) return tripTurn;
  if (/(email|mail|customer|refund)/.test(text)) return mailTurn;
  if (/(market|trend|data|analyze)/.test(text)) return marketTurn;
  return {
    reasoning: ["I understand what's being asked.", "I'll answer briefly and practically."],
    thinkingSeconds: 2,
    text: `Got it: **${prompt.slice(0, 80)}**.\n\nHere's how I see it:\n\n- Start from the most important goal\n- Break the work into small steps\n- Check the result before moving on\n\nWant me to go deeper on one of these points?`,
  };
}

const conversations: ReadonlyArray<Conversation> = [
  {
    id: "c1",
    title: "E-commerce trends 2026",
    group: "Today",
    messages: [
      { id: "m1", role: "user", text: suggestions[3]?.prompt ?? "" },
      { id: "m2", role: "assistant", text: marketTurn.text, reasoning: marketTurn.reasoning, thinkingSeconds: marketTurn.thinkingSeconds, tools: marketTurn.tools, sources: marketTurn.sources },
    ],
  },
  { id: "c2", title: "localStorage hook", group: "Today", messages: [{ id: "m3", role: "user", text: suggestions[0]?.prompt ?? "" }, { id: "m4", role: "assistant", text: codeTurn.text, reasoning: codeTurn.reasoning, thinkingSeconds: codeTurn.thinkingSeconds }] },
  { id: "c3", title: "Weekend in Lisbon", group: "Yesterday", messages: [{ id: "m5", role: "user", text: suggestions[1]?.prompt ?? "" }, { id: "m6", role: "assistant", text: tripTurn.text, reasoning: tripTurn.reasoning, thinkingSeconds: tripTurn.thinkingSeconds, tools: tripTurn.tools }] },
  { id: "c4", title: "Refund email", group: "Previous 7 days", messages: [{ id: "m7", role: "user", text: suggestions[2]?.prompt ?? "" }, { id: "m8", role: "assistant", text: mailTurn.text }] },
  { id: "c5", title: "Podcast name ideas", group: "This month", messages: [] },
  { id: "c6", title: "Statistics refresher", group: "This month", messages: [] },
];

const agentPlan: ReadonlyArray<{ id: string; title: string; detail: string; seconds: number; tool?: string }> = [
  { id: "s1", title: "Understanding the goal", detail: "Comparing 5 CRMs for a 12-person team", seconds: 1.2 },
  { id: "s2", title: "Finding sources", detail: "14 pages found, 6 useful", seconds: 2.4, tool: "web_search" },
  { id: "s3", title: "Reading pricing and features", detail: "Prices as of November 2026", seconds: 3.1, tool: "read_page" },
  { id: "s4", title: "Building the table", detail: "5 products, 8 criteria", seconds: 1.8, tool: "spreadsheet" },
  { id: "s5", title: "Writing the summary", detail: "Recommendation with pros and cons", seconds: 2.2 },
];

const voiceScript: ReadonlyArray<{ role: "user" | "assistant"; text: string }> = [
  { role: "user", text: "Can you remind me what's on my calendar tomorrow morning?" },
  { role: "assistant", text: "At nine you have the meeting with the design team, then at eleven the call with the supplier." },
  { role: "user", text: "Move the call to the afternoon." },
  { role: "assistant", text: "Done, it's now at three. Want me to let the supplier know by email?" },
];

function hashOf(text: string): number {
  let hash = 0;
  for (const char of text) hash = (hash * 31 + (char.codePointAt(0) ?? 0)) >>> 0;
  return hash;
}

export { agentPlan, conversations, hashOf, marketSources, models, replyFor, slashCommands, suggestions, voiceScript };
export type { AssistantTurn, Conversation, Message, Model, Source, ToolCall };
