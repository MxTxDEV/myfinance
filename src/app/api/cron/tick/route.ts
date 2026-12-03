import { cronAuthorized } from "@/server/cron-auth";
import { runTickAll } from "@/server/services/scheduler";

export const dynamic = "force-dynamic";

/**
 * Chame a cada ~30 minutos (cron-job.org; menos chamadas poupam o plano gratuito do Neon) — e 1x/dia pelo Vercel Cron como reserva.
 * Header: Authorization: Bearer <CRON_SECRET>
 * Atende todos os usuários com notificações ativadas, cada um no seu próprio contexto.
 */
export async function GET(req: Request) {
  if (!cronAuthorized(req)) return Response.json({ error: "Não autorizado" }, { status: 401 });
  return Response.json({ ok: true, ...(await runTickAll()) });
}
