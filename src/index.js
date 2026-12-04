// Portfólio Guilherme Camargos — Worker do Cloudflare
// Serve o site e entrega os projetos marcados como "Mostrar no portfólio" no painel (D1 camargos-city).
export default {
  async fetch(req, env) {
    const url = new URL(req.url);
    if (url.pathname === '/api/projetos') {
      const r = await env.DB.prepare(
        `SELECT nome, tipo, status, url, repo, descricao, atualizado_em FROM projetos WHERE publico = 1 ORDER BY atualizado_em DESC`,
      ).all();
      return new Response(JSON.stringify(r.results), {
        headers: { 'content-type': 'application/json; charset=utf-8', 'cache-control': 'public, max-age=60' },
      });
    }
    return env.ASSETS.fetch(req);
  },
};
