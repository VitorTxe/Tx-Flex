import { readFile } from "node:fs/promises";
import { test } from "node:test";
import assert from "node:assert/strict";
import ts from "typescript";

const source = await readFile(new URL("../backend/services/email.service.ts", import.meta.url), "utf8");
const { outputText } = ts.transpileModule(source, { compilerOptions: { target: ts.ScriptTarget.ES2022, module: ts.ModuleKind.ES2022 } });
const { sendPasswordResetEmail } = await import(`data:text/javascript;base64,${Buffer.from(outputText).toString("base64")}`);
const input = { toEmail: "runner@example.com", userName: '<script>"&', resetUrl: "https://example.com/redefinir-senha?token=test&other=1" };

test("Brevo: configuração, envio, escape e falhas sem rede real", async (t) => {
  t.mock.method(console, "error", () => {});
  const request = t.mock.method(globalThis, "fetch", async () => new Response(JSON.stringify({ messageId: "brevo-id" }), { status: 201 }));
  const keys = ["BREVO_API_KEY", "BREVO_FROM_EMAIL", "BREVO_FROM_NAME"];
  const previous = Object.fromEntries(keys.map((key) => [key, process.env[key]]));
  t.after(() => {
    for (const key of keys) {
      if (previous[key] === undefined) delete process.env[key];
      else process.env[key] = previous[key];
    }
  });
  process.env.BREVO_API_KEY = "";
  process.env.BREVO_FROM_EMAIL = "sender@example.com";
  assert.equal((await sendPasswordResetEmail(input)).success, false);
  assert.equal(request.mock.callCount(), 0);

  process.env.BREVO_API_KEY = "xsmtpsib-test-key";
  assert.equal((await sendPasswordResetEmail(input)).success, false);
  assert.equal(request.mock.callCount(), 0);

  process.env.BREVO_API_KEY = "test-key";
  process.env.BREVO_FROM_NAME = "Tx Flex";
  assert.deepEqual(await sendPasswordResetEmail(input), { success: true, id: "brevo-id" });
  const [url, options] = request.mock.calls[0].arguments;
  assert.equal(url, "https://api.brevo.com/v3/smtp/email");
  assert.equal(options.headers["api-key"], "test-key");
  const body = JSON.parse(options.body);
  assert.deepEqual(body.sender, { email: "sender@example.com", name: "Tx Flex" });
  assert.equal(body.to[0].email, input.toEmail);
  assert.ok(body.textContent.includes(input.resetUrl));
  assert.ok(body.htmlContent.includes("&lt;script&gt;&quot;&amp;"));
  assert.ok(body.htmlContent.includes("token=test&amp;other=1"));

  request.mock.mockImplementation(async () => new Response("{}", { status: 401 }));
  assert.equal((await sendPasswordResetEmail(input)).success, false);
  request.mock.mockImplementation(async () => new Response("{}", { status: 201 }));
  assert.equal((await sendPasswordResetEmail(input)).success, false);
  request.mock.mockImplementation(async () => { throw new Error("Network unavailable"); });
  assert.equal((await sendPasswordResetEmail(input)).success, false);
});
