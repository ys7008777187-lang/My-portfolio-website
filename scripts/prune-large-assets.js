/**
 * Removes files from out/ that exceed Cloudflare Pages' 25 MiB per-file limit
 * when NEXT_PUBLIC_ASSET_CDN is configured to serve media from R2 CDN.
 */
const fs = require('fs');
const path = require('path');

try {
  const dotenv = require('dotenv');
  for (const name of ['.env.local', '.env.production', '.env']) {
    const p = path.resolve(process.cwd(), name);
    if (fs.existsSync(p)) dotenv.config({ path: p });
  }
} catch {
  // Proceed with process.env when dotenv is unavailable.
}

const MAX_PAGES_ASSET_BYTES = 25 * 1024 * 1024;
const OUT_DIR = path.resolve(process.cwd(), 'out');
const CDN_BASE = (process.env.NEXT_PUBLIC_ASSET_CDN || '').trim();

if (!fs.existsSync(OUT_DIR)) {
  console.log('prune-large-assets: out/ directory not found, skipping.');
  process.exit(0);
}

// Never deploy nested reference repo dependencies (public/Basecamp Assignment/node_modules)
const nestedNodeModules = path.join(OUT_DIR, 'Basecamp Assignment', 'node_modules');
if (fs.existsSync(nestedNodeModules)) {
  fs.rmSync(nestedNodeModules, { recursive: true, force: true });
  console.log('prune-large-assets: stripped unused out/Basecamp Assignment/node_modules.');
}

if (!CDN_BASE) {
  console.log('prune-large-assets: NEXT_PUBLIC_ASSET_CDN not set, keeping all files in out/.');
  process.exit(0);
}

const removed = [];

function walkAndPrune(dir) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const fullPath = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      walkAndPrune(fullPath);
    } else if (entry.isFile()) {
      const size = fs.statSync(fullPath).size;
      if (size >= MAX_PAGES_ASSET_BYTES) {
        fs.unlinkSync(fullPath);
        const rel = path.relative(OUT_DIR, fullPath).split(path.sep).join('/');
        removed.push({ rel, mb: (size / (1024 * 1024)).toFixed(2) });
      }
    }
  }
}

walkAndPrune(OUT_DIR);

if (removed.length > 0) {
  console.log(`prune-large-assets: removed ${removed.length} file(s) >= 25 MiB from out/ (served via ${CDN_BASE}):`);
  for (const item of removed) {
    console.log(`  - ${item.rel} (${item.mb} MB)`);
  }
} else {
  console.log('prune-large-assets: no files >= 25 MiB found in out/.');
}
