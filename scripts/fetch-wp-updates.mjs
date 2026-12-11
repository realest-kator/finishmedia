/**
 * Finish Media — Fetch Live WP Updates
 *
 * Pulls the latest content from the live WordPress REST API
 * (finishmedia.org) and regenerates supabase/seed.sql +
 * optionally app/data/finishmedia.ts.
 *
 * Usage:
 *   node scripts/fetch-wp-updates.mjs
 *   node scripts/fetch-wp-updates.mjs --sync-data   # also rewrites finishmedia.ts
 *
 * Requires the site to be live and the REST API to be accessible.
 * Saves a local snapshot to finishmedia-wp-export.json (one level up)
 * so subsequent runs can be diff'd.
 */

import fs from "fs";
import path from "path";
import https from "https";

const SITE_URL = "https://finishmedia.org";
const EXPORT_PATH = path.resolve(process.cwd(), "..", "finishmedia-wp-export.json");
const SYNC_DATA = process.argv.includes("--sync-data");

// ── REST API helpers ──────────────────────────────────────────────────────────

function fetchJson(url) {
  return new Promise((resolve, reject) => {
    const req = https.get(url, { headers: { "User-Agent": "FinishMedia-Sync/1.0" } }, (res) => {
      let body = "";
      res.on("data", (chunk) => (body += chunk));
      res.on("end", () => {
        if (res.statusCode !== 200) {
          return reject(new Error(`HTTP ${res.statusCode} from ${url}`));
        }
        try {
          resolve(JSON.parse(body));
        } catch (e) {
          reject(new Error(`Invalid JSON from ${url}: ${e.message}`));
        }
      });
    });
    req.on("error", reject);
    req.setTimeout(30000, () => { req.destroy(); reject(new Error(`Timeout: ${url}`)); });
  });
}

async function fetchAllPages(endpoint, perPage = 100) {
  const results = [];
  let page = 1;
  while (true) {
    const url = `${SITE_URL}/wp-json/wp/v2/${endpoint}?per_page=${perPage}&page=${page}&_embed`;
    let batch;
    try {
      batch = await fetchJson(url);
    } catch (err) {
      if (page === 1) throw err;
      break; // last page exceeded
    }
    if (!Array.isArray(batch) || batch.length === 0) break;
    results.push(...batch);
    if (batch.length < perPage) break;
    page++;
  }
  return results;
}

// ── Map WP REST API responses to the export shape ────────────────────────────

function mapTalent(post) {
  const acf = post.acf || {};
  const featured = post._embedded?.["wp:featuredmedia"]?.[0]?.source_url || "";
  const terms = post._embedded?.["wp:term"] || [];
  const talentCats = terms.flat().filter((t) => t.taxonomy === "talent_category");
  return {
    id: post.id,
    slug: post.slug,
    title: post.title?.rendered || "",
    status: post.status,
    featured_image: featured,
    content_raw: post.content?.rendered || "",
    excerpt: post.excerpt?.rendered || "",
    modified: post.modified || "",
    menu_order: post.menu_order || 0,
    author: "FMadmin",
    acf,
    meta: post.meta || {},
    terms: { talent_category: talentCats },
  };
}

function mapEvent(post) {
  const acf = post.acf || {};
  const featured = post._embedded?.["wp:featuredmedia"]?.[0]?.source_url || "";
  return {
    id: post.id,
    slug: post.slug,
    title: post.title?.rendered || "",
    status: post.status,
    featured_image: featured,
    content_raw: post.content?.rendered || "",
    modified: post.modified || "",
    acf,
    meta: post.meta || {},
  };
}

function mapPromotion(post) {
  const acf = post.acf || {};
  const featured = post._embedded?.["wp:featuredmedia"]?.[0]?.source_url || "";
  return {
    id: post.id,
    slug: post.slug,
    title: post.title?.rendered || "",
    status: post.status,
    featured_image: featured,
    content_raw: post.content?.rendered || "",
    excerpt: post.excerpt?.rendered || "",
    modified: post.modified || "",
    acf,
    meta: post.meta || {},
  };
}

function mapGallery(post) {
  const acf = post.acf || {};
  const featured = post._embedded?.["wp:featuredmedia"]?.[0]?.source_url || "";
  return {
    id: post.id,
    slug: post.slug,
    title: post.title?.rendered || "",
    status: post.status,
    featured_image: featured,
    modified: post.modified || "",
    acf,
    meta: post.meta || {},
  };
}

// ── Main ─────────────────────────────────────────────────────────────────────

async function main() {
  console.log(`Fetching live content from ${SITE_URL}...`);

  const [talents, events, promotions, gallery] = await Promise.all([
    fetchAllPages("talent").catch((e) => { console.warn("talents:", e.message); return []; }),
    fetchAllPages("event").catch((e) => { console.warn("events:", e.message); return []; }),
    fetchAllPages("promotions").catch((e) => { console.warn("promotions:", e.message); return []; }),
    fetchAllPages("gallery").catch((e) => { console.warn("gallery:", e.message); return []; }),
  ]);

  console.log(`Fetched: ${talents.length} talents, ${events.length} events, ${promotions.length} promotions, ${gallery.length} gallery items`);

  // Build export shape compatible with sync-wp-export.mjs
  const exportData = {
    exported_at: new Date().toISOString(),
    site: { url: SITE_URL },
    global_player: {},
    content: {
      talent: talents.map(mapTalent),
      event: events.map(mapEvent),
      promotions: promotions.map(mapPromotion),
      gallery: gallery.map(mapGallery),
      post: [],
      page: [],
      talent_application: [],
    },
  };

  fs.writeFileSync(EXPORT_PATH, JSON.stringify(exportData, null, 2), "utf8");
  console.log(`Saved snapshot -> ${EXPORT_PATH}`);

  // Run the existing seed generator against the new snapshot
  const { execSync } = await import("child_process");
  const syncArgs = SYNC_DATA ? "--sync-data" : "";
  execSync(`node scripts/sync-wp-export.mjs ${syncArgs}`, { stdio: "inherit", cwd: process.cwd() });

  console.log("\nDone. Run supabase/seed.sql in the Supabase SQL Editor to apply updates.");
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
