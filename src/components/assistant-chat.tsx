"use client";
import { useEffect, useRef, useState } from "react";
import { Send, Sparkles } from "lucide-react";
import { field } from "./form-kit";
import { askAI } from "@/app/(app)/actions";

interface Msg { role: "user" | "assistant"; content: string }
const SUGGESTIONS = ["Como foi meu mês até agora?", "Onde estou gastando mais?", "Quanto posso gastar por dia sem estourar?", "Qual dívida devo quitar primeiro?"];

/** Chat com o assistente de IA. O histórico fica só nesta tela (não é salvo). */
export function AssistantChat({ configured }: { configured: boolean }) {
  const [msgs, setMsgs] = useState<Msg[]>([]);
  const [text, setText] = useState("");
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState<string | null>(null);
  const end = useRef<HTMLDivElement>(null);
  useEffect(() => { end.current?.scrollIntoView({ behavior: "smooth", block: "end" }); }, [msgs, busy]);

  async function send(q: string) {
    const content = q.trim();
    if (!content || busy) return;
    const next = [...msgs, { role: "user" as const, content }];
    setMsgs(next); setText(""); setErr(null); setBusy(true);
    try {
      const r = await askAI(next);
      if (r.ok && r.data) setMsgs([...next, { role: "assistant", content: r.data }]); else setErr(r.ok ? "Resposta vazia." : r.error);
    } catch { setErr("Não foi possível falar com o assistente. Tente novamente."); }
    setBusy(false);
  }

  if (!configured) {
    return <p className="rounded-md border border-border bg-surface p-4 text-sm text-muted">O assistente ainda não foi ativado. O administrador precisa criar a variável <code>ANTHROPIC_API_KEY</code> na Vercel (chave da API da Anthropic) e fazer um novo deploy.</p>;
  }
  return (
    <div className="flex flex-col gap-3">
      <ul className="flex flex-col gap-2" aria-live="polite">
        {msgs.length === 0 && (
          <li className="rounded-md border border-border bg-surface p-4 text-sm">
            <p className="flex items-center gap-2 font-semibold"><Sparkles className="size-4 text-accent" aria-hidden />Pergunte sobre as suas finanças</p>
            <div className="mt-3 flex flex-wrap gap-2">{SUGGESTIONS.map((s) => <button key={s} onClick={() => send(s)} className="rounded-full bg-surface-2 px-3 py-2 text-left text-sm font-medium">{s}</button>)}</div>
          </li>
        )}
        {msgs.map((m, i) => (
          <li key={i} className={`max-w-[90%] whitespace-pre-wrap rounded-lg px-4 py-3 text-[15px] leading-relaxed ${m.role === "user" ? "self-end bg-accent text-on-accent" : "self-start border border-border bg-surface"}`}>{m.content}</li>
        ))}
        {busy && <li className="self-start rounded-lg border border-border bg-surface px-4 py-3 text-sm text-muted">Pensando…</li>}
      </ul>
      {err && <p role="alert" className="text-sm font-medium text-expense">{err}</p>}
      <form className="sticky bottom-20 flex gap-2 md:bottom-4" onSubmit={(e) => { e.preventDefault(); void send(text); }}>
        <input value={text} onChange={(e) => setText(e.target.value)} maxLength={1500} placeholder="Escreva sua pergunta…" aria-label="Pergunta ao assistente" className={field} />
        <button disabled={busy || !text.trim()} aria-label="Enviar" className="grid size-12 shrink-0 place-items-center rounded-md bg-accent text-on-accent disabled:opacity-50"><Send className="size-5" /></button>
      </form>
      <p className="text-xs text-muted">Para responder, um resumo dos seus dados (saldos, categorias, últimos lançamentos) é enviado à Anthropic. O assistente só orienta, não altera nada e não é consultoria de investimentos.</p>
      <div ref={end} />
    </div>
  );
}
