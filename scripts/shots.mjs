// Takes every screenshot in shots.json with headless Chrome over CDP.
// Chrome must already run with remote debugging on :9222, and the entry server
// must serve app/ (node serve.ts --port <port>).
//   node scripts/shots.mjs [port]
// Cache is disabled: a stale stylesheet once masked a real overflow bug.
import { readFileSync, writeFileSync, statSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';

const here = fileURLToPath(new URL('..', import.meta.url));
const port = Number(process.argv[2]) || 8080;
const shots = JSON.parse(readFileSync(join(here, 'shots.json'), 'utf8'));

const list = await (await fetch('http://127.0.0.1:9222/json/list')).json();
const target = list.find((t) => t.type === 'page');
if (!target) throw new Error('no Chrome page target on :9222 — start Chrome with --remote-debugging-port=9222');
const ws = new WebSocket(target.webSocketDebuggerUrl);
let id = 0;
const pending = new Map();
ws.onmessage = (ev) => {
  const msg = JSON.parse(ev.data);
  if (msg.id && pending.has(msg.id)) {
    const { resolve, reject } = pending.get(msg.id);
    pending.delete(msg.id);
    msg.error ? reject(new Error(JSON.stringify(msg.error))) : resolve(msg.result);
  }
};
await new Promise((resolve, reject) => { ws.onopen = resolve; ws.onerror = reject; });
function send(method, params = {}) {
  const mid = ++id;
  ws.send(JSON.stringify({ id: mid, method, params }));
  return new Promise((resolve, reject) => pending.set(mid, { resolve, reject }));
}
async function evalJs(expression) {
  const r = await send('Runtime.evaluate', { expression, returnByValue: true });
  if (r.exceptionDetails) throw new Error('eval failed: ' + JSON.stringify(r.exceptionDetails));
  return r.result.value;
}

await send('Page.enable');
await send('Runtime.enable');
await send('Network.enable');
await send('Network.setCacheDisabled', { cacheDisabled: true });

for (const shot of shots) {
  const { width, height } = shot.viewport;
  await send('Emulation.setDeviceMetricsOverride', { width, height, deviceScaleFactor: 1, mobile: width < 600 });
  await send('Page.navigate', { url: `http://localhost:${port}/${shot.path}` });
  let ready = false;
  for (let i = 0; i < 100; i++) {
    await new Promise((r) => setTimeout(r, 200));
    if (await evalJs('window.__shotReady === true')) { ready = true; break; }
  }
  if (!ready) throw new Error(`shot never became ready: ${shot.path}`);
  const format = shot.file.endsWith('.png') ? 'png' : 'jpeg';
  const pic = await send('Page.captureScreenshot', { format, quality: format === 'jpeg' ? 85 : undefined });
  const out = join(here, 'screenshots', shot.file);
  writeFileSync(out, Buffer.from(pic.data, 'base64'));
  const size = statSync(out).size;
  console.log(`wrote ${shot.file} ${width}x${height} ${size} bytes${size > 262144 ? ' — OVER 256 KiB!' : ''}`);
}
process.exit(0);
