import { requireOwner } from "@/server/auth";
import { assistantConfigured } from "@/server/services/assistant";
import { AssistantChat } from "@/components/assistant-chat";

export const metadata = { title: "Assistente" };

export default async function Assistente() {
  await requireOwner();
  return (
    <div className="flex flex-col gap-4">
      <h1 className="text-2xl font-bold">Assistente</h1>
      <p className="-mt-2 text-sm text-muted">Tire dúvidas sobre o seu dinheiro com base nos seus próprios dados.</p>
      <AssistantChat configured={assistantConfigured()} />
    </div>
  );
}
