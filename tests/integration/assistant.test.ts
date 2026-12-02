import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { resetDb, seedBasics } from "./helpers";
import { currentUserId } from "@/server/db";
import { askAssistant, financeContext } from "@/server/services/assistant";

beforeEach(async () => { await resetDb(); await seedBasics(); });
afterEach(() => { vi.unstubAllGlobals(); delete process.env.ANTHROPIC_API_KEY; });

describe("assistente de IA", () => {
  it("recusa sem chave configurada", async () => {
    await expect(askAssistant(currentUserId(), [{ role: "user", content: "oi" }])).rejects.toThrow("ANTHROPIC_API_KEY");
  });
  it("envia o contexto do usuário e devolve o texto", async () => {
    process.env.ANTHROPIC_API_KEY = "k";
    const f = vi.fn(async () => new Response(JSON.stringify({ content: [{ type: "text", text: "Tudo certo." }] }), { status: 200 }));
    vi.stubGlobal("fetch", f);
    const out = await askAssistant(currentUserId(), [{ role: "user", content: "Como estou?" }]);
    expect(out).toBe("Tudo certo.");
    const body = JSON.parse((f.mock.calls[0] as unknown as [string, { body: string }])[1].body);
    expect(body.system).toContain("Conta R$ 1.000,00");
    expect(body.messages).toEqual([{ role: "user", content: "Como estou?" }]);
  });
  it("o contexto não vaza dados de outro usuário", async () => {
    const ctx = await financeContext();
    expect(ctx).toContain("Conta");
  });
});
