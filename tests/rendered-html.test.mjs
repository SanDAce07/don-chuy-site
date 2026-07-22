import assert from "node:assert/strict";
import { access, readFile } from "node:fs/promises";
import test from "node:test";

const templateRoot = new URL("../", import.meta.url);

async function render(pathname = "/") {
  const workerUrl = new URL("../dist/server/index.js", import.meta.url);
  workerUrl.searchParams.set("test", `${process.pid}-${Date.now()}`);
  const { default: worker } = await import(workerUrl.href);

  return worker.fetch(
    new Request(`http://localhost${pathname}`, {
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
  assert.match(html, /Choose what you want to see/);
  assert.match(html, /href="\/favorites"/);
  assert.match(html, /href="\/menu"/);
  assert.match(html, /href="\/visit"/);
  assert.match(html, /White Queso Dip|white queso/i);
  assert.match(html, /Pick your plate, then let DoorDash handle the details/);
  assert.match(
    html,
    /https:\/\/www\.doordash\.com\/store\/don-chuy-west-monroe-west-monroe-32540067\/50871346\//,
  );
  assert.match(html, /"@type":"Restaurant"/);
  assert.match(html, /og:image/);
  assert.doesNotMatch(html, /cheese sauce|yellow cheese|yellow sauce/i);
  assert.doesNotMatch(html, /codex-preview|Your site is taking shape|SkeletonPreview/);
});

test("server-renders the favorites page with dish photos", async () => {
  const response = await render("/favorites");
  assert.equal(response.status, 200);

  const html = await response.text();
  assert.match(html, /Popular plates/);
  assert.match(html, /A few favorites with main-character energy/);
  assert.match(html, /White Queso Dip/);
  assert.match(html, /\/dishes\/cheese-dip\.jpg/);
  assert.match(html, /\/dishes\/happy-plate\.jpg/);
  assert.match(html, /\/dishes\/street-tacos\.jpg/);
  assert.match(html, /\/dishes\/chicken-quesadilla\.jpg/);
  assert.match(html, /Mesquite Grilled Chicken Quesadilla/);
  assert.doesNotMatch(html, /cheese sauce|yellow cheese|yellow sauce/i);
});

test("server-renders the complete menu page", async () => {
  const response = await render("/menu");
  assert.equal(response.status, 200);

  const html = await response.text();
  assert.match(html, /Complete DoorDash menu/);
  assert.match(html, /Browse the full Don Chuy menu/);
  assert.match(html, /Burrito Grande/);
  assert.match(html, /Fried Ice Cream/);
  assert.match(html, /Lunch Platillos Combinados/);
  assert.match(html, /Order Full Menu on DoorDash/);
  assert.doesNotMatch(html, /cheese sauce|yellow cheese|yellow sauce/i);
});

test("server-renders the visit page", async () => {
  const response = await render("/visit");
  assert.equal(response.status, 200);

  const html = await response.text();
  assert.match(html, /125 Constitution Dr/);
  assert.match(html, /318-855-3990/);
  assert.match(html, /11:00 AM - 9:30 PM/);
  assert.match(html, /Directions/);
  assert.match(html, /Order ahead for pickup or delivery/);
});

test("starter preview artifacts are removed", async () => {
  const [page, layout, packageJson, components] = await Promise.all([
    readFile(new URL("../app/page.tsx", import.meta.url), "utf8"),
    readFile(new URL("../app/layout.tsx", import.meta.url), "utf8"),
    readFile(new URL("../package.json", import.meta.url), "utf8"),
    readFile(new URL("../app/components.tsx", import.meta.url), "utf8"),
  ]);

  assert.doesNotMatch(page, /_sites-preview|SkeletonPreview|codex-preview/);
  assert.doesNotMatch(layout, /Starter Project|next\/font\/google|codex-preview/);
  assert.doesNotMatch(packageJson, /react-loading-skeleton/);
  assert.doesNotMatch(components, /cheese sauce|yellow cheese|yellow sauce/i);

  await access(new URL("public/og.png", templateRoot));
  await access(new URL("public/favicon.svg", templateRoot));
  await access(new URL("public/dishes/cheese-dip.jpg", templateRoot));
  await access(new URL("public/dishes/happy-plate.jpg", templateRoot));
  await access(new URL("public/dishes/street-tacos.jpg", templateRoot));
  await access(new URL("public/dishes/chicken-quesadilla.jpg", templateRoot));
  await assert.rejects(access(new URL("app/_sites-preview", templateRoot)));
});
