# Prime Manager

Gestão de pedidos, estoque e faturamento em um único `index.html` (site estático, sem build).

- Deploy na Vercel: importar o repositório, Framework Preset **Other**, sem Build Command.
- Os dados ficam no `localStorage` do navegador (sem banco de dados).
- A Prime IA funciona de dois jeitos: dentro do Claude (sem configuração) ou na Vercel, via `api/chat.js`.

## IA na Vercel

Em **Settings > Environment Variables** do projeto, crie:

- `ANTHROPIC_API_KEY` (obrigatória): sua chave da API da Anthropic.
- `ACCESS_CODE` (recomendada): código que o site pedirá para liberar a IA, para ninguém gastar sua chave.
- `ANTHROPIC_MODEL` (opcional): padrão `claude-sonnet-5-5`.

Depois faça um novo deploy (Redeploy). Defina também um limite de gasto na sua conta da Anthropic.
