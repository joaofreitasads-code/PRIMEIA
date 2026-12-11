# Prime Manager

Gestão de pedidos, estoque e faturamento em um único `index.html` (site estático, sem build).

- Deploy na Vercel: importar o repositório, Framework Preset **Other**, sem Build Command.
- Os dados ficam no `localStorage` do navegador (sem banco de dados).
- A Prime IA usa o runtime do Claude e funciona quando o app é aberto pelo Claude. Fora dele, o restante do app funciona e o chat de IA fica indisponível.
