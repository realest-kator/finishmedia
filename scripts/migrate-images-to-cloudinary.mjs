/**
 * Finish Media — Migrate WordPress Images to Cloudinary
 *
 * Uploads all `https://finishmedia.org/wp-content/uploads/...` image URLs
 * found in `app/data/finishmedia.ts` and `supabase_finishmedia_seed.sql`
 * to your Finish Media Cloudinary account, then rewrites those files with
 * the new `res.cloudinary.com` URLs.
 *
 * Usage (once Finish Media Cloudinary keys are set in .env.local):
 *   node scripts/migrate-images-to-cloudinary.mjs
 */

import fs from "fs";
import path from "path";
import dotenv from "dotenv";
import { v2 as cloudinary } from "cloudinary";

dotenv.config({ path: path.resolve(process.cwd(), ".env.local") });

const cloudName = process.env.NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME;
const apiKey = process.env.CLOUDINARY_API_KEY;
const apiSecret = process.env.CLOUDINARY_API_SECRET;

if (!cloudName || !apiKey || !apiSecret) {
  console.error(
    "Missing Cloudinary credentials in .env.local (NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME, CLOUDINARY_API_KEY, CLOUDINARY_API_SECRET)."
  );
  process.exit(1);
}

cloudinary.config({
  cloud_name: cloudName,
  api_key: apiKey,
  api_secret: apiSecret,
  secure: true,
});

const TARGET_FILES = [
  path.resolve(process.cwd(), "app", "data", "finishmedia.ts"),
  path.resolve(process.cwd(), "supabase", "seed.sql"),
];

const WP_URL_RE = /https:\/\/(?:finishmedia\.org|finishmedia\.biggistdaily\.com)\/wp-content\/uploads\/[^\s"'`\)>]+/g;

async function main() {
  const uniqueUrls = new Set();
  for (const file of TARGET_FILES) {
    if (!fs.existsSync(file)) continue;
    const text = fs.readFileSync(file, "utf8");
    const matches = text.match(WP_URL_RE) || [];
    matches.forEach((u) => uniqueUrls.add(u));
  }

  if (uniqueUrls.size === 0) {
    console.log("No WordPress upload URLs left to migrate.");
    return;
  }

  console.log(`Found ${uniqueUrls.size} unique WordPress image URL(s) to migrate to Cloudinary (${cloudName})...`);
  const urlMap = new Map();

  for (const url of uniqueUrls) {
    try {
      const base = path.basename(new URL(url).pathname).replace(/\.[^.]+$/, "");
      const res = await cloudinary.uploader.upload(url, {
        folder: "finish_media/migrated",
        public_id: base,
        overwrite: false,
        unique_filename: false,
        resource_type: "image",
      });
      urlMap.set(url, res.secure_url);
      console.log(`  OK: ${url} -> ${res.secure_url}`);
    } catch (err) {
      console.error(`  FAIL: ${url} ->`, err instanceof Error ? err.message : err);
    }
  }

  for (const file of TARGET_FILES) {
    if (!fs.existsSync(file)) continue;
    let text = fs.readFileSync(file, "utf8");
    let count = 0;
    for (const [oldUrl, newUrl] of urlMap.entries()) {
      if (text.includes(oldUrl)) {
        text = text.split(oldUrl).join(newUrl);
        count += 1;
      }
    }
    fs.writeFileSync(file, text, "utf8");
    console.log(`Updated ${path.basename(file)} (${count} URL replacement(s)).`);
  }
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
