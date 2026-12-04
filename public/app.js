import { PESSOA, PROJETOS, IDEIAS, LINHA_DO_TEMPO, STACK, LINHAS, REPOSITORIOS, CORES_LINGUAGEM, ACENTO, FORMACAO, DISCIPLINAS, CURSOS } from './dados.js';

const $ = (s, el = document) => el.querySelector(s);
const $$ = (s, el = document) => [...el.querySelectorAll(s)];
const esc = (v) => String(v ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);
const fmt = (n) => n.toLocaleString('pt-BR');
const reduzido = matchMedia('(prefers-reduced-motion: reduce)').matches;

let projetos = PROJETOS.map((p) => ({ ...p }));

/* ---------- status ao vivo (D1 pelo Worker) ---------- */
async function carregarAoVivo() {
  try {
    const r = await fetch('./api/projetos', { headers: { accept: 'application/json' } });
    if (!r.ok) return;
    const vivos = await r.json();
    for (const v of vivos) {
      const p = projetos.find((x) => x.nome.toLowerCase() === v.nome.toLowerCase() || (x.apelido || '').toLowerCase() === v.nome.toLowerCase() || v.nome.toLowerCase().includes(x.nome.toLowerCase()));
      if (p) {
        p.status = v.status || p.status;
        if (v.url) p.site = v.url;
        if (v.descricao) p.resumo = v.descricao;
        p.vivo = true;
      } else if (!/planejad/i.test(v.status)) {
        projetos.push({ nome: v.nome, categoria: v.tipo || 'Projeto', status: v.status, resumo: v.descricao || v.tipo || '', detalhes: v.descricao || '', destaques: [], stack: [], site: v.url || undefined, codigo: v.repo ? 'https://github.com/' + v.repo : undefined, cor: '#9aa4ff', vivo: true });
      }
    }
    desenharProjetos();
  } catch {
    /* sem servidor: usa os dados do arquivo */
  }
}

/* ---------- abertura: placa de vidro que sobe ---------- */
function abrir() {
  const ab = $('#abertura');
  if (ab.classList.contains('aberta')) return;
  $('#placa').style.transform = '';
  ab.classList.remove('arrastando');
  ab.classList.add('aberta');
  document.body.classList.remove('travado');
  setTimeout(() => document.body.classList.add('pronto'), reduzido ? 0 : 520);
  setTimeout(() => ab.classList.add('sumiu'), reduzido ? 0 : 1500);
  try { sessionStorage.setItem('gc:aberto', '1'); } catch {}
}
function prepararAbertura() {
  const ab = $('#abertura');
  const placa = $('#placa');
  $('#gravado').innerHTML = `${esc(PESSOA.nome)}<br>${esc(PESSOA.sobrenome)}<b>.</b>`;
  let jaAbriu = false;
  try { jaAbriu = sessionStorage.getItem('gc:aberto') === '1'; } catch {}
  document.body.classList.add('travado');

  // arrastar pra cima (dedo ou mouse)
  let y0 = null;
  let dy = 0;
  ab.addEventListener('pointerdown', (e) => { y0 = e.clientY; dy = 0; ab.classList.add('arrastando'); ab.setPointerCapture(e.pointerId); });
  ab.addEventListener('pointermove', (e) => {
    if (y0 === null) return;
    dy = Math.min(0, e.clientY - y0);
    placa.style.transform = `translateY(${dy}px)`;
  });
  const soltar = () => {
    if (y0 === null) return;
    y0 = null;
    ab.classList.remove('arrastando');
    // toque simples ou arrasto > 12% da tela: abre; senão volta
    if (dy === 0 || -dy > innerHeight * 0.12) abrir();
    else placa.style.transform = '';
  };
  ab.addEventListener('pointerup', soltar);
  ab.addEventListener('pointercancel', soltar);
  ab.addEventListener('wheel', (e) => e.deltaY > 0 && abrir(), { passive: true });
  ab.addEventListener('keydown', (e) => ['Enter', ' ', 'ArrowUp', 'ArrowDown'].includes(e.key) && abrir());
  setTimeout(abrir, jaAbriu || reduzido ? 150 : 4200);
}

/* ---------- hero ---------- */
function mistura(a, b, t) {
  const h = (c) => [1, 3, 5].map((i) => parseInt(c.slice(i, i + 2), 16));
  const [x, y] = [h(a), h(b)];
  return '#' + x.map((v, i) => Math.round(v + (y[i] - v) * t).toString(16).padStart(2, '0')).join('');
}
function hero() {
  const nome = $('#nome');
  const palavras = [PESSOA.nome, PESSOA.sobrenome];
  let atraso = 0;
  nome.innerHTML = palavras
    .map((p, wi) => {
      const letras = [...p];
      return `<span class="palavra">${letras
        .map((l, i) => {
          atraso += 45;
          const cor = wi === 1 ? mistura('#d9dbe0', '#8b8f97', i / Math.max(1, letras.length - 1)) : '#ffffff';
          return `<span class="letra" style="transition-delay:${0.35 + atraso / 1000}s;color:${cor}">${esc(l)}</span>`;
        })
        .join('')}${wi === 1 ? `<span class="letra ponto-final" style="transition-delay:${0.4 + atraso / 1000}s">.</span>` : ''}</span>`;
    })
    .join('');
  nome.setAttribute('aria-label', palavras.join(' '));
  $('#papel').textContent = PESSOA.papel;
  $('#frase').textContent = PESSOA.frase;
  const ic = {
    mail: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="5" width="18" height="14" rx="3"/><path d="m4 7 8 6 8-6"/></svg>',
    ig: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r="1" fill="currentColor"/></svg>',
    gh: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 2a10 10 0 0 0-3.2 19.5c.5.1.7-.2.7-.5v-1.7c-2.8.6-3.4-1.3-3.4-1.3-.5-1.2-1.1-1.5-1.1-1.5-.9-.6.1-.6.1-.6 1 .1 1.5 1 1.5 1 .9 1.6 2.4 1.1 3 .9.1-.7.4-1.1.6-1.4-2.2-.3-4.6-1.1-4.6-5 0-1.1.4-2 1-2.7-.1-.3-.4-1.3.1-2.7 0 0 .8-.3 2.7 1a9.4 9.4 0 0 1 5 0c1.9-1.3 2.7-1 2.7-1 .5 1.4.2 2.4.1 2.7.6.7 1 1.6 1 2.7 0 3.9-2.4 4.7-4.6 5 .4.3.7.9.7 1.9V21c0 .3.2.6.7.5A10 10 0 0 0 12 2Z"/></svg>',
  };
  $('#contatos').innerHTML = `
    <a href="mailto:${esc(PESSOA.email)}">${ic.mail}${esc(PESSOA.email)}</a>
    <a href="${esc(PESSOA.instagram)}" target="_blank" rel="noopener">${ic.ig}${esc(PESSOA.instagramUser)}</a>
    <a href="${esc(PESSOA.github)}" target="_blank" rel="noopener">${ic.gh}GitHub</a>`;
  $('#rodape-nome').textContent = palavras.join(' ');

  const totalLinhas = Object.values(LINHAS).reduce((s, l) => s + Object.values(l).reduce((a, b) => a + b, 0), 0);
  const linguagens = new Set([...Object.values(LINHAS).flatMap((l) => Object.keys(l)), 'Java', 'Python', 'Go']);
  const numeros = [
    [projetos.length, 'projetos'],
    [totalLinhas, 'linhas de código'],
    [linguagens.size, 'linguagens'],
    [REPOSITORIOS, 'repositórios'],
  ];
  $('#numeros').innerHTML = numeros.map(([n, r]) => `<div class="numero vidro"><strong data-alvo="${n}">0</strong><span>${r}</span></div>`).join('');
}
function contar(el) {
  const alvo = +el.dataset.alvo;
  const t0 = performance.now();
  const dur = reduzido ? 1 : 1600;
  const passo = (t) => {
    const k = Math.min(1, (t - t0) / dur);
    el.textContent = fmt(Math.round(alvo * (1 - Math.pow(1 - k, 4))));
    if (k < 1) requestAnimationFrame(passo);
  };
  requestAnimationFrame(passo);
}

/* ---------- projetos ---------- */
const COR_STATUS = (s = '') => (/no ar|entregue|feito/i.test(s) ? ACENTO : /constru|pront|demo/i.test(s) ? '#e8e9ec' : '#6b6f76');
let filtroCat = 'Todos';
let filtroTec = null;

function desenharFiltros() {
  const cats = ['Todos', ...new Set(projetos.map((p) => p.categoria))];
  $('#filtros').innerHTML = cats.map((c) => `<button class="${c === filtroCat ? 'ativo' : ''}" data-c="${esc(c)}">${esc(c)}</button>`).join('');
}
$('#filtros').addEventListener('click', (e) => {
  const b = e.target.closest('button');
  if (!b) return;
  filtroCat = b.dataset.c;
  filtroTec = null;
  $$('.stack .tag').forEach((t) => t.classList.remove('ativo'));
  desenharFiltros();
  desenharProjetos();
});

function desenharProjetos() {
  desenharFiltros();
  const lista = projetos.filter((p) => (filtroCat === 'Todos' || p.categoria === filtroCat) && (!filtroTec || p.stack.includes(filtroTec)));
  $('#grade-projetos').innerHTML = lista.length
    ? lista
        .map(
          (p) => `<article class="projeto vidro revelar" tabindex="0" data-nome="${esc(p.nome)}" style="--cor:${p.cor}">
        <div class="topo"><span class="cat">${esc(p.categoria)}</span>
          <span class="estado ${p.vivo ? 'vivo' : ''}" style="--c:${COR_STATUS(p.status)}" title="${p.vivo ? 'Status ao vivo do painel' : ''}"><i></i>${esc(p.status)}</span></div>
        <h3>${esc(p.nome)}${p.apelido ? `<small>${esc(p.apelido)}</small>` : ''}</h3>
        <p>${esc(p.resumo)}</p>
        <div class="tags">${p.stack.slice(0, 5).map((s) => `<span class="tag">${esc(s)}</span>`).join('')}${p.stack.length > 5 ? `<span class="tag">+${p.stack.length - 5}</span>` : ''}</div>
        <div class="links">${p.site ? `<a href="${esc(p.site)}" target="_blank" rel="noopener" data-link>Abrir ↗</a>` : ''}${p.codigo ? `<a href="${esc(p.codigo)}" target="_blank" rel="noopener" data-link>Código ↗</a>` : ''}</div>
        <span class="faixa"></span>
      </article>`,
        )
        .join('')
    : '<p class="sutil">Nenhum projeto com esse filtro.</p>';
  observar($$('#grade-projetos .revelar'));
  inclinar($$('#grade-projetos .projeto'));
}

$('#grade-projetos').addEventListener('click', (e) => {
  if (e.target.closest('[data-link]')) return;
  const c = e.target.closest('.projeto');
  if (c) abrirDetalhe(c.dataset.nome);
});
$('#grade-projetos').addEventListener('keydown', (e) => {
  const c = e.target.closest('.projeto');
  if (c && e.key === 'Enter') abrirDetalhe(c.dataset.nome);
});

function abrirDetalhe(nome) {
  const p = projetos.find((x) => x.nome === nome);
  if (!p) return;
  const ling = p.linhas && LINHAS[p.linhas];
  const totalP = ling ? Object.values(ling).reduce((a, b) => a + b, 0) : 0;
  const d = $('#detalhe');
  d.innerHTML = `<button class="fechar" aria-label="Fechar">✕</button><div class="conteudo">
    <span class="estado" style="--c:${COR_STATUS(p.status)};width:fit-content"><i></i>${esc(p.status)}</span>
    <h2>${esc(p.nome)}</h2>
    <p class="sutil" style="margin:0">${esc(p.detalhes || p.resumo)}</p>
    ${p.destaques?.length ? `<ul>${p.destaques.map((x) => `<li>${esc(x)}</li>`).join('')}</ul>` : ''}
    ${p.stack?.length ? `<div class="tags">${p.stack.map((s) => `<span class="tag">${esc(s)}</span>`).join('')}</div>` : ''}
    ${ling ? `<p class="sutil" style="margin:0;font-size:.9rem">${fmt(totalP)} linhas no repositório${p.linhas.includes('+') ? ' (junto com o painel)' : ''}: ${Object.entries(ling).slice(0, 4).map(([k, v]) => `${esc(k)} ${Math.round((v / totalP) * 100)}%`).join(' · ')}</p>` : ''}
    <div class="links">${p.site ? `<a href="${esc(p.site)}" target="_blank" rel="noopener">Abrir o projeto ↗</a>` : ''}${p.codigo ? `<a href="${esc(p.codigo)}" target="_blank" rel="noopener">Ver o código ↗</a>` : ''}</div>
  </div>`;
  d.classList.add('vidro');
  d.showModal();
  $('.fechar', d).onclick = () => d.close();
}
$('#detalhe').addEventListener('click', (e) => e.target === e.currentTarget && e.currentTarget.close());

/* ---------- código ---------- */
let repoAtual = 'Todos';
let lingFoco = null;
function somaLinhas() {
  const fonte = repoAtual === 'Todos' ? Object.values(LINHAS) : [LINHAS[repoAtual]];
  const t = {};
  for (const l of fonte) for (const [k, v] of Object.entries(l)) t[k] = (t[k] || 0) + v;
  return Object.entries(t).sort((a, b) => b[1] - a[1]);
}
function desenharCodigo() {
  const dados = somaLinhas();
  const total = dados.reduce((s, [, v]) => s + v, 0);
  $('#codigo-sub').textContent = `${fmt(total)} linhas escritas nos repositórios do GitHub (sem contar bibliotecas). Toque numa linguagem ou num projeto.`;
  $('#rosca-total').textContent = fmt(total);
  $('#rosca-rotulo').textContent = repoAtual === 'Todos' ? 'linhas no total' : repoAtual;

  // rosca
  const R = 80;
  const C = 2 * Math.PI * R;
  let acum = 0;
  $('#rosca').innerHTML = dados
    .map(([k, v]) => {
      const fr = v / total;
      const seg = `<circle cx="100" cy="100" r="${R}" stroke="${k === lingFoco ? ACENTO : CORES_LINGUAGEM[k] || '#999'}" stroke-dasharray="${Math.max(0, fr * C - 1.5)} ${C}" stroke-dashoffset="${-acum * C}" data-l="${esc(k)}" class="${k === lingFoco ? 'foco' : ''}"><title>${esc(k)}: ${fmt(v)} linhas</title></circle>`;
      acum += fr;
      return seg;
    })
    .join('');
  $('#rosca').classList.toggle('tem-foco', !!lingFoco);

  // chips de repositório
  $('#filtro-repo').innerHTML = ['Todos', ...Object.keys(LINHAS)].map((r) => `<button class="${r === repoAtual ? 'ativo' : ''}" data-r="${esc(r)}">${esc(r)}</button>`).join('');

  // barras
  const max = dados[0]?.[1] || 1;
  $('#barras-ling').innerHTML =
    dados
      .map(
        ([k, v]) => `<div class="barra ${lingFoco && lingFoco !== k ? 'apagada' : ''}" data-l="${esc(k)}" style="--c:${k === lingFoco ? ACENTO : CORES_LINGUAGEM[k] || '#999'}">
      <span class="n"><i></i>${esc(k)}</span><span class="t"><span data-w="${(v / max) * 100}"></span></span><span class="v">${fmt(v)}</span></div>`,
      )
      .join('') + `<p class="barra-info" id="barra-info"></p>`;
  requestAnimationFrame(() => $$('#barras-ling .t span').forEach((s) => (s.style.width = s.dataset.w + '%')));
  infoLinguagem();
}
function infoLinguagem() {
  const el = $('#barra-info');
  if (!el) return;
  if (!lingFoco) {
    el.textContent = 'Também uso Java e Python na faculdade e Go na integração do AutoGiro (fora dos repositórios contados).';
    return;
  }
  const onde = Object.entries(LINHAS).filter(([, l]) => l[lingFoco]).map(([r, l]) => `${r} (${fmt(l[lingFoco])})`);
  el.textContent = `${lingFoco} aparece em: ${onde.join(', ')}.`;
}
$('#filtro-repo').addEventListener('click', (e) => {
  const b = e.target.closest('button');
  if (!b) return;
  repoAtual = b.dataset.r;
  lingFoco = null;
  desenharCodigo();
});
function focar(l) {
  lingFoco = lingFoco === l ? null : l;
  desenharCodigo();
}
$('#rosca').addEventListener('click', (e) => e.target.dataset.l && focar(e.target.dataset.l));
$('#barras-ling').addEventListener('click', (e) => {
  const b = e.target.closest('.barra');
  if (b) focar(b.dataset.l);
});

function desenharStack() {
  $('#stack').innerHTML = Object.entries(STACK)
    .map(([g, itens]) => `<div><h4>${esc(g)}</h4><div class="tags">${itens.map((i) => `<button class="tag" data-t="${esc(i)}">${esc(i)}</button>`).join('')}</div></div>`)
    .join('');
}
$('#stack').addEventListener('click', (e) => {
  const t = e.target.closest('.tag');
  if (!t) return;
  const usados = projetos.filter((p) => p.stack.includes(t.dataset.t));
  if (!usados.length) return;
  filtroTec = t.dataset.t;
  filtroCat = 'Todos';
  desenharProjetos();
  document.getElementById('projetos').scrollIntoView({ behavior: reduzido ? 'auto' : 'smooth' });
});

/* ---------- faixa de tecnologias ---------- */
function desenharFaixa() {
  const itens = [...new Set(Object.values(STACK).flat())];
  const html = itens.map((i) => `<span>${esc(i)}</span>`).join('');
  $('#trilho-tec').innerHTML = html + html;
}

/* ---------- formação ---------- */
function desenharFormacao() {
  $('#curso-principal').innerHTML = `<span class="selo-status">● ${esc(FORMACAO.status)}</span>
    <h3>${esc(FORMACAO.curso)}</h3>
    <div class="inst">${esc(FORMACAO.instituicao)}</div>
    <div class="sutil">${esc(FORMACAO.local)}</div>
    <p>${esc(FORMACAO.resumo)}</p>
    <span class="marca-d">CC</span>`;
  $('#disciplinas').innerHTML = DISCIPLINAS.map(
    (d) => `<div class="disciplina vidro revelar"><span class="ic">${esc(d.icone)}</span>
      <div><strong>${esc(d.nome)}</strong><span>${esc(d.detalhe)}</span></div>
      ${d.projeto ? `<button class="virou" data-projeto="${esc(d.projeto)}">virou: ${esc(d.projeto)} →</button>` : '<span></span>'}</div>`,
  ).join('');
  $('#cursos').innerHTML = CURSOS.map(
    (c) => `<div class="curso vidro revelar"><small>${esc(c.onde)}</small><h4>${esc(c.nome)}</h4>
      <ul>${c.itens.map((i) => `<li>${esc(i)}</li>`).join('')}</ul>
      <button class="virou" data-projeto="${esc(c.projeto)}" style="align-self:flex-start;margin-top:auto;text-align:left;font-size:.78rem;padding:6px 11px;border-radius:99px;background:rgba(255,255,255,.08);border:1px solid rgba(255,255,255,.12);color:inherit;cursor:pointer;font-family:inherit">usado em: ${esc(c.projeto)} →</button></div>`,
  ).join('');
  observar($$('#formacao .revelar'));
}
document.getElementById('formacao').addEventListener('click', (e) => {
  const b = e.target.closest('[data-projeto]');
  if (b) abrirDetalhe(b.dataset.projeto);
});

/* ---------- ideias e trajetória ---------- */
function desenharIdeias() {
  $('#grade-ideias').innerHTML = IDEIAS.map(
    (i) => `<button class="ideia revelar" aria-label="${esc(i.nome)}"><div class="gira">
      <div class="face vidro"><small>${i.tags.map(esc).join(' · ')}</small><h3>${esc(i.nome)}</h3><small>toque para ver</small>
        <div class="progresso"><span style="width:${i.progresso}%"></span></div><small>${i.progresso}% andado</small></div>
      <div class="face verso vidro"><h3 style="font-size:1.1rem">${esc(i.nome)}</h3><p class="sutil" style="margin:0">${esc(i.texto)}</p></div>
    </div></button>`,
  ).join('');
  observar($$('#grade-ideias .revelar'));
}
$('#grade-ideias').addEventListener('click', (e) => e.target.closest('.ideia')?.classList.toggle('virada'));

function desenharLinha() {
  $('#linha').innerHTML = LINHA_DO_TEMPO.map(
    (l) => `<li class="revelar"><span class="ponto vidro"></span><div class="item vidro"><span class="quando">${esc(l.quando)}</span><h3>${esc(l.titulo)}</h3><p>${esc(l.texto)}</p></div></li>`,
  ).join('');
  observar($$('#linha .revelar'));
}

/* ---------- efeitos ---------- */
const obs = new IntersectionObserver(
  (ents) => ents.forEach((en) => en.isIntersecting && (en.target.classList.add('visivel'), obs.unobserve(en.target))),
  { threshold: 0.12 },
);
function observar(els) {
  els.forEach((el, i) => {
    el.style.transitionDelay = `${(i % 6) * 70}ms`;
    obs.observe(el);
  });
}
const obsNumeros = new IntersectionObserver((ents) => ents.forEach((en) => en.isIntersecting && ($$('[data-alvo]').forEach(contar), obsNumeros.disconnect())));

// brilho que segue o dedo/mouse em qualquer vidro
document.addEventListener('pointermove', (e) => {
  const v = e.target.closest?.('.vidro');
  if (!v) return;
  const r = v.getBoundingClientRect();
  v.style.setProperty('--mx', `${e.clientX - r.left}px`);
  v.style.setProperty('--my', `${e.clientY - r.top}px`);
});

// inclinação 3D leve nos cards (só com mouse)
function inclinar(cards) {
  if (reduzido || !matchMedia('(pointer: fine)').matches) return;
  for (const c of cards) {
    c.addEventListener('pointermove', (e) => {
      const r = c.getBoundingClientRect();
      const x = (e.clientX - r.left) / r.width - 0.5;
      const y = (e.clientY - r.top) / r.height - 0.5;
      c.style.transform = `perspective(900px) rotateX(${-y * 6}deg) rotateY(${x * 8}deg) translateY(-4px)`;
    });
    c.addEventListener('pointerleave', () => (c.style.transform = ''));
  }
}

// marca a seção atual na navegação
const secoes = ['inicio', 'projetos', 'codigo', 'formacao', 'ideias', 'trajetoria', 'contato'].map((id) => document.getElementById(id));
const obsNav = new IntersectionObserver(
  (ents) => ents.forEach((en) => en.isIntersecting && $$('#nav a').forEach((a) => a.classList.toggle('ativo', a.getAttribute('href') === '#' + en.target.id && en.target.id !== 'inicio'))),
  { rootMargin: '-45% 0px -50% 0px' },
);
secoes.forEach((s) => obsNav.observe(s));

/* ---------- início ---------- */
hero();
desenharProjetos();
desenharCodigo();
desenharStack();
desenharFaixa();
desenharFormacao();
desenharIdeias();
desenharLinha();
obsNumeros.observe($('#numeros'));
prepararAbertura();
carregarAoVivo();
