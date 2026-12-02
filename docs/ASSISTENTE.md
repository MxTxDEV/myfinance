# Assistente de IA e zerar dados

**Assistente** (`/assistente`): chat que responde sobre as finanças do próprio usuário. Cada pergunta leva um resumo compacto dos dados dele (saldos, categorias do mês, cartões, metas, dívidas, últimos 25 lançamentos) à API da Anthropic. Somente leitura: não altera nada. Limite de 8 perguntas por minuto por usuário.
Ative criando `ANTHROPIC_API_KEY` na Vercel (e, opcionalmente, `ANTHROPIC_MODEL`) e fazendo um novo deploy.

**Zerar meus dados** (Perfil → Conta): apaga contas, lançamentos, cartões, metas, dívidas, investimentos e bancos vinculados, recria as categorias padrão e mantém login, senha e papel. Exige senha e digitar ZERAR.

**Open Finance**: ver `docs/OPEN_FINANCE.md`. A Início mostra um convite para conectar o banco enquanto não houver vínculo.

**Neon (plano gratuito)**: o agendador (cron-job.org) mantém o banco ligado e consome as 100 CU-horas do mês. Para economizar, espaçe o cron (ex.: a cada 15–30 min) ou use o plano pago.
