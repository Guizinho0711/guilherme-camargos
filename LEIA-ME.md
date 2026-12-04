# Portfólio — Guilherme Camargos

Site público com vidro líquido, abertura animada, projetos, base de programação, ideias e trajetória.

- Os textos ficam em `public/dados.js`.
- O status e o link de cada projeto vêm ao vivo do D1 `camargos-city`: no painel, edite o projeto e marque **Mostrar no portfólio**.
- Linhas de código contadas nos repositórios do GitHub em 03/12/2026 (sem linhas em branco, bibliotecas e arquivos gerados).

## Publicar (uma vez só)

Cloudflare → **Workers & Pages → Create → Import a repository** → `vila-claude`:

- **Project name:** `guilherme-camargos`
- **Path / Root directory:** `portfolio`
- **Build command:** (vazio)
- **Deploy command:** `npx wrangler deploy`

Depois ative o **workers.dev** em *Domains and routes*. Não precisa de segredo.
