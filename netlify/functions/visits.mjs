import { getStore } from "@netlify/blobs";

// Visitor counter: POST adds one visit (sent once per browser session), GET only reads.
export default async (req) => {
  const store = getStore({ name: "site-stats", consistency: "strong" });
  let n = Number(await store.get("visits")) || 0;
  if (req.method === "POST") {
    n += 1;
    await store.set("visits", String(n));
  }
  return Response.json({ visits: n }, { headers: { "cache-control": "no-store" } });
};
