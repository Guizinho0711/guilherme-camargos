// Dados do portfólio. O status e o link de cada projeto são atualizados ao vivo pelo banco (D1) quando o site está no Cloudflare.
export const PESSOA = {
  nome: 'Guilherme',
  sobrenome: 'Camargos',
  papel: 'Desenvolvedor · Ciência da Computação · Automação com IA',
  frase: 'Eu construo sites, sistemas e agentes de IA que trabalham sozinhos e me pedem aprovação só no final.',
  github: 'https://github.com/Guizinho0711',
  instagram: 'https://instagram.com/itzmello01',
  instagramUser: '@itzmello01',
  email: 'glhrmcamargos@gmail.com',
};

export const PROJETOS = [
  {
    nome: 'Camargos City',
    apelido: 'Vila Claude',
    categoria: 'IA & automação',
    status: 'em construção',
    resumo: 'Uma cidade 3D onde cada morador é um agente de IA trabalhando de verdade.',
    detalhes:
      'Escritório virtual em 3D: os moradores pegam tarefas, fazem reunião, vão pra casa à noite e mostram o status de cada projeto. Por trás tem uma ponte em Node.js que conversa com o Claude Code, troca de modelo de IA sozinha quando um cai, revisa os vídeos antes de pedir aprovação e guarda tudo num banco.',
    destaques: ['13 moradores com rotina de dia e de noite', 'Loja de skills com instalação em 1 clique', 'Fábrica de vídeos com revisão automática', 'Acesso remoto com chave segura'],
    stack: ['React', 'TypeScript', 'Three.js', 'Node.js', 'WebSocket', 'SQLite', 'Docker', 'n8n'],
    site: 'https://vila-claude.vercel.app',
    cor: '#d4ff3a',
    linhas: 'Camargos City + Painel',
  },
  {
    nome: 'Painel Camargos',
    categoria: 'Nuvem',
    status: 'em construção',
    resumo: 'A central na nuvem que funciona com o PC desligado.',
    detalhes:
      'Painel privado no Cloudflare: assisto os vídeos que os agentes produziram e aprovo pelo celular, vejo todos os projetos numa cidade em pixel art e os agentes mandam arquivos e pedidos por uma API com token.',
    destaques: ['Aprovação de vídeos em 1 toque', 'Login com senha protegida (PBKDF2)', 'Arquivos no R2 com streaming', 'API para os agentes'],
    stack: ['Cloudflare Workers', 'D1', 'R2', 'JavaScript', 'SQL'],
    cor: '#d4ff3a',
    linhas: 'Camargos City + Painel',
  },
  {
    nome: 'AutoGiro',
    categoria: 'Web',
    status: 'em construção',
    resumo: 'Plataforma de financiamento de veículos: estoque, simulador de parcelas e operações.',
    detalhes:
      'Projeto em grupo da faculdade. O catálogo vem do banco com fotos reais, o simulador calcula as parcelas e as operações se ligam aos serviços de outros grupos da turma (score de crédito, cálculo de juros e esteira de crédito).',
    destaques: ['Integração com microsserviço em Go', 'Banco relacional modelado no Supabase', 'Simulador de parcelas', 'Trabalho em equipe com 4 pessoas'],
    stack: ['React', 'Vite', 'JavaScript', 'Supabase', 'PostgreSQL', 'Go', 'Docker', 'Vercel'],
    site: 'https://autogiroproject-s.vercel.app',
    codigo: 'https://github.com/Guizinho0711/Autogiro_project-s',
    cor: '#d4ff3a',
    linhas: 'AutoGiro',
  },
  {
    nome: 'Rosa Digital',
    categoria: 'Web',
    status: 'no ar',
    resumo: 'Site da Associação Rosa de Ouro, com inscrição em oficinas e área administrativa.',
    detalhes:
      'Projeto de extensão para uma ONG de assistência social. O público se cadastra e escolhe as oficinas; a equipe gerencia vagas, horários, avisos e fotos pela área administrativa, e o sistema manda e-mail de confirmação.',
    destaques: ['Cadastro com várias oficinas', 'Área administrativa', 'E-mails automáticos de confirmação', 'Números dinâmicos vindos do banco'],
    stack: ['HTML', 'CSS', 'JavaScript', 'Supabase', 'SQL', 'Vercel'],
    codigo: 'https://github.com/Guizinho0711/Site_Ong',
    cor: '#d4ff3a',
    linhas: 'Rosa Digital',
  },
  {
    nome: 'Enterprise Connect',
    apelido: 'OmniLog Hubs',
    categoria: 'Redes',
    status: 'no ar',
    resumo: 'Projeto de redes para uma empresa de logística, com apresentação em 3D.',
    detalhes:
      'Planejamento da rede de uma empresa fictícia: endereçamento com VLSM, montagem e testes no Cisco Packet Tracer e uma apresentação web com a rede em 3D.',
    destaques: ['Plano de endereçamento VLSM', 'Rede montada no Packet Tracer', 'Apresentação com rede em 3D'],
    stack: ['Redes', 'VLSM', 'Packet Tracer', 'HTML', 'JavaScript'],
    site: 'https://apresentacao-omnilog.vercel.app/rede3d/',
    cor: '#d4ff3a',
  },
  {
    nome: 'Consultório AVL',
    categoria: 'Faculdade',
    status: 'entregue',
    resumo: 'Fila de espera de consultório usando lista ligada e árvore AVL.',
    detalhes:
      'Miniprojeto de Estruturas de Dados II em Java: a fila de atendimento usa LinkedList e a busca de pacientes usa uma árvore AVL balanceada. Feito em grupo de 4.',
    destaques: ['Árvore AVL com rotações', 'Fila com LinkedList', 'Java no NetBeans'],
    stack: ['Java', 'Estruturas de dados'],
    cor: '#d4ff3a',
  },
  {
    nome: 'Fábrica de Vídeos',
    categoria: 'IA & automação',
    status: 'skills prontas',
    resumo: 'Linha de produção de vídeos: da pauta à publicação, com minha aprovação no meio.',
    detalhes:
      'Agentes que escolhem a pauta, escrevem o roteiro, narram, montam as cenas, fazem a thumbnail e revisam o vídeo antes de mandar pra mim. Depois do meu sim, publicam no YouTube, TikTok e Instagram.',
    destaques: ['Roteiro com gancho e CTA', 'Revisão automática de qualidade', 'Aprovação pelo painel', 'Publicação em 3 redes'],
    stack: ['n8n', 'Claude', 'Skills de agentes', 'HyperFrames', 'Cloudflare R2'],
    cor: '#d4ff3a',
  },
  {
    nome: 'Pensar Demais',
    categoria: 'Web',
    status: 'no ar',
    resumo: 'Página sobre o excesso de pensamento na vida moderna, com dados e gráficos.',
    detalhes: 'Página temática com causas, efeitos, dados, gráficos e referências sobre overthinking.',
    destaques: ['Gráficos', 'Conteúdo pesquisado', 'Layout responsivo'],
    stack: ['HTML', 'CSS', 'JavaScript'],
    codigo: 'https://github.com/Guizinho0711/Pensamento-',
    cor: '#d4ff3a',
    linhas: 'Páginas temáticas',
  },
  {
    nome: 'Jogos para alunos',
    categoria: 'Educação',
    status: 'feito',
    resumo: 'Jogos em Python para alunos do primeiro ano: historinhas e mistério de detetive.',
    detalhes: 'Jogos de texto feitos para alunos do primeiro ano rodarem no VS Code: historinhas infantis e um jogo de mistério em que eles investigam pistas.',
    destaques: ['Historinhas interativas', 'Jogo de detetive', 'Pensado para crianças'],
    stack: ['Python'],
    cor: '#d4ff3a',
  },
];

export const IDEIAS = [
  { nome: 'Caça-Sites', texto: 'Um agente que acha negócios sem site e entrega um site profissional pronto pra eles.', progresso: 15, tags: ['IA', 'Vendas'] },
  { nome: 'Cidade dos Seguidores', texto: 'Uma série interativa em pixel art: cada seguidor vira morador e os comentários viram personagens.', progresso: 10, tags: ['Conteúdo', 'Automação'] },
  { nome: 'Discord da City', texto: 'Bot e servidor para o grupo de GTA RP: calls, clipes, apelidos e comandos.', progresso: 20, tags: ['Bot', 'Comunidade'] },
  { nome: 'Stream Pack', texto: 'Overlays, alertas e cortes automáticos para as lives na Twitch.', progresso: 10, tags: ['Design', 'Lives'] },
  { nome: 'Painel à venda', texto: 'O painel de aprovação como produto, com assinatura e bloqueio automático de quem não paga.', progresso: 5, tags: ['SaaS', 'Pagamentos'] },
];

export const LINHA_DO_TEMPO = [
  { quando: '2025', titulo: 'Primeiros sites', texto: 'HTML e CSS nos exercícios da faculdade: telas de login, cartões e layouts.' },
  { quando: '2025', titulo: 'Páginas com dados', texto: 'Páginas temáticas com gráficos e JavaScript.' },
  { quando: '2026', titulo: 'Java e estruturas de dados', texto: 'Orientação a objetos, pilhas, ordenação e árvore AVL.' },
  { quando: 'out 2026', titulo: 'Rosa Digital', texto: 'Primeiro sistema com banco, área administrativa e e-mails, feito para uma ONG.' },
  { quando: 'nov 2026', titulo: 'AutoGiro, redes e Vila Claude', texto: 'Integração com serviços de outros grupos, projeto de redes e a cidade 3D de agentes.' },
  { quando: 'dez 2026', titulo: 'Tudo na nuvem', texto: 'Cloudflare Workers, D1 e R2: painel e portfólio no ar 24h.' },
];

export const STACK = {
  Front: ['HTML', 'CSS', 'JavaScript', 'TypeScript', 'React', 'Three.js', 'Tailwind', 'Vite'],
  Back: ['Node.js', 'Express', 'WebSocket', 'Java', 'Go', 'SQL'],
  'Dados & nuvem': ['Supabase', 'PostgreSQL', 'SQLite', 'Cloudflare Workers', 'D1', 'R2', 'Vercel', 'Docker'],
  'IA & automação': ['Claude', 'Claude Code', 'OpenRouter', 'n8n', 'Skills de agentes'],
  Redes: ['Packet Tracer', 'VLSM', 'Redes'],
};

// Linhas de código (sem contar linhas em branco, bibliotecas e arquivos gerados) nos repositórios do GitHub — 03/12/2026
export const LINHAS = {
  'Camargos City + Painel': { TypeScript: 6801, JavaScript: 5021, PowerShell: 412, CSS: 221, HTML: 165, 'C#': 78, MQL5: 47, Shell: 45, SQL: 15 },
  AutoGiro: { JavaScript: 3139, CSS: 504, SQL: 258, HTML: 20 },
  'Rosa Digital': { HTML: 414, JavaScript: 270, CSS: 173, TypeScript: 39, SQL: 31 },
  'Páginas temáticas': { HTML: 1373, CSS: 591, JavaScript: 54 },
  'Exercícios da faculdade': { HTML: 892, CSS: 204 },
};
export const REPOSITORIOS = 16;

// monocromático: tons de cinza; a linguagem em foco ganha a cor de destaque
export const CORES_LINGUAGEM = {
  JavaScript: '#f2f3f5',
  TypeScript: '#c4c7cd',
  HTML: '#9a9ea6',
  CSS: '#767a82',
  PowerShell: '#5c5f66',
  SQL: '#4a4d53',
  'C#': '#3d4045',
  MQL5: '#33363a',
  Shell: '#2b2d31',
  Java: '#888',
  Python: '#888',
};
export const ACENTO = '#d4ff3a';

export const FORMACAO = {
  curso: 'Bacharelado em Ciência da Computação',
  instituicao: 'Universidade Cruzeiro do Sul',
  local: 'Polo Anália Franco',
  status: 'Cursando',
  resumo: 'Base de programação, estruturas de dados, redes e desenvolvimento web, sempre virando projeto de verdade.',
};

export const DISCIPLINAS = [
  { nome: 'Programação Orientada a Objetos', detalhe: 'Java: agregação, composição, polimorfismo, classes abstratas e interfaces.', icone: '{ }' },
  { nome: 'Estruturas de Dados I', detalhe: 'Pilhas, métodos de string e algoritmos de ordenação em Java.', icone: '[ ]' },
  { nome: 'Estruturas de Dados II', detalhe: 'Listas ligadas e árvore AVL com rotações.', icone: '⌥', projeto: 'Consultório AVL' },
  { nome: 'Redes de Computadores', detalhe: 'Endereçamento VLSM e rede montada no Packet Tracer.', icone: '⌘', projeto: 'Enterprise Connect' },
  { nome: 'Tecnologias Web e Cliente-Servidor', detalhe: 'HTTP, Servlets, PHP e integração entre serviços.', icone: '</>', projeto: 'AutoGiro' },
  { nome: 'Projeto de Extensão', detalhe: 'Sistema web para uma ONG de assistência social.', icone: '♡', projeto: 'Rosa Digital' },
  { nome: 'Estatística', detalhe: 'Análise de dados e leitura de gráficos.', icone: '∑' },
];

export const CURSOS = [
  { nome: 'IA aplicada e agentes', onde: 'Estudo por conta própria', itens: ['Claude e Claude Code', 'Skills de agentes', 'OpenRouter e troca de modelos'], projeto: 'Camargos City' },
  { nome: 'Automação de processos', onde: 'Estudo por conta própria', itens: ['n8n', 'Webhooks e APIs', 'Aprovação humana no fluxo'], projeto: 'Fábrica de Vídeos' },
  { nome: 'Nuvem e deploy', onde: 'Estudo por conta própria', itens: ['Cloudflare Workers, D1 e R2', 'Vercel', 'Docker'], projeto: 'Painel Camargos' },
  { nome: '3D na web', onde: 'Estudo por conta própria', itens: ['Three.js', 'React Three Fiber', 'Animação e câmera'], projeto: 'Camargos City' },
  { nome: 'Front-end moderno', onde: 'Estudo por conta própria', itens: ['React e TypeScript', 'Vite e Tailwind', 'Layouts responsivos'], projeto: 'AutoGiro' },
];
