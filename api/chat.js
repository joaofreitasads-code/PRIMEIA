// Função serverless da Vercel: ponte segura entre o Prime Manager e a API da Anthropic.
// Variáveis de ambiente (Vercel > Settings > Environment Variables):
//   ANTHROPIC_API_KEY  (obrigatória)  chave da API
//   ANTHROPIC_MODEL    (opcional)     padrão: claude-sonnet-5-5
//   ACCESS_CODE        (opcional)     se definido, o site exige esse código para usar a IA
const MODEL = process.env.ANTHROPIC_MODEL || 'claude-sonnet-5-5';
const MAX_BODY = 400 * 1024;

module.exports = async (req, res) => {
  res.setHeader('Cache-Control', 'no-store');
  if (req.method !== 'POST') return res.status(405).json({ error: 'Método não permitido.' });

  const key = process.env.ANTHROPIC_API_KEY;
  if (!key) return res.status(501).json({ error: 'ANTHROPIC_API_KEY não configurada.' });

  const origin = req.headers.origin;
  if (origin) {
    try { if (new URL(origin).host !== req.headers.host) return res.status(403).json({ error: 'Origem não permitida.' }); }
    catch { return res.status(403).json({ error: 'Origem inválida.' }); }
  }

  const code = process.env.ACCESS_CODE;
  if (code && req.headers['x-access-code'] !== code) return res.status(401).json({ error: 'Código de acesso inválido.' });

  let body = req.body;
  try { if (typeof body === 'string') body = JSON.parse(body); } catch { return res.status(400).json({ error: 'JSON inválido.' }); }
  if (!body || !Array.isArray(body.messages) || !body.messages.length) return res.status(400).json({ error: 'Mensagens ausentes.' });
  if (JSON.stringify(body).length > MAX_BODY) return res.status(413).json({ error: 'Conversa grande demais.' });

  const payload = { model: MODEL, max_tokens: 2048, messages: body.messages };
  if (typeof body.system === 'string') payload.system = body.system;
  if (Array.isArray(body.tools) && body.tools.length) payload.tools = body.tools;

  try {
    const r = await fetch('https://api.anthropic.com/v1/messages', {
      method: 'POST',
      headers: { 'x-api-key': key, 'anthropic-version': '2023-06-01', 'content-type': 'application/json' },
      body: JSON.stringify(payload),
    });
    const data = await r.json().catch(() => ({}));
    if (!r.ok) return res.status(r.status === 429 ? 429 : 502).json({ error: (data.error && data.error.message) || 'Erro na API da Anthropic.' });
    return res.status(200).json(data);
  } catch {
    return res.status(502).json({ error: 'Falha ao falar com a API da Anthropic.' });
  }
};
