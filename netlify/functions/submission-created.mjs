// Runs automatically each time Netlify verifies a form submission (spam is filtered out first).
// Adds one to the member counter for every new "member-signup".
import { connectLambda, getStore } from "@netlify/blobs";

export const handler = async (event) => {
  try {
    const { payload } = JSON.parse(event.body || "{}");
    if (!payload || payload.form_name !== "member-signup") return { statusCode: 200, body: "ignored" };
    connectLambda(event);
    const store = getStore("community");
    for (let i = 0; i < 5; i++) {
      const cur = await store.getWithMetadata("signups", { type: "json" });
      const next = ((cur && cur.data && cur.data.n) || 0) + 1;
      const res = cur
        ? await store.setJSON("signups", { n: next }, { onlyIfMatch: cur.etag })
        : await store.setJSON("signups", { n: next }, { onlyIfNew: true });
      if (!res || res.modified !== false) break; // saved (or older library without conditional writes)
    }
    return { statusCode: 200, body: "counted" };
  } catch (e) {
    console.error("counter error", e);
    return { statusCode: 200, body: "error" };
  }
};
