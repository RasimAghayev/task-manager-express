const { test } = require("node:test");
const assert = require("node:assert/strict");
const { once } = require("node:events");
const { createServer } = require("../server");

test("GET / answers 200 with body OK", async () => {
  const server = createServer().listen(0);
  await once(server, "listening");
  try {
    const { port } = server.address();
    const res = await fetch(`http://127.0.0.1:${port}/`);
    assert.equal(res.status, 200);
    assert.equal(await res.text(), "OK");
  } finally {
    server.close();
  }
});
