import assert from "node:assert/strict";
import { access, readFile } from "node:fs/promises";
import test from "node:test";

async function render() {
  const workerUrl = new URL("../dist/server/index.js", import.meta.url);
  workerUrl.searchParams.set("test", `${process.pid}-${Date.now()}`);
  const { default: worker } = await import(workerUrl.href);

  return worker.fetch(
    new Request("http://localhost/", {
      headers: { accept: "text/html" },
    }),
    {
      ASSETS: {
        fetch: async () => new Response("Not found", { status: 404 }),
      },
    },
    {
      waitUntil() {},
      passThroughOnException() {},
    },
  );
}

test("server-renders the IoT monetization book site", async () => {
  const response = await render();
  assert.equal(response.status, 200);
  assert.match(response.headers.get("content-type") ?? "", /^text\/html\b/i);

  const html = await response.text();
  assert.match(html, /<html lang="zh-CN">/);
  assert.match(html, /<title>IoT 设备 App 广告变现从 0 到 1｜黄西湖<\/title>/);
  assert.match(
    html,
    /<h1 id="book-title"><span class="title-line">IoT 设备 App 广告变现<\/span><span class="title-line title-accent">从 0 到 1<\/span><\/h1>/,
  );
  assert.match(html, /30 天跑通第一版可验证、可回滚、可复盘的广告收入闭环/);
  assert.match(html, /七个模块，把复杂问题压成可执行动作/);
  assert.match(html, /黄西湖/);
  assert.doesNotMatch(html, /codex-preview|Your site is taking shape|react-loading-skeleton/);
});

test("keeps the finished site metadata, assets, and responsive contract", async () => {
  const [page, layout, css] = await Promise.all([
    readFile(new URL("../app/page.tsx", import.meta.url), "utf8"),
    readFile(new URL("../app/layout.tsx", import.meta.url), "utf8"),
    readFile(new URL("../app/globals.css", import.meta.url), "utf8"),
  ]);

  assert.match(page, /<span className="title-line">IoT 设备 App 广告变现<\/span>/);
  assert.match(page, /<span className="title-line title-accent">从 0 到 1<\/span>/);
  assert.match(page, /href="#route"/);
  assert.match(page, /href="#chapters"/);
  assert.match(page, /href="#toolkit"/);
  assert.match(page, /href="#author"/);
  assert.match(layout, /title: "IoT 设备 App 广告变现从 0 到 1｜黄西湖"/);
  assert.match(layout, /<html lang="zh-CN">/);
  assert.doesNotMatch(layout, /codex-preview|_sites-preview|Starter Project/);
  assert.match(css, /@media \(max-width: 760px\)/);
  assert.match(css, /prefers-reduced-motion: reduce/);
  assert.match(css, /\.title-line \{ display: block; white-space: nowrap; \}/);

  for (const asset of [
    "30-day-roadmap.png",
    "ad-funnel-diagnostic.png",
    "ai-ops-loop.png",
    "iot-book-cover.png",
    "iot-placement-matrix.png",
  ]) {
    await access(new URL(`../public/book/${asset}`, import.meta.url));
  }
});
