// gy-12atzr.1 — POST /api/waitlist forwards page + consent_version to join_waitlist(), and only then.
import { test } from "node:test";
import assert from "node:assert/strict";
import { onRequestPost } from "../functions/api/waitlist.js";

async function post(body, rpc = () => Response.json("00000000-0000-4000-8000-000000000000")) {
  const calls = [];
  const real = globalThis.fetch;
  globalThis.fetch = async (url, init) => {
    calls.push(JSON.parse(init.body));
    return rpc();
  };
  try {
    // gm-31d5: a real form post carries Origin and its fill time; these tests are about page + consent, not the guard.
    // Plain object: a Request may drop the forbidden Origin header; the handler uses only .url, .headers.get, .json.
    const request = {
      url: "https://getgymbo.com/api/waitlist",
      headers: new Headers({ Origin: "https://getgymbo.com" }),
      json: async () => ({ ft: 5000, ...body }),
    };
    const res = await onRequestPost({ request, env: {}, waitUntil: () => {} });
    return { status: res.status, calls };
  } finally {
    globalThis.fetch = real;
  }
}

test("a capture forwards page and consent version", async () => {
  const { status, calls } = await post({ email: "a@example.com", page: "/tools/bmi", consent_version: "gg-email-v1" });
  assert.equal(status, 200);
  assert.equal(calls[0].p_page, "/tools/bmi");
  assert.equal(calls[0].p_consent_version, "gg-email-v1");
});

test("the older form sends neither key", async () => {
  const { calls } = await post({ email: "a@example.com", source: "ig" });
  assert.deepEqual(Object.keys(calls[0]).sort(), ["p_email", "p_name", "p_phone", "p_source"]);
});

test("a page without consent reaches the database, whose refusal is a 400", async () => {
  const refused = () => Response.json({ code: "22023" }, { status: 400 });
  const { status, calls } = await post({ email: "a@example.com", page: "/tools" }, refused);
  assert.equal(calls[0].p_page, "/tools");
  assert.equal(status, 400);
});

test("an RPC failure is never a success", async () => {
  const down = () => Response.json({ code: "PGRST202" }, { status: 404 });
  const { status } = await post({ email: "a@example.com", consent_version: "gg-email-v1" }, down);
  assert.equal(status, 502);
});
