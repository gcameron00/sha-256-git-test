import { test } from "node:test";
import assert from "node:assert/strict";
import worker from "../src/index.js";

const env = {
  ENVIRONMENT: "test",
  ASSETS: { fetch: async () => new Response("asset", { status: 200 }) },
};

test("/api/health reports the environment", async () => {
  const res = await worker.fetch(new Request("https://example.com/api/health"), env);
  assert.equal(res.status, 200);
  assert.deepEqual(await res.json(), { ok: true, environment: "test" });
});

test("/api/info reports the repository and object format", async () => {
  const res = await worker.fetch(new Request("https://example.com/api/info"), env);
  assert.equal(res.status, 200);
  assert.deepEqual(await res.json(), {
    repository: "gcameron00/sha-256-git-test",
    objectFormat: "sha256",
    environment: "test",
  });
});

test("other paths fall through to static assets", async () => {
  const res = await worker.fetch(new Request("https://example.com/nope"), env);
  assert.equal(await res.text(), "asset");
});
