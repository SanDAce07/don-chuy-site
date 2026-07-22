import assert from "node:assert/strict";
import { access, readFile } from "node:fs/promises";
import test from "node:test";

const templateRoot = new URL("../", import.meta.url);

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

test("server-renders the Don Chuy homepage", async () => {
  const response = await render();
  assert.equal(response.status, 200);
  assert.match(response.headers.get("content-type") ?? "", /^text\/html\b/i);

  const html = await response.text();
  assert.match(html, /<title>Don Chuy Mexican Grill \| West Monroe, LA<\/title>/i);
  assert.match(html, /Don Chuy Mexican Grill/);
  assert.match(html, /Order on DoorDash/);
  assert.match(
    html,
    /https:\/\/www\.doordash\.com\/store\/don-chuy-west-monroe-west-monroe-32540067\/50871346\//,
  );
  assert.match(html, /125 Constitution Dr/);
  assert.match(html, /318-855-3990/);
  assert.match(html, /Mesquite Grilled Chicken Quesadilla/);
  assert.match(html, /Complete DoorDash menu/);
  assert.match(html, /Burrito Grande/);
  assert.match(html, /Fried Ice Cream/);
  assert.match(html, /Lunch Platillos Combinados/);
  assert.match(html, /Order Full Menu on DoorDash/);
  assert.match(html, /"@type":"Restaurant"/);
  assert.match(html, /og:image/);
  assert.doesNotMatch(html, /codex-preview|Your site is taking shape|SkeletonPreview/);
});

test("starter preview artifacts are removed", async () => {
  const [page, layout, packageJson] = await Promise.all([
    readFile(new URL("../app/page.tsx", import.meta.url), "utf8"),
    readFile(new URL("../app/layout.tsx", import.meta.url), "utf8"),
    readFile(new URL("../package.json", import.meta.url), "utf8"),
  ]);

  assert.doesNotMatch(page, /_sites-preview|SkeletonPreview|codex-preview/);
  assert.doesNotMatch(layout, /Starter Project|next\/font\/google|codex-preview/);
  assert.doesNotMatch(packageJson, /react-loading-skeleton/);

  await access(new URL("public/og.png", templateRoot));
  await access(new URL("public/favicon.svg", templateRoot));
  await assert.rejects(access(new URL("app/_sites-preview", templateRoot)));
});
