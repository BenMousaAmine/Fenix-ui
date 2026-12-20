import { readFileSync } from "node:fs";
export default async ({ run, shot, wait, send, log }) => {
  await send("Emulation.setEmulatedMedia", { features: [{ name: "prefers-reduced-motion", value: "reduce" }] });
  const styles = JSON.parse(readFileSync("shots/templates.json", "utf8"));
  for (const [slug, item] of Object.entries(styles)) {
    const base = await run("location.href.replace(/[^/]+$/, '')");
    await send("Page.navigate", { url: `${base}${slug}.html` });
    await wait(1800);
    for (const pause of [0, 1500, 1500]) {
      await wait(pause);
      await run(`(() => { document.querySelectorAll("#mine").forEach((e) => e.remove()); const s = document.createElement("style"); s.id = "mine"; document.head.append(s); s.textContent = ${JSON.stringify(item.css)}; document.documentElement.classList.toggle("dark", ${item.dark}); })()`);
    }
    await wait(2500);
    log(slug, await run("document.body.innerText.slice(0, 80).replaceAll('\\n', ' ')"));
    await shot(`t-${slug}`);
  }
};
