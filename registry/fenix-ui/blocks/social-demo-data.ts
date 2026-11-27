type SocialUser = { id: string; name: string; handle: string; hue: number; verified?: boolean; bio?: string };

type Media = { seed: number; label: string; ratio?: "square" | "portrait" | "landscape" };

type Post = { id: string; authorId: string; time: string; text: string; media?: ReadonlyArray<Media>; likes: number; comments: number; reposts: number; views: number; liked?: boolean; reposted?: boolean; saved?: boolean };

type Comment = { id: string; authorId: string; time: string; text: string; likes: number; replies?: ReadonlyArray<Comment> };

type Story = { userId: string; seen: boolean; items: ReadonlyArray<{ seed: number; caption: string }> };

type Chapter = { time: number; title: string };

const users: ReadonlyArray<SocialUser> = [
  { id: "u1", name: "Giulia Rinaldi", handle: "giuliarinaldi", hue: 330, verified: true, bio: "Fotografa a Milano. Luce naturale, città e montagne. Libri e caffè lungo." },
  { id: "u2", name: "Marco Bianchi", handle: "marcobianchi", hue: 30 },
  { id: "u3", name: "Studio Fenix", handle: "studiofenix", hue: 262, verified: true },
  { id: "u4", name: "Sara Colombo", handle: "saracolombo", hue: 150 },
  { id: "u5", name: "Luca Ferri", handle: "lucaferri", hue: 210 },
  { id: "u6", name: "Elena Moretti", handle: "elenamoretti", hue: 60 },
  { id: "u7", name: "Davide Greco", handle: "davidegreco", hue: 0 },
];

const posts: ReadonlyArray<Post> = [
  { id: "p1", authorId: "u1", time: "12 min", text: "Prima neve sulle Grigne vista dal lago. Sveglia alle 5, ne è valsa la pena #montagna #lagodicomo", media: [{ seed: 11, label: "Montagne innevate all'alba sopra il lago", ratio: "landscape" }], likes: 1284, comments: 46, reposts: 72, views: 18400 },
  { id: "p2", authorId: "u3", time: "1 h", text: "Abbiamo appena rilasciato Fenix UI 2.0: 270 componenti, dal solido al vetro liquido. Grazie a chi ci ha mandato feedback in questi mesi, @giuliarinaldi compresa.", likes: 842, comments: 61, reposts: 210, views: 32100, liked: true },
  { id: "p3", authorId: "u4", time: "3 h", text: "Weekend in Liguria, quattro foto per quattro paesi. Indovinate qual è il mio preferito.", media: [{ seed: 23, label: "Case colorate sul mare" }, { seed: 37, label: "Sentiero tra gli ulivi" }, { seed: 41, label: "Porto al tramonto" }, { seed: 53, label: "Scogliera e onde" }], likes: 532, comments: 88, reposts: 12, views: 9100 },
  { id: "p4", authorId: "u2", time: "5 h", text: "Consiglio non richiesto: scrivete le cose importanti la mattina, prima di aprire le email. Cambia la giornata.", likes: 214, comments: 19, reposts: 33, views: 4200 },
  { id: "p5", authorId: "u6", time: "ieri", text: "Il nostro orto sul balcone a novembre. Cavolo nero, rucola e un ottimismo infinito #orto", media: [{ seed: 67, label: "Vasi con verdure sul balcone", ratio: "portrait" }, { seed: 71, label: "Foglie di cavolo nero" }], likes: 96, comments: 12, reposts: 2, views: 1800, saved: true },
];

const comments: ReadonlyArray<Comment> = [
  {
    id: "c1",
    authorId: "u4",
    time: "10 min",
    text: "Che luce! Che obiettivo hai usato?",
    likes: 24,
    replies: [
      { id: "c1r1", authorId: "u1", time: "8 min", text: "Un 70-200 a 135 mm, f/8. Il cavalletto ha fatto il resto.", likes: 12 },
      { id: "c1r2", authorId: "u4", time: "6 min", text: "Grazie! Il prossimo weekend ci provo anche io.", likes: 3 },
    ],
  },
  { id: "c2", authorId: "u5", time: "9 min", text: "Le Grigne a novembre sono sempre una sorpresa. Bellissima.", likes: 8 },
  { id: "c3", authorId: "u7", time: "4 min", text: "Si vedeva anche il Legnone? Da lì in genere spunta a destra.", likes: 2, replies: [{ id: "c3r1", authorId: "u1", time: "2 min", text: "Era coperto dalle nuvole, peccato!", likes: 1 }] },
];

const stories: ReadonlyArray<Story> = [
  { userId: "u1", seen: false, items: [{ seed: 101, caption: "Alba sul lago" }, { seed: 107, caption: "Colazione al rifugio" }, { seed: 113, caption: "In cima!" }] },
  { userId: "u3", seen: false, items: [{ seed: 131, caption: "Nuovi componenti in arrivo" }, { seed: 137, caption: "Dietro le quinte" }] },
  { userId: "u4", seen: false, items: [{ seed: 149, caption: "Vernazza" }] },
  { userId: "u5", seen: true, items: [{ seed: 163, caption: "Allenamento del mattino" }, { seed: 167, caption: "Fatto: 12 km" }] },
  { userId: "u6", seen: true, items: [{ seed: 173, caption: "Raccolto di oggi" }] },
  { userId: "u7", seen: true, items: [{ seed: 181, caption: "Concerto stasera" }] },
];

const gallery: ReadonlyArray<Media> = [
  { seed: 201, label: "Cime al tramonto", ratio: "portrait" },
  { seed: 211, label: "Lago calmo", ratio: "landscape" },
  { seed: 223, label: "Bosco in autunno", ratio: "square" },
  { seed: 227, label: "Strada di montagna", ratio: "portrait" },
  { seed: 229, label: "Nebbia sulla valle", ratio: "landscape" },
  { seed: 233, label: "Rifugio di sera", ratio: "square" },
  { seed: 239, label: "Ghiacciaio", ratio: "landscape" },
  { seed: 241, label: "Prato fiorito", ratio: "portrait" },
  { seed: 251, label: "Crinale", ratio: "square" },
];

const episode = {
  show: "Fuori Orario",
  title: "Episodio 42 · Come si costruisce un design system",
  host: "Con Giulia Rinaldi e Marco Bianchi",
  duration: 2538,
  seed: 307,
  chapters: [
    { time: 0, title: "Introduzione" },
    { time: 214, title: "Perché un design system" },
    { time: 690, title: "Token, colori e tipografia" },
    { time: 1320, title: "Animazioni con criterio" },
    { time: 1905, title: "Accessibilità prima di tutto" },
    { time: 2310, title: "Domande dagli ascoltatori" },
  ] satisfies ReadonlyArray<Chapter>,
};

const captions: ReadonlyArray<{ start: number; end: number; text: string }> = [
  { start: 0.5, end: 3.5, text: "Benvenuti nello studio di Fenix." },
  { start: 4, end: 7.5, text: "Oggi vi mostriamo come nasce un componente." },
  { start: 8, end: 11.5, text: "Si parte da un'idea, poi si prova, poi si rifinisce." },
  { start: 12, end: 15.5, text: "Ogni animazione ha un motivo per esserci." },
  { start: 16, end: 19.5, text: "Grazie per aver guardato." },
];

function findUser(id: string): SocialUser {
  return users.find((user) => user.id === id) ?? (users[0] as SocialUser);
}

function compact(value: number): string {
  const short = (number: number) => (Math.round(number * 10) / 10).toLocaleString("it-IT", { maximumFractionDigits: 1 });
  if (Math.abs(value) < 1000) return String(value);
  if (Math.abs(value) < 1_000_000) return `${short(value / 1000)}K`;
  return `${short(value / 1_000_000)} Mln`;
}

function timecode(seconds: number): string {
  const safe = Math.max(0, Math.floor(seconds));
  const hours = Math.floor(safe / 3600);
  const minutes = Math.floor((safe % 3600) / 60);
  const rest = String(safe % 60).padStart(2, "0");
  return hours ? `${hours}:${String(minutes).padStart(2, "0")}:${rest}` : `${minutes}:${rest}`;
}

export { captions, comments, compact, episode, findUser, gallery, posts, stories, timecode, users };
export type { Chapter, Comment, Media, Post, SocialUser, Story };
