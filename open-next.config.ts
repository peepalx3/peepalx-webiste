import { defineCloudflareConfig } from "@opennextjs/cloudflare";
import kvIncrementalCache from "@opennextjs/cloudflare/overrides/incremental-cache/kv-incremental-cache";

/**
 * OpenNext configuration for running this Next.js site on a Cloudflare Worker.
 *
 * Next's incremental cache is stored in the `NEXT_INC_CACHE_KV` KV namespace
 * (see wrangler.jsonc).
 */
export default defineCloudflareConfig({
  incrementalCache: kvIncrementalCache,
});
