export default async ({ run, log, wait, click, size, shot }) => {
  for (const [w, h] of [[1440, 820], [1280, 720], [1920, 1000], [390, 844]]) {
    await size(w, h);
    await wait(500);
    const tops = [];
    for (const look of ["ember", "paper", "harbor", "print", "sorbet", "glass"]) {
      await click(`main [data-look=${look}]`);
      await wait(1300);
      await run("scrollTo(0, 0)");
      tops.push(await run("Math.round([...document.querySelectorAll('main a')].find((e) => e.textContent.includes('Read the guide')).getBoundingClientRect().top)"));
    }
    log(w, "button top per look", tops.join(" "), "overflow", await run("document.documentElement.scrollWidth - innerWidth"));
  }
  await size(1280, 720);
  await wait(600);
  await shot("z-1280");
  await run("localStorage.clear()");
};
