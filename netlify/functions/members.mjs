// Public member count: GET /api/members -> {"count": N}
import { getStore } from "@netlify/blobs";

// Members who joined before the live counter was switched on.
const BASE = 56;

export default async () => {
  let n = 0;
  try {
    const d = await getStore("community").get("signups", { type: "json" });
    n = (d && d.n) || 0;
  } catch (e) { console.error(e); }
  return new Response(JSON.stringify({ count: BASE + n }), {
    headers: { "content-type": "application/json", "cache-control": "public, max-age=30" },
  });
};

export const config = { path: "/api/members" };
