// Tells Bing (and the other IndexNow engines: Yandex, Seznam, Naver, Yep…) that the site's pages
// changed, so they recrawl them soon. Run it after a deploy has finished:
//
//   npm run indexnow
//
// It reads the live sitemap, then submits every URL in it to https://www.bing.com/indexnow.
// The key is not a secret: IndexNow proves the site is ours by fetching the key file from the site,
// public/<key>.txt, whose only content is the key. Google does not use IndexNow.
// Options: --dry-run prints what would be sent. SITE=https://… overrides the site address.
import { readdirSync, readFileSync } from "node:fs";

const SITE = process.env.SITE ?? "https://www.trusspayroll.com";
const dryRun = process.argv.includes("--dry-run");

const keyFile = readdirSync("public").find((file) => /^[0-9a-f]{32}\.txt$/.test(file));
if (!keyFile) throw new Error("No IndexNow key file (public/<32 hex characters>.txt).");
const key = readFileSync(`public/${keyFile}`, "utf8").trim();
if (`${key}.txt` !== keyFile) throw new Error(`public/${keyFile} must contain exactly its own name's key.`);

const sitemap = await fetch(`${SITE}/sitemap.xml`);
if (!sitemap.ok) throw new Error(`Could not read ${SITE}/sitemap.xml: HTTP ${sitemap.status}`);
const urls = [...(await sitemap.text()).matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1].trim());
if (urls.length === 0) throw new Error("The sitemap lists no URLs.");

const live = await fetch(`${SITE}/${keyFile}`);
if (!live.ok || (await live.text()).trim() !== key) {
  throw new Error(`${SITE}/${keyFile} is not live yet with the key: deploy first, then run this again.`);
}

const body = { host: new URL(SITE).host, key, keyLocation: `${SITE}/${keyFile}`, urlList: urls };
if (dryRun) {
  console.log(JSON.stringify(body, null, 2));
  process.exit(0);
}

const response = await fetch("https://www.bing.com/indexnow", {
  method: "POST",
  headers: { "Content-Type": "application/json; charset=utf-8" },
  body: JSON.stringify(body),
});
const meaning = {
  200: "accepted",
  202: "received; the key will be checked",
  400: "bad request",
  403: "the key was not valid (is the key file live?)",
  422: "a URL does not belong to the host, or the key does not match",
  429: "too many requests: try again later",
};
console.log(`IndexNow: HTTP ${response.status} (${meaning[response.status] ?? "unexpected"}) for ${urls.length} URLs.`);
if (response.status >= 300) process.exit(1);
