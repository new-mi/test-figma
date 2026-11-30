import { strict as assert } from "node:assert";
import { once } from "node:events";
import type { AddressInfo } from "node:net";
import { after, before, test } from "node:test";
import { createApiServer } from "../../server/app.ts";

const server = createApiServer();
let baseUrl: string;

before(async () => {
  server.listen(0, "127.0.0.1");
  await once(server, "listening");
  baseUrl = `http://127.0.0.1:${(server.address() as AddressInfo).port}`;
});
after(() => new Promise<void>((resolve, reject) => {
  server.close(error => error ? reject(error) : resolve());
}));

test("API reports readiness", async () => {
  const response = await fetch(baseUrl + "/api/health");
  assert.equal(response.status, 200);
  assert.deepEqual(await response.json(), { status: "ok" });
});

test("catalog exposes the five widget types", async () => {
  const response = await fetch(baseUrl + "/api/widget-types");
  assert.equal(response.status, 200);
  assert.deepEqual(await response.json(), {
    types: ["form", "quiz", "stories", "fortune-wheel", "map"],
  });
});

test("unknown paths and unsupported methods have distinct responses", async () => {
  assert.equal((await fetch(baseUrl + "/api/missing")).status, 404);
  const response = await fetch(baseUrl + "/api/widget-types", { method: "POST" });
  assert.equal(response.status, 405);
  assert.equal(response.headers.get("allow"), "GET");
});
