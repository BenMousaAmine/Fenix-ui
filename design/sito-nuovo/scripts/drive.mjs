import { spawn } from "node:child_process";
import { mkdtempSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join, resolve } from "node:path";

const chrome = "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome";
const [, , stepsFile, width = "1440", height = "820"] = process.argv;
const profile = mkdtempSync(join(tmpdir(), "drive-"));
const child = spawn(chrome, ["--headless=new", "--remote-debugging-port=0", `--user-data-dir=${profile}`, "--allow-file-access-from-files", "--no-first-run", "about:blank"]);
const endpoint = await new Promise((done) => {
  let log = "";
  child.stderr.on("data", (chunk) => {
    log += chunk;
    const match = log.match(/ws:\/\/\S+/);
    if (match) done(match[0]);
  });
});
const port = new URL(endpoint).port;
const targets = await (await fetch(`http://127.0.0.1:${port}/json`)).json();
const socket = new WebSocket(targets.find((target) => target.type === "page").webSocketDebuggerUrl);
await new Promise((done) => socket.addEventListener("open", done));
let next = 0;
const waiting = new Map();
socket.addEventListener("message", (event) => {
  const message = JSON.parse(event.data);
  if (message.id) waiting.get(message.id)?.(message.result ?? message.error);
  if (message.method === "Runtime.exceptionThrown") console.log("EXCEPTION", message.params.exceptionDetails.exception?.description?.slice(0, 400));
  if (message.method === "Runtime.consoleAPICalled" && message.params.type === "error") console.log("CONSOLE", JSON.stringify(message.params.args[0]?.value ?? "").slice(0, 400));
  if (message.method === "Network.loadingFailed") console.log("NETWORK", message.params.errorText);
});
const send = (method, params = {}) => new Promise((done) => {
  next += 1;
  waiting.set(next, done);
  socket.send(JSON.stringify({ id: next, method, params }));
});
const wait = (ms) => new Promise((done) => setTimeout(done, ms));
const run = async (expression) => {
  const reply = await send("Runtime.evaluate", { expression, awaitPromise: true, returnByValue: true });
  if (reply.exceptionDetails) console.log("EVAL", reply.exceptionDetails.exception?.description);
  return reply.result?.value;
};
const point = (selector, text) => run(`(() => { const all = [...document.querySelectorAll(${JSON.stringify(selector)})].filter((e) => e.getClientRects().length && (!${JSON.stringify(text ?? "")} || (e.getAttribute("aria-label") ?? "").includes(${JSON.stringify(text ?? "")}) || e.textContent.includes(${JSON.stringify(text ?? "")}))); const e = all[0]; if (!e) return null; e.scrollIntoView({ block: "nearest" }); const r = e.getBoundingClientRect(); return { x: r.x + r.width / 2, y: r.y + r.height / 2 }; })()`);
const click = async (selector, text) => {
  const at = await point(selector, text);
  if (!at) return console.log("MISSING", selector, text ?? "");
  for (const type of ["mouseMoved", "mousePressed", "mouseReleased"]) await send("Input.dispatchMouseEvent", { type, ...at, button: type === "mouseMoved" ? "none" : "left", clickCount: 1 });
  await wait(450);
};
const key = async (name, code) => {
  for (const type of ["keyDown", "keyUp"]) await send("Input.dispatchKeyEvent", { type, key: name, code: name, windowsVirtualKeyCode: code });
  await wait(250);
};
const type = async (text) => { await send("Input.insertText", { text }); await wait(200); };
const shot = async (name, full = false) => {
  const { data } = await send("Page.captureScreenshot", { format: "png", captureBeyondViewport: full });
  writeFileSync(resolve("shots", `${name}.png`), Buffer.from(data, "base64"));
};
await send("Page.enable");
await send("Runtime.enable");
await send("Network.enable");
const size = (w, h) => send("Emulation.setDeviceMetricsOverride", { width: w, height: h, deviceScaleFactor: 1, mobile: false });
await size(Number(width), Number(height));
await send("Page.navigate", { url: `file://${resolve(`site/${process.env.PAGE ?? "index.html"}`)}${process.env.HASH ?? ""}` });
await wait(2000);
const steps = await import(resolve(stepsFile));
await steps.default({ run, click, key, type, shot, wait, size, send, log: console.log });
socket.close();
child.kill();
