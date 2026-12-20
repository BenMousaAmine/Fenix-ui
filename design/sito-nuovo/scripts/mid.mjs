export default async ({ run, log, wait, click, size }) => {
  for (const delay of [0, 100, 300, 600, 900]) {
    await run("localStorage.clear(); location.hash = 'home'");
    await wait(700);
    await run("window.hits = []; addEventListener('click', (e) => window.hits.push(e.target.tagName + '.' + (e.target.textContent || '').slice(0, 14)), { capture: true, once: false })");
    await run(`(() => { document.querySelector('main [data-look=harbor]').click(); })()`);
    await wait(delay);
    await click("main a", "Read the guide");
    await wait(300);
    log("click", delay, "ms into the change:", await run("location.hash + ' ' + JSON.stringify(window.hits)"));
    await wait(1500);
    await run("document.querySelector('[data-look=ember]')?.click()");
    await wait(1500);
  }
};
