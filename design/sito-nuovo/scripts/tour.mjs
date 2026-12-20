export default async ({ run, log, wait, click }) => {
  const font = () => run("getComputedStyle(document.body).fontFamily.slice(0, 14)");
  await click("header a", "Docs");
  await wait(500);
  const before = await font();
  await wait(9000);
  log("reading docs", before, "->", await font());
  await run("location.hash = 'home'");
  await wait(6000);
  log("back home, tour goes on", await font());
};
