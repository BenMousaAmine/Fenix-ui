type SocialUser = { id: string; name: string; handle: string; hue: number; verified?: boolean; bio?: string };

type Media = { seed: number; label: string; ratio?: "square" | "portrait" | "landscape" };

type Post = { id: string; authorId: string; time: string; text: string; media?: ReadonlyArray<Media>; likes: number; comments: number; reposts: number; views: number; liked?: boolean; reposted?: boolean; saved?: boolean };

type Comment = { id: string; authorId: string; time: string; text: string; likes: number; replies?: ReadonlyArray<Comment> };

type Story = { userId: string; seen: boolean; items: ReadonlyArray<{ seed: number; caption: string }> };

type Chapter = { time: number; title: string };

const users: ReadonlyArray<SocialUser> = [
  { id: "u1", name: "Emma Carter", handle: "emmacarter", hue: 330, verified: true, bio: "Photographer in New York. Natural light, cities and mountains. Books and long coffees." },
  { id: "u2", name: "Marcus Brown", handle: "marcusbrown", hue: 30 },
  { id: "u3", name: "Fenix Studio", handle: "fenixstudio", hue: 262, verified: true },
  { id: "u4", name: "Sara Coleman", handle: "saracoleman", hue: 150 },
  { id: "u5", name: "Luke Foster", handle: "lukefoster", hue: 210 },
  { id: "u6", name: "Ellen Morgan", handle: "ellenmorgan", hue: 60 },
  { id: "u7", name: "David Grant", handle: "davidgrant", hue: 0 },
];

const posts: ReadonlyArray<Post> = [
  { id: "p1", authorId: "u1", time: "12 min", text: "First snow on the Adirondacks, seen from the lake. Up at 5, totally worth it #mountains #lakeplacid", media: [{ seed: 11, label: "Snowy mountains at dawn above the lake", ratio: "landscape" }], likes: 1284, comments: 46, reposts: 72, views: 18400 },
  { id: "p2", authorId: "u3", time: "1h", text: "We just shipped Fenix UI 2.0: 270 components, from solid to Liquid Glass. Thanks to everyone who sent us feedback over the past few months, @emmacarter included.", likes: 842, comments: 61, reposts: 210, views: 32100, liked: true },
  { id: "p3", authorId: "u4", time: "3h", text: "A weekend on the coast, four photos for four towns. Guess which one is my favorite.", media: [{ seed: 23, label: "Colorful houses by the sea" }, { seed: 37, label: "Trail through the olive trees" }, { seed: 41, label: "Harbor at sunset" }, { seed: 53, label: "Cliffs and waves" }], likes: 532, comments: 88, reposts: 12, views: 9100 },
  { id: "p4", authorId: "u2", time: "5h", text: "Unsolicited advice: write the important stuff in the morning, before you open your email. It changes your whole day.", likes: 214, comments: 19, reposts: 33, views: 4200 },
  { id: "p5", authorId: "u6", time: "yesterday", text: "Our balcony garden in November. Kale, arugula and endless optimism #garden", media: [{ seed: 67, label: "Vegetable pots on the balcony", ratio: "portrait" }, { seed: 71, label: "Kale leaves" }], likes: 96, comments: 12, reposts: 2, views: 1800, saved: true },
];

const comments: ReadonlyArray<Comment> = [
  {
    id: "c1",
    authorId: "u4",
    time: "10 min",
    text: "What light! Which lens did you use?",
    likes: 24,
    replies: [
      { id: "c1r1", authorId: "u1", time: "8 min", text: "A 70-200 at 135 mm, f/8. The tripod did the rest.", likes: 12 },
      { id: "c1r2", authorId: "u4", time: "6 min", text: "Thanks! I'm giving it a try next weekend too.", likes: 3 },
    ],
  },
  { id: "c2", authorId: "u5", time: "9 min", text: "The Adirondacks in November are always a surprise. Gorgeous.", likes: 8 },
  { id: "c3", authorId: "u7", time: "4 min", text: "Could you see Whiteface too? From there it usually pops up on the right.", likes: 2, replies: [{ id: "c3r1", authorId: "u1", time: "2 min", text: "It was hidden by the clouds, too bad!", likes: 1 }] },
];

const stories: ReadonlyArray<Story> = [
  { userId: "u1", seen: false, items: [{ seed: 101, caption: "Sunrise on the lake" }, { seed: 107, caption: "Breakfast at the hut" }, { seed: 113, caption: "Made it to the top!" }] },
  { userId: "u3", seen: false, items: [{ seed: 131, caption: "New components coming soon" }, { seed: 137, caption: "Behind the scenes" }] },
  { userId: "u4", seen: false, items: [{ seed: 149, caption: "Big Sur" }] },
  { userId: "u5", seen: true, items: [{ seed: 163, caption: "Morning workout" }, { seed: 167, caption: "Done: 12 km" }] },
  { userId: "u6", seen: true, items: [{ seed: 173, caption: "Today's harvest" }] },
  { userId: "u7", seen: true, items: [{ seed: 181, caption: "Concert tonight" }] },
];

const gallery: ReadonlyArray<Media> = [
  { seed: 201, label: "Peaks at sunset", ratio: "portrait" },
  { seed: 211, label: "Calm lake", ratio: "landscape" },
  { seed: 223, label: "Woods in autumn", ratio: "square" },
  { seed: 227, label: "Mountain road", ratio: "portrait" },
  { seed: 229, label: "Fog over the valley", ratio: "landscape" },
  { seed: 233, label: "Mountain hut at dusk", ratio: "square" },
  { seed: 239, label: "Glacier", ratio: "landscape" },
  { seed: 241, label: "Wildflower meadow", ratio: "portrait" },
  { seed: 251, label: "Ridgeline", ratio: "square" },
];

const episode = {
  show: "After Hours",
  title: "Episode 42 · How to build a design system",
  host: "With Emma Carter and Marcus Brown",
  duration: 2538,
  seed: 307,
  chapters: [
    { time: 0, title: "Introduction" },
    { time: 214, title: "Why a design system" },
    { time: 690, title: "Tokens, colors and typography" },
    { time: 1320, title: "Motion with purpose" },
    { time: 1905, title: "Accessibility first" },
    { time: 2310, title: "Listener questions" },
  ] satisfies ReadonlyArray<Chapter>,
};

const captions: ReadonlyArray<{ start: number; end: number; text: string }> = [
  { start: 0.5, end: 3.5, text: "Welcome to the Fenix studio." },
  { start: 4, end: 7.5, text: "Today we'll show you how a component comes to life." },
  { start: 8, end: 11.5, text: "It starts with an idea, then we test it, then we refine it." },
  { start: 12, end: 15.5, text: "Every animation has a reason to be there." },
  { start: 16, end: 19.5, text: "Thanks for watching." },
];

function findUser(id: string): SocialUser {
  return users.find((user) => user.id === id) ?? (users[0] as SocialUser);
}

function compact(value: number): string {
  const short = (number: number) => (Math.round(number * 10) / 10).toLocaleString("en-US", { maximumFractionDigits: 1 });
  if (Math.abs(value) < 1000) return String(value);
  if (Math.abs(value) < 1_000_000) return `${short(value / 1000)}K`;
  return `${short(value / 1_000_000)}M`;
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
