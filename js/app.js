(function () {
"use strict";
const N = window.Nucleo, B = window.BANCO, CHAVE = "rnm:v1";
const $ = (s, r = document) => r.querySelector(s), tela = $("#principal"), dialogo = $("#dialogo");
const esc = s => String(s).replace(/[&<>"']/g, c => "&#" + c.charCodeAt(0) + ";");
const plural = (n, um, varios) => n + " " + (n === 1 ? um : varios);
const agora = () => Date.now();
const LETRAS = "ABCDE";

/* ---------- índices ---------- */
const Qs = {}, assunto = {}, porAssunto = {};
B.materias.forEach(m => m.assuntos.forEach(a => { assunto[a.id] = Object.assign({ materia: m }, a); porAssunto[a.id] = []; }));
B.questoes.forEach(q => { Qs[q.id] = q; porAssunto[q.assunto].push(q.id); });
const listaAssuntos = Object.keys(assunto), materiaDe = id => assunto[Qs[id].assunto].materia.id;
const doTema = m => m.assuntos.flatMap(a => porAssunto[a.id]);

/* ---------- estado ---------- */
const guardado = k => { try { return localStorage.getItem(k); } catch (x) { return null; } };
const ler = k => { try { return JSON.parse(guardado(k)); } catch (x) { return null; } };
const largar = k => { try { localStorage.removeItem(k); } catch (x) {} };
N.aparelho = guardado("rnm:aparelho") || Math.random().toString(36).slice(2, 8); try { localStorage.setItem("rnm:aparelho", N.aparelho); } catch (x) {}
// Cada conta tem a própria gaveta neste navegador; sem conta, vale a gaveta comum.
let conta = Nuvem.ativo ? ler("rnm:conta") : null, semSalvar = false;
const chave = () => conta ? CHAVE + ":" + conta.uid : CHAVE;
let E = carregar();
function arrumar(d) {                 // tira o que este site não conhece (a cópia da internet continua com tudo)
  const e = N.forma(d);
  for (const k of ["resp", "rev"]) for (const id in e[k]) if (!Qs[id]) delete e[k][id];
  for (const k in e.sessoes) { const s = e.sessoes[k]; if (!Array.isArray(s.fila) || !s.resp || s.fila.some(i => !Qs[i])) delete e.sessoes[k]; }
  e.sims = e.sims.filter(s => s.ids.every(i => Qs[i]));
  return e;
}
function carregar() { return arrumar(ler(chave())); }
function guardar() { try { localStorage.setItem(chave(), JSON.stringify(E)); semSalvar = false; } catch (x) { if (!semSalvar) { semSalvar = true; avisar(conta ? "Este aparelho não está guardando seu progresso. Ele depende da internet para ser salvo." : "Este navegador não está guardando seu progresso. Saia da janela anônima ou libere espaço."); } } }
function salvar() { if (emQuestao()) { const s = E.sessoes[rota()[1]]; if (s) s.m = agora(); } guardar(); Nuvem.mudou(); }
function fechar(tipo) { delete E.sessoes[tipo]; E.fechadas[tipo] = agora(); }
window.addEventListener("storage", ev => { if (ev.key === chave()) { E = carregar(); if (!emQuestao()) desenhar(); else menus(); } });
const temProgresso = e => Object.keys(e.resp).length + Object.keys(e.lidas).length > 0;

const dominio = a => { const v = porAssunto[a]; return v.length ? v.filter(i => E.resp[i] && E.resp[i].u).length / v.length : 0; };
const pct = f => Math.round(f * 100) + "%";
const vencidas = () => N.vencidas(E, agora());
const media = ids => ids.length ? ids.filter(i => E.resp[i] && E.resp[i].u).length / ids.length : 0;

/* ---------- peças ---------- */
const icones = {
  inicio: '<path d="M4 7 12 4l8 3v12l-8 2.500-8-2.500z"/><path d="M12 4v17M4 13l16-1"/>',
  conteudo: '<path d="M5 4h11a3 3 0 0 1 3 3v13H8a3 3 0 0 1-3-3z"/><path d="M9 9h6M9 13h6"/>',
  questoes: '<path d="m4 7 2 2 3-4M4 16l2 2 3-4M13 7h7M13 16h7"/>',
  revisao: '<path d="M19 12a7 7 0 1 1-2-5l2 2M19 4v5h-5"/>',
  simulados: '<circle cx="12" cy="13" r="8"/><path d="M12 9v4l3 2M9 2h6"/>'
};
const itens = [["inicio", "", "Início"], ["conteudo", "conteudo", "Conteúdo"], ["questoes", "questoes", "Questões"], ["revisao", "revisao", "Revisão"], ["simulados", "simulados", "Simulados"]];
function menus() {
  const aqui = rota()[0], n = vencidas().length;
  const ativo = { "": "", conteudo: "conteudo", questoes: "questoes", revisao: "revisao", simulados: "simulados", resultado: "simulados", desempenho: "desempenho" }[aqui];
  const naSessao = aqui === "estudo" ? { pratica: "questoes", revisao: "revisao", treino: "simulados", prova: "simulados" }[rota()[1]] : ativo;
  const html = itens.map(([ic, r, nome]) => `<a href="#/${r}"${naSessao === r ? ' aria-current="page"' : ""}><svg viewBox="0 0 24 24" aria-hidden="true">${icones[ic]}</svg><span>${nome}</span>${r === "revisao" && n ? `<b class="conta" aria-label="${plural(n, "questão para revisar", "questões para revisar")}">${n > 99 ? "99+" : n}</b>` : ""}</a>`).join("");
  $(".menu").innerHTML = html; $(".barra-celular").innerHTML = html;
  const d = $(".topo-link"); naSessao === "desempenho" ? d.setAttribute("aria-current", "page") : d.removeAttribute("aria-current");
  const c = $(".topo-conta"); c.hidden = !Nuvem.ativo; $(".rodape-priv").hidden = !Nuvem.ativo;
  if (Nuvem.ativo) { c.innerHTML = conta ? `<span class="inicial">${esc((conta.nome || conta.email || "?").trim()[0].toUpperCase())}</span>` : '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="8" r="4"/><path d="M4 21c.6-4.200 3.700-6.500 8-6.500s7.400 2.300 8 6.500"/></svg>'; c.setAttribute("aria-label", conta ? "Sua conta" : "Entrar na sua conta"); aqui === "conta" ? c.setAttribute("aria-current", "page") : c.removeAttribute("aria-current"); }
  const t = temaAtual(); $(".tema").innerHTML = t === "escuro" ? '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="4.500"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3M5 5l2 2M17 17l2 2M19 5l-2 2M7 17l-2 2"/></svg>' : '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20 14A8.500 8.500 0 0 1 10 4a8.500 8.500 0 1 0 10 10z"/></svg>';
  $(".tema").setAttribute("aria-label", t === "escuro" ? "Usar tema claro" : "Usar tema escuro");
}
const temaAtual = () => document.documentElement.dataset.tema || (matchMedia("(prefers-color-scheme: dark)").matches ? "escuro" : "claro");
const barra = (f, rotulo) => `<span class="medidor n${N.nivel(f)}" role="img" aria-label="${rotulo || pct(f) + " dominado"}"><i style="width:${Math.max(f * 100, f ? 3 : 0)}%"></i></span>`;
const legenda = () => `<ul class="legenda" aria-label="Legenda do mapa">${["Sem respostas certas", "Até 25%", "25% a 50%", "50% a 80%", "80% ou mais"].map((t, i) => `<li><i class="n${i}"></i>${t}</li>`).join("")}</ul>`;
function avisar(t) { let a = $(".aviso"); if (!a) { a = document.createElement("div"); a.className = "aviso"; a.setAttribute("role", "status"); document.body.append(a); } a.textContent = t; a.classList.add("ver"); clearTimeout(avisar.t); avisar.t = setTimeout(() => a.classList.remove("ver"), 5000); }
function perguntar(titulo, texto, sim, nao = "Voltar", grave) {
  return new Promise(ok => {
    dialogo.innerHTML = `<form method="dialog"><h2>${titulo}</h2><p>${texto}</p><div class="acoes"><button value="nao" class="botao leve">${nao}</button><button value="sim" class="botao${grave ? " perigo" : ""}">${sim}</button></div></form>`;
    const fim = v => { ok(v); if (dialogo.open) dialogo.close(); };
    dialogo.onclose = () => ok(false); $("form", dialogo).onsubmit = ev => { ev.preventDefault(); fim(ev.submitter && ev.submitter.value === "sim"); }; dialogo.showModal();
  });
}

/* ---------- rotas ---------- */
const rota = () => location.hash.replace(/^#\/?/, "").split("/").map(decodeURIComponent);
const emQuestao = () => rota()[0] === "estudo";
const ir = h => { if (location.hash === h) desenhar(); else location.hash = h; };
let relogio;
history.scrollRestoration = "manual";
function desenhar(mantem) {
  clearInterval(relogio); document.body.classList.toggle("em-questao", emQuestao());
  const [r, x] = rota(), f = { "": inicio, conteudo: x ? aula : conteudo, questoes, revisao, simulados, resultado, desempenho, estudo, conta: telaConta, privacidade }[r] || perdida;
  tela.className = "t-" + (r || "inicio") + (r === "conteudo" && x ? " t-aula" : "");
  const h = f(x); if (h === undefined) return; tela.innerHTML = h; menus();
  const t = $("h1", tela); document.title = (r && t ? t.textContent.trim() + " | " : "") + "Recenseador Nota Máxima";
  if (!mantem) { scrollTo(0, 0); if (desenhar.ja) { const alvo = t || tela; alvo.tabIndex = -1; alvo.focus({ preventScroll: true }); } }
  desenhar.ja = true; if (r === "estudo" && x === "prova") ligarRelogio();
}
const perdida = () => `<h1>Página não encontrada</h1><p><a href="#/">Voltar ao início</a></p>`;

/* ---------- início ---------- */
const estreita = matchMedia("(max-width: 640px)"); estreita.addEventListener("change", () => { if (!rota()[0]) desenhar(true); });
const trilha = (() => { // aulas em ordem de peso: um assunto técnico, um de Português ou Matemática
  const [l, m, c] = B.materias.map(x => x.assuntos.map(a => a.id)), o = [];
  while (l.length || m.length || c.length) { if (c.length) o.push(c.shift()); if (l.length) o.push(l.shift()); if (c.length > 6) o.push(c.shift()); if (m.length) o.push(m.shift()); }
  return o;
})();
const tituloSessao = { pratica: "Questões", revisao: "Revisão", treino: "Simulado em treino", prova: "Simulado em prova" };
function inicio() {
  const dias = N.diasAte(agora()), v = vencidas(), abertas = Object.keys(E.sessoes), prox = trilha.find(a => !E.lidas[a]), faltam = listaAssuntos.filter(a => !E.lidas[a]).length;
  const resp = Object.keys(E.resp).length, hoje = N.noDia(E, N.chaveDia(agora()));
  const passos = [];
  if (v.length) passos.push(["Revisar " + plural(v.length, "questão", "questões"), "Você errou ou marcou como chute. É hora de tentar de novo.", '<button class="botao" data-acao="revisar">Revisar agora</button>']);
  abertas.filter(k => k !== "revisao" || !v.length).forEach(k => { const s = E.sessoes[k], feitas = k === "prova" ? Object.keys(s.resp).length : s.pos; passos.push([esc(s.titulo), `${tituloSessao[k]}: parou na questão ${Math.min(feitas + 1, s.fila.length)} de ${s.fila.length}.`, `<a class="botao" href="#/estudo/${k}">Continuar</a>`]); });
  if (prox) passos.push([assunto[prox].nome, `${resp || faltam < 30 ? "Próxima aula" : "Primeira aula"}, ${assunto[prox].materia.nome}. ${B.aulas[prox].resumo}`, `<a class="botao" href="#/conteudo/${prox}">${resp || faltam < 30 ? "Estudar" : "Começar a estudar"}</a>`]);
  else passos.push(["Todas as aulas lidas", "Agora o que mais ajuda é simulado e revisão.", '<a class="botao" href="#/simulados">Fazer simulado</a>']);
  if (Nuvem.ativo && !conta && resp >= 5) passos.push(["Guarde seu progresso", "Hoje ele está só neste navegador. Com uma conta, você continua em qualquer aparelho.", '<a class="botao" href="#/conta">Entrar</a>']);
  const ritmo = faltam && dias > 1 ? `Para ver as ${faltam} aulas que faltam até a prova, estude ${plural(Math.ceil(faltam / Math.max(dias - 5, 1)), "aula", "aulas")} por dia e deixe os últimos dias para simulados.` : "";
  const [p1, ...outros] = passos;
  return `<div class="abertura"><section class="agora"><h1>${dias > 1 ? `Faltam <b>${dias} dias</b> para a prova` : dias === 1 ? "A prova é <b>amanhã</b>" : dias === 0 ? "A prova é <b>hoje</b>, às 13h" : "A prova já aconteceu"}</h1>
    <p class="quando">31 de janeiro de 2027, das 13h às 17h. São 60 questões.</p>
    <div class="passo principal"><h2>${p1[0]}</h2><p>${p1[1]}</p>${p1[2]}</div>
    ${outros.map(p => `<div class="passo"><div><h3>${p[0]}</h3><p>${p[1]}</p></div>${p[2].replace('class="botao"', 'class="botao leve"')}</div>`).join("")}
    ${ritmo ? `<p class="ritmo">${ritmo}</p>` : ""}</section>
  <section class="mapa" aria-labelledby="tm"><div class="mapa-topo"><h2 id="tm">Seu setor</h2><p class="leitura" aria-live="off">${leituraPadrao()}</p></div>
    ${MAPA(B.materias, dominio, a => `${a.nome}: ${pct(dominio(a.id))} dominado`, estreita.matches)}${legenda()}</section></div>
  <section class="numeros" aria-label="Resumo"><p><b>${hoje}</b> ${hoje === 1 ? "resposta" : "respostas"} hoje</p><p><b>${resp}</b> de ${B.questoes.length} questões já vistas</p><p><b>${30 - faltam}</b> de 30 aulas lidas</p><p><b>${E.sims.length}</b> ${E.sims.length === 1 ? "simulado feito" : "simulados feitos"}</p></section>
  ${resp ? "" : `<section class="como"><h2>Como estudar aqui</h2><ol><li><h3>Leia a aula</h3><p>São 30, uma para cada assunto do edital.</p></li><li><h3>Responda</h3><p>A explicação aparece logo depois da sua resposta.</p></li><li><h3>Errou? A questão volta</h3><p>Primeiro na mesma sessão, algumas questões depois. Em seguida, em 1, 3, 7 e 15 dias, até você dominar.</p></li><li><h3>Faça simulados</h3><p>Com 60 questões e 4 horas, no formato da prova.</p></li></ol></section>`}`;
}
const leituraPadrao = () => `Cada talhão é um assunto. Ele fica mais verde conforme você acerta.`;
tela.addEventListener("pointerover", lerTalhao); tela.addEventListener("focusin", lerTalhao);
tela.addEventListener("pointerout", ev => { if (ev.target.closest(".talhao") && $(".leitura")) $(".leitura").textContent = leituraPadrao(); });
function lerTalhao(ev) { const t = ev.target.closest(".talhao"); if (!t) return; const a = assunto[t.dataset.assunto], v = porAssunto[a.id], c = v.filter(i => E.resp[i] && E.resp[i].u).length; $(".leitura").innerHTML = `<b>${a.nome}</b>: ${c} de ${v.length} questões certas${E.lidas[a.id] ? ", aula lida" : ""}.`; }

/* ---------- conteúdo ---------- */
function conteudo() {
  return `<header class="cabeca"><h1>Conteúdo</h1><p>Tudo o que o edital cobra, em 30 aulas curtas. A prova tem 15 questões de Português, 15 de Matemática e 30 de Conhecimentos Técnicos.</p></header>` +
    B.materias.map(m => `<section class="materia"><div class="materia-topo"><h2>${m.nome}</h2><p>${m.qtd} questões na prova, ${m.assuntos.filter(a => E.lidas[a.id]).length} de ${m.assuntos.length} aulas lidas</p></div><ul class="lista">${m.assuntos.map(a =>
      `<li><a href="#/conteudo/${a.id}"><span class="lida${E.lidas[a.id] ? " sim" : ""}" role="img" aria-label="${E.lidas[a.id] ? "Aula lida" : "Aula não lida"}"></span><span class="nome"><b>${a.nome}</b><small>${B.aulas[a.id].resumo}</small></span>${barra(dominio(a.id))}<span class="pct" aria-hidden="true">${pct(dominio(a.id))}</span></a></li>`).join("")}</ul></section>`).join("");
}
function aula(id) {
  const a = assunto[id]; if (!a) return perdida();
  const irmas = listaAssuntos, i = irmas.indexOf(id), ant = irmas[i - 1], seg = irmas[i + 1], qs = porAssunto[id], c = qs.filter(x => E.resp[x] && E.resp[x].u).length;
  return `<nav class="volta" aria-label="Localização"><a href="#/conteudo">Conteúdo</a><span>${a.materia.nome}</span></nav>
  <div class="aula-grade"><article class="aula"><h1>${a.nome}</h1><p class="resumo">${B.aulas[id].resumo}</p>${B.aulas[id].corpo}</article>
  <aside class="lateral"><div class="fixo"><h2>Agora pratique</h2><p>${qs.length} questões deste assunto. Você acertou ${c}.</p>${barra(dominio(id))}
    <button class="botao" data-acao="praticar" data-assuntos="${id}">Praticar este assunto</button>
    <button class="botao leve" data-acao="lida" data-id="${id}" aria-pressed="${!!E.lidas[id]}">${E.lidas[id] ? "Aula lida. Desmarcar" : "Marcar aula como lida"}</button></div></aside></div>
  <nav class="vizinhas" aria-label="Outras aulas">${ant ? `<a href="#/conteudo/${ant}"><small>Aula anterior</small>${assunto[ant].nome}</a>` : "<span></span>"}${seg ? `<a class="seg" href="#/conteudo/${seg}"><small>Próxima aula</small>${assunto[seg].nome}</a>` : ""}</nav>`;
}

/* ---------- questões ---------- */
const filtro = { quais: "novas", qtd: "20" };
const filtrar = ids => ids.filter(i => filtro.quais === "todas" || (filtro.quais === "novas" ? !E.resp[i] : E.resp[i] && !E.resp[i].u));
function questoes() {
  const opc = (nome, valor, t) => `<label><input type="radio" name="${nome}" value="${valor}"${filtro[nome] === valor ? " checked" : ""}><span>${t}</span></label>`;
  const conta = n => n ? plural(n, "questão", "questões") : "nenhuma";
  return `<header class="cabeca"><h1>Questões</h1><p>${B.questoes.length} questões com explicação. As que você errar voltam depois, até você acertar.</p></header>
  <form class="filtros"><fieldset><legend>Quais</legend>${opc("quais", "novas", "Ainda não respondi")}${opc("quais", "erradas", "Errei na última vez")}${opc("quais", "todas", "Todas")}</fieldset><fieldset><legend>Quantas por vez</legend>${opc("qtd", "10", "10")}${opc("qtd", "20", "20")}${opc("qtd", "40", "40")}${opc("qtd", "999", "Todas")}</fieldset></form>
  <div class="tudo"><p><b>Todas as matérias misturadas</b><span>${conta(filtrar(B.questoes.map(q => q.id)).length)}</span></p><button class="botao" data-acao="praticar" data-assuntos="${listaAssuntos.join()}" data-filtra="1"${filtrar(B.questoes.map(q => q.id)).length ? "" : " disabled"}>Praticar</button></div>` +
  B.materias.map(m => { const n = filtrar(doTema(m)).length; return `<section class="materia"><div class="materia-topo"><h2>${m.nome}</h2><button class="botao leve" data-acao="praticar" data-assuntos="${m.assuntos.map(a => a.id).join()}" data-filtra="1"${n ? "" : " disabled"}>Praticar a matéria</button></div><ul class="lista">${m.assuntos.map(a => { const k = filtrar(porAssunto[a.id]).length;
    return `<li><button data-acao="praticar" data-assuntos="${a.id}" data-filtra="1"${k ? "" : " disabled"}><span class="nome"><b>${a.nome}</b><small>${conta(k)}</small></span>${barra(dominio(a.id))}<span class="pct" aria-hidden="true">${pct(dominio(a.id))}</span></button></li>`; }).join("")}</ul></section>`; }).join("");
}
tela.addEventListener("change", ev => { if (ev.target.name in filtro) { const y = scrollY, { name, value } = ev.target; filtro[name] = value; desenhar(true); scrollTo(0, y); $(`[name=${name}][value="${value}"]`).focus(); } });

// Questões do mesmo texto-base ficam juntas.
function juntarTextos(ids) { const o = [], ja = new Set(); for (const i of ids) { if (ja.has(i)) continue; const t = Qs[i].texto; for (const j of t ? ids.filter(k => Qs[k].texto === t).sort() : [i]) { ja.add(j); o.push(j); } } return o; }
async function comecar(tipo, titulo, ids, extra) {
  const s = tipo !== "revisao" && E.sessoes[tipo];
  if (s && (tipo === "prova" ? Object.keys(s.resp).length : s.pos) && !await perguntar("Você tem uma sessão aberta", `“${esc(s.titulo)}” ainda não terminou. Se começar outra, ela será encerrada. As respostas já dadas continuam no seu histórico${tipo === "prova" ? ", mas o simulado não terá nota" : ""}.`, "Começar outra", "Manter a atual")) return;
  E.fechadas[tipo] = agora() - 1; E.sessoes[tipo] = Object.assign({ titulo, fila: ids, pos: 0, resp: {}, ini: agora() }, extra); salvar(); ir("#/estudo/" + tipo);
}

/* ---------- revisão ---------- */
function revisao() {
  const v = vencidas(), todas = Object.keys(E.rev), am = +new Date(new Date().setHours(24, 0, 0, 0)), logo = todas.filter(i => E.rev[i].t > agora() && E.rev[i].t < am).length;
  const caixas = ["Errou há pouco", "Volta em 1 dia", "Volta em 3 dias", "Volta em 7 dias", "Volta em 15 dias"];
  const dias = {}; todas.filter(i => E.rev[i].t >= am).forEach(i => { const k = N.chaveDia(E.rev[i].t); dias[k] = (dias[k] || 0) + 1; });
  const prox = Object.keys(dias).sort().slice(0, 6), dt = k => { const [a, m, d] = k.split("-"); return new Date(a, m - 1, d).toLocaleDateString("pt-BR", { weekday: "long", day: "numeric", month: "long" }); };
  return `<header class="cabeca"><h1>Revisão</h1><p>Aqui ficam as questões que você errou ou acertou no chute. Cada acerto afasta a próxima vez; cada erro traz a questão de volta ao começo.</p></header>
  <section class="fila-hoje${v.length ? "" : " vazia"}"><div><h2>${v.length ? plural(v.length, "questão para revisar agora", "questões para revisar agora") : todas.length ? "Nada para revisar agora" : "Sua revisão está vazia"}</h2><p>${logo ? plural(logo, "outra volta", "outras voltam") + " ainda hoje." : v.length ? "Responda sem olhar a aula, para testar a memória." : todas.length ? "As próximas aparecem na data marcada abaixo." : "Quando você errar uma questão, ela entra aqui sozinha."}</p></div>
  ${v.length ? '<button class="botao" data-acao="revisar">Revisar agora</button>' : todas.length ? '<button class="botao leve" data-acao="adiantar">Adiantar a revisão</button>' : '<a class="botao" href="#/questoes">Responder questões</a>'}</section>
  ${todas.length ? `<section><h2>${todas.length === 1 ? "Onde está sua questão" : `Onde estão suas ${todas.length} questões`}</h2><ol class="caixas">${caixas.map((c, i) => { const n = todas.filter(x => E.rev[x].c === i).length; return `<li class="n${i}"><b>${n}</b><span>${c}</span></li>`; }).join("")}</ol><p class="nota">Depois da última etapa, a questão é considerada aprendida e sai da revisão. Nenhuma data passa da véspera da prova.</p></section>
  ${prox.length ? `<section><h2>Próximos dias</h2><ul class="agenda">${prox.map(k => `<li><span>${dt(k)}</span><b>${plural(dias[k], "questão", "questões")}</b></li>`).join("")}</ul></section>` : ""}` : ""}`;
}

/* ---------- simulados ---------- */
const blocos = ids => B.materias.flatMap(m => ids.filter(i => materiaDe(i) === m.id));
function sortear() {
  const sal = "s" + agora(), ids = [];
  for (const m of B.materias) {
    // primeiro as nunca vistas; o rodízio por assunto mantém a variedade da prova
    const filas = N.embaralhar(m.assuntos, sal).map(a => N.embaralhar(porAssunto[a.id].filter(i => !Qs[i].texto), sal + a.id).sort((x, y) => !!E.resp[x] - !!E.resp[y])), o = [];
    if (m.id === "lp") { const t = N.embaralhar(Object.keys(B.textos), sal)[0]; o.push(...B.questoes.filter(q => q.texto === t && q.assunto === "lp-texto").slice(0, 4).map(q => q.id)); }
    for (let k = 0; o.length < m.qtd; k++) { const f = filas[k % filas.length]; if (f.length) o.push(f.shift()); }
    ids.push(...o.sort((a, b) => listaAssuntos.indexOf(Qs[a].assunto) - listaAssuntos.indexOf(Qs[b].assunto)));
  }
  return ids;
}
function simulados() {
  const linha = (id, nome, sobre) => { const h = E.sims.filter(s => s.id === id), u = h[h.length - 1];
    return `<li><div class="nome"><b>${nome}</b><small>${sobre}</small></div><p class="ultima">${u ? `<a href="#/resultado/${u.t}">${u.certas} de ${u.ids.length}</a> na última vez` : "Ainda não feito"}</p><div class="acoes"><button class="botao leve" data-acao="treino" data-id="${id}">Treino</button><button class="botao" data-acao="prova" data-id="${id}">Prova</button></div></li>`; };
  const abertas = ["prova", "treino"].filter(k => E.sessoes[k]);
  return `<header class="cabeca"><h1>Simulados</h1><p>Cada um tem 60 questões, como a prova: 15 de Português, 15 de Matemática e 30 de Conhecimentos Técnicos.</p></header>
  ${abertas.map(k => `<div class="tudo"><p><b>${esc(E.sessoes[k].titulo)}</b><span>${tituloSessao[k]}, em andamento${k === "prova" ? ". O tempo continua correndo" : ""}</span></p><a class="botao" href="#/estudo/${k}">Continuar</a></div>`).join("")}
  <dl class="modos"><div><dt>Treino</dt><dd>Mostra a resposta e a explicação a cada questão. As erradas voltam mais adiante.</dd></div><div><dt>Prova</dt><dd>Tem 4 horas de cronômetro e cartão de respostas. A correção vem só no final.</dd></div></dl>
  <ul class="sims">${B.simulados.map(s => linha(s.id, s.nome, s.sobre)).join("")}${linha("novo", "Simulado sorteado", "Monta uma prova nova a cada vez, com prioridade para o que você ainda não viu")}</ul>
  <section class="aprova"><h2>O mínimo para não ser eliminado</h2><p>O edital pede pelo menos <b>18 pontos dos 60</b> e pelo menos <b>1 ponto em cada matéria</b>. Isso só mantém você na disputa: a classificação é por nota. No empate entre candidatos com menos de 60 anos, conta primeiro a nota em Conhecimentos Técnicos e depois a de Matemática.</p></section>`;
}
function abrirSimulado(id, tipo) {
  const s = id === "novo" ? { nome: "Simulado sorteado", ids: sortear() } : B.simulados.find(x => x.id === id);
  comecar(tipo, s.nome, s.ids.slice(), { sim: id, ids: s.ids.slice(), fim: agora() + 4 * 36e5, marcadas: {} });
}

/* ---------- responder ---------- */
let escolha = null;
function moldura(s, id, ordem, o) {
  const q = Qs[id], a = assunto[q.assunto], tx = q.texto && B.textos[q.texto];
  const alt = ordem.map((k, i) => { const est = o.mostra ? (k === q.certa ? " certa" : k === o.dada ? " errada" : " fora") : "";
    return `<label class="alt${est}"><input type="radio" name="alt" value="${k}"${o.dada === k ? " checked" : ""}${o.mostra ? " disabled" : ""}><span class="letra">${LETRAS[i]}</span><span class="txt">${q.alternativas[k]}</span>${est === " certa" ? '<em>Resposta certa</em>' : est === " errada" ? "<em>Sua resposta</em>" : ""}</label>`; }).join("");
  return `<div class="questao${tx ? " com-texto" : ""}">${tx ? `<details class="base"${estreita.matches && !o.mostra && s.pos && Qs[s.fila[s.pos - 1]].texto === q.texto ? "" : " open"}><summary>${tx.titulo}</summary><div class="base-corpo">${tx.corpo}</div></details>` : ""}
    <div class="item"><p class="onde">${a.materia.nome}${s.fim && !o.depois ? "" : `<span>${a.nome}</span>`}</p><div class="enunciado" id="enun">${q.enunciado}</div>${q.extra || ""}<fieldset class="alts" aria-labelledby="enun">${alt}</fieldset>${o.depois || ""}</div></div>`;
}
function estudo(tipo) {
  const s = E.sessoes[tipo]; if (!s) { location.replace("#/" + ({ pratica: "questoes", revisao: "revisao", treino: "simulados", prova: "simulados" }[tipo] || "")); return; }
  if (tipo === "prova") return prova(s);
  if (s.pos >= s.fila.length) return fimDaSessao(tipo, s);
  const id = s.fila[s.pos], q = Qs[id];
  if (!s.at || s.at.pos !== s.pos) { s.at = { pos: s.pos, ordem: N.ordem(q, E.resp[id] ? E.resp[id].n : 0) }; guardar(); }
  const at = s.at, feita = at.dada !== undefined, certo = at.dada === q.certa, voltou = s.fila.indexOf(id) < s.pos; escolha = null;
  const depois = feita ? `<div class="retorno ${certo ? "ok" : "nao"}" role="status"><h2>${certo ? (voltou ? "Agora você acertou" : "Certo") : "Não foi desta vez"}</h2><p class="porque">${q.explicacao}</p>
      <p class="meta">${q.pag ? `Apostila oficial, p. ${q.pag}. ` : ""}<a href="#/conteudo/${q.assunto}">Ver a aula: ${assunto[q.assunto].nome}</a></p>
      ${certo ? "" : `<p class="volta-em">${at.volta ? `Esta questão volta daqui a ${at.volta} questões e, depois, em outros dias.` : "Esta questão volta na revisão em 10 minutos e, depois, em outros dias."}</p>`}</div>
      <div class="acoes fim">${certo && !voltou && !E.rev[id] ? '<button class="botao leve" data-acao="chute">Acertei no chute</button>' : certo && at.chute ? '<p class="marcado" role="status">Vai voltar amanhã na revisão</p>' : ""}<button class="botao" data-acao="proxima">${s.pos + 1 < s.fila.length ? "Próxima questão" : "Ver resultado"}</button></div>`
    : `<div class="acoes fim"><button class="botao" data-acao="responder" disabled>Responder</button></div>`;
  return `<div class="cab-estudo"><h1>${esc(s.titulo)}</h1><p>Questão ${s.pos + 1} de ${s.fila.length}</p><a class="sair" href="#/${{ pratica: "questoes", revisao: "revisao", treino: "simulados" }[tipo]}">Parar por aqui</a><progress max="${s.fila.length}" value="${s.pos + (feita ? 1 : 0)}" aria-label="Andamento"></progress></div>
    ${voltou && !feita ? '<p class="de-novo">Você errou esta questão há pouco. Tente de novo.</p>' : ""}${moldura(s, id, at.ordem, { mostra: feita, dada: at.dada, depois })}`;
}
function responder() {
  const tipo = rota()[1], s = E.sessoes[tipo], id = s.fila[s.pos], q = Qs[id], at = s.at; if (escolha === null || at.dada !== undefined) return;
  at.dada = escolha; const certo = escolha === q.certa; N.registrar(E, id, certo, agora());
  if (!(id in s.resp)) s.resp[id] = escolha;           // a nota conta só a primeira tentativa
  if (!certo) at.volta = N.devolver(s, id);
  const ab = $(".base") && $(".base").open; salvar(); desenhar(true); if ($(".base")) $(".base").open = ab; const r = $(".retorno"), b = $("[data-acao=proxima]"); b.focus({ preventScroll: true });
  const sobra = r.getBoundingClientRect().bottom + 110 - innerHeight; if (sobra > 0) scrollBy(0, Math.min(sobra, r.getBoundingClientRect().top - 140));
}
function proxima() { const tipo = rota()[1], s = E.sessoes[tipo]; s.pos++; if (s.pos >= s.fila.length && tipo === "treino") return encerrar("treino"); salvar(); desenhar(); }
function fimDaSessao(tipo, s) {
  const ids = Object.keys(s.resp), c = ids.filter(i => s.resp[i] === Qs[i].certa).length, err = ids.filter(i => s.resp[i] !== Qs[i].certa), falta = err.filter(i => E.rev[i] && E.rev[i].c === 0).length;
  fechar(tipo); salvar(); const v = vencidas().length;
  return `<div class="fim-sessao"><h1>${c} de ${plural(ids.length, "certa", "certas")} na primeira tentativa</h1><p>${!err.length ? "Você acertou todas." : falta ? `${plural(falta, "questão volta", "questões voltam")} na revisão em alguns minutos. ${falta < err.length ? "As outras que você errou voltam nos próximos dias." : ""}` : `Depois você acertou ${err.length === 1 ? "a questão que tinha errado. Ela volta" : "todas as que tinha errado. Elas voltam"} em outro dia, para fixar.`}</p>
    ${err.length ? `<h2>O que você errou</h2><ul class="erradas">${err.map(i => `<li><b>${assunto[Qs[i].assunto].nome}</b><span>${resumir(Qs[i].enunciado)}</span></li>`).join("")}</ul>` : ""}
    <div class="acoes">${tipo === "revisao" ? (v ? '<button class="botao" data-acao="revisar">Continuar a revisão</button>' : '<a class="botao" href="#/">Voltar ao início</a>') : '<a class="botao" href="#/questoes">Praticar mais</a><a class="botao leve" href="#/revisao">Ver a revisão</a>'}</div></div>`;
}
const resumir = h => { const t = h.replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").trim(); return t.length > 130 ? t.slice(0, 127).replace(/\s\S*$/, "") + "…" : t; };

/* ---------- modo prova ---------- */
const tempo = ms => { const s = Math.max(0, Math.floor(ms / 1000)); return Math.floor(s / 3600) + ":" + String(Math.floor(s / 60) % 60).padStart(2, "0") + ":" + String(s % 60).padStart(2, "0"); };
function prova(s) {
  if (agora() >= s.fim) { encerrar("prova", true); return; }
  const id = s.fila[s.pos], feitas = Object.keys(s.resp).length; escolha = null;
  return `<div class="cab-estudo prova"><h1>${esc(s.titulo)}</h1><p>Questão ${s.pos + 1} de 60</p><p class="relogio"><span aria-hidden="true">${tempo(s.fim - agora())}</span></p></div>
  <div class="prova-grade"><div>${moldura(s, id, N.ordem(Qs[id], "fixa"), { dada: s.resp[id] })}
    <div class="acoes fim"><button class="botao leve" data-acao="ante"${s.pos ? "" : " disabled"}>Anterior</button><button class="botao leve duvida" data-acao="duvida" aria-pressed="${!!s.marcadas[id]}">${s.marcadas[id] ? "Marcada para rever" : "Marcar para rever"}</button>${s.pos < 59 ? '<button class="botao" data-acao="segue">Próxima</button>' : '<button class="botao" data-acao="entregar">Entregar a prova</button>'}</div></div>
  <aside class="cartao"><details${innerWidth >= 1000 || s.cartao ? " open" : ""}><summary>Cartão de respostas <span>${feitas} de 60</span></summary><div class="folhas">${B.materias.map(m => `<h2>${m.curto}</h2><ol>${s.fila.map((q, i) => materiaDe(q) !== m.id ? "" : `<li><button data-acao="saltar" data-n="${i}" class="${s.resp[q] !== undefined ? "feita" : ""}${s.marcadas[q] ? " marcada" : ""}"${i === s.pos ? ' aria-current="true"' : ""} aria-label="Questão ${i + 1}, ${s.resp[q] !== undefined ? "respondida" : "em branco"}${s.marcadas[q] ? ", para rever" : ""}">${i + 1}</button></li>`).join("")}</ol>`).join("")}<button class="botao" data-acao="entregar">Entregar a prova</button></div></details></aside></div>`;
}
function ligarRelogio() {
  const s = E.sessoes.prova; if (!s) return;
  relogio = setInterval(() => { const r = $(".relogio span"), f = s.fim - agora(); if (f <= 0) { clearInterval(relogio); encerrar("prova", true); return; } if (r) { r.textContent = tempo(f); r.parentNode.classList.toggle("pouco", f < 9e5); } }, 1000);
}
function encerrar(tipo, acabou) {
  const s = E.sessoes[tipo]; if (dialogo.open) dialogo.close("nao");
  if (tipo === "prova") for (const i of s.ids) if (s.resp[i] !== undefined) N.registrar(E, i, s.resp[i] === Qs[i].certa, agora());
  const n = N.nota(B.materias, s.ids, i => s.resp[i] === Qs[i].certa, materiaDe), t = agora();
  E.sims.push({ id: s.sim, nome: s.titulo, tipo, t, ids: s.ids, resp: s.resp, certas: n.total, dur: t - s.ini }); if (E.sims.length > 40) E.sims.shift();
  fechar(tipo); salvar(); if (acabou) avisar("O tempo acabou. Suas respostas foram entregues."); location.replace("#/resultado/" + t);
}
function resultado(t) {
  const s = E.sims.find(x => String(x.t) === t); if (!s) return perdida();
  const n = N.nota(B.materias, s.ids, i => s.resp[i] === Qs[i].certa, materiaDe), branco = s.ids.filter(i => s.resp[i] === undefined).length, err = n.de - n.total - branco;
  const fr = {}; s.ids.forEach(i => { const a = Qs[i].assunto; fr[a] = fr[a] || [0, 0]; fr[a][1]++; if (s.resp[i] !== Qs[i].certa) fr[a][0]++; });
  const fracos = Object.keys(fr).filter(a => fr[a][0]).sort((a, b) => fr[b][0] - fr[a][0] || fr[b][0] / fr[b][1] - fr[a][0] / fr[a][1]).slice(0, 5);
  return `<nav class="volta" aria-label="Localização"><a href="#/simulados">Simulados</a><span>${esc(s.nome)}</span></nav>
  <header class="placar"><h1><b>${n.total}</b> de ${n.de} pontos</h1><p>${n.minimo ? "Você passou do mínimo do edital: 18 pontos e ao menos 1 em cada matéria." : n.total >= 18 ? "Faltou acertar ao menos 1 questão em cada matéria. Pelo edital, isso elimina." : `Faltaram ${18 - n.total} para o mínimo do edital, que é de 18 pontos.`}</p><p class="meta">${new Date(s.t).toLocaleDateString("pt-BR")}, ${s.tipo === "prova" ? "modo prova" : "modo treino, contando só a primeira tentativa"}. ${plural(err, "errada", "erradas")}${branco ? ` e ${branco} em branco` : ""}.</p></header>
  <ul class="por-materia">${n.por.map(m => `<li><span>${m.nome}</span>${barra(m.certas / m.total, m.certas + " de " + m.total)}<b>${m.certas} de ${m.total}</b></li>`).join("")}</ul>
  ${fracos.length ? `<section><h2>Comece por aqui</h2><p>Estes assuntos custaram mais pontos.</p><ul class="lista curta">${fracos.map(a => `<li><a href="#/conteudo/${a}"><span class="nome"><b>${assunto[a].nome}</b><small>${fr[a][0]} de ${fr[a][1]} sem acerto</small></span><span class="pct">Ver aula</span></a></li>`).join("")}</ul></section>` : ""}
  <section class="correcao"><h2>Correção</h2><p>${err ? "As erradas já estão na sua revisão. " : ""}Abra uma questão para ver a explicação.</p>${s.ids.map((i, k) => { const q = Qs[i], d = s.resp[i], ok = d === q.certa; return `<details class="corr ${ok ? "ok" : d === undefined ? "branco" : "nao"}"><summary><b>${k + 1}</b><span>${resumir(q.enunciado)}</span><em>${ok ? "Certa" : d === undefined ? "Em branco" : "Errada"}</em></summary><div class="corr-corpo"><div class="enunciado">${q.enunciado}</div>${q.extra || ""}${ok || d === undefined ? "" : `<p class="sua"><b>Sua resposta:</b> ${q.alternativas[d]}</p>`}<p class="boa"><b>Resposta certa:</b> ${q.alternativas[q.certa]}</p><p class="porque">${q.explicacao}</p><p class="meta">${q.pag ? `Apostila oficial, p. ${q.pag}. ` : ""}<a href="#/conteudo/${q.assunto}">Ver a aula: ${assunto[q.assunto].nome}</a></p></div></details>`; }).join("")}</section>`;
}

/* ---------- desempenho ---------- */
function desempenho() {
  const hoje = new Date(), dias = [...Array(14)].map((_, i) => { const d = new Date(hoje); d.setDate(d.getDate() - 13 + i); return [d, N.noDia(E, N.chaveDia(+d))]; }), max = Math.max(...dias.map(d => d[1]), 1);
  const linhas = listaAssuntos.map(a => { const v = porAssunto[a].filter(i => E.resp[i]), n = v.reduce((s, i) => s + E.resp[i].n, 0), c = v.reduce((s, i) => s + E.resp[i].a, 0); return { a, v: v.length, n, c, f: n ? c / n : 2 }; }).filter(l => l.n).sort((x, y) => x.f - y.f);
  return `<header class="cabeca"><h1>Desempenho</h1><p>${linhas.length ? "Os assuntos em que você mais erra aparecem primeiro." : "Responda algumas questões e seus números aparecem aqui."}</p></header>
  <ul class="por-materia">${B.materias.map(m => { const ids = doTema(m), f = media(ids); return `<li><span>${m.nome}</span>${barra(f)}<b>${ids.filter(i => E.resp[i] && E.resp[i].u).length} de ${ids.length}</b></li>`; }).join("")}</ul><p class="nota">Questões que você acertou na última vez que respondeu.</p>
  ${linhas.length ? `<section><h2>Últimos 14 dias</h2><ol class="colunas" aria-label="Respostas por dia">${dias.map(([d, n]) => `<li aria-label="${d.toLocaleDateString("pt-BR")}: ${plural(n, "resposta", "respostas")}"><b aria-hidden="true">${n || ""}</b><i style="height:${n / max * 100}%"></i><span aria-hidden="true">${d.getDate()}</span></li>`).join("")}</ol></section>
  <section><h2>Por assunto</h2><div class="rolagem"><table class="tab-assunto"><thead><tr><th scope="col">Assunto</th><th scope="col">Acertos</th><th scope="col">Respostas</th><th scope="col">Vistas</th><th></th></tr></thead><tbody>${linhas.map(l => `<tr><th scope="row"><a href="#/conteudo/${l.a}">${assunto[l.a].nome}</a></th><td>${pct(l.f)}</td><td>${l.n}</td><td>${l.v} de ${porAssunto[l.a].length}</td><td><button class="link" data-acao="praticar" data-assuntos="${l.a}" aria-label="Praticar ${assunto[l.a].nome}">Praticar</button></td></tr>`).join("")}</tbody></table></div></section>` : ""}
  ${E.sims.length ? `<section><h2>Simulados feitos</h2><ul class="agenda">${E.sims.slice().reverse().map(s => `<li><a href="#/resultado/${s.t}">${esc(s.nome)}</a><span>${new Date(s.t).toLocaleDateString("pt-BR")}, ${s.tipo === "prova" ? "prova" : "treino"}</span><b>${+s.certas} de ${s.ids.length}</b></li>`).join("")}</ul></section>` : ""}
  <section class="copia"><h2>Cópia do progresso</h2><p>${conta ? "Seu progresso já está na sua conta. Se quiser, guarde também uma cópia sua." : `Seu progresso fica guardado só neste navegador. ${Nuvem.ativo ? '<a href="#/conta">Entre na sua conta</a> para tê-lo em qualquer aparelho, ou baixe uma cópia.' : "Baixe uma cópia para não perder nada ou para continuar em outro aparelho."}`}</p><div class="acoes"><button class="botao leve" data-acao="exportar">Baixar cópia</button><label class="botao leve arq">Restaurar cópia<input type="file" accept=".json,application/json" data-importa></label><button class="link perigo" data-acao="zerar">Apagar todo o progresso</button></div></section>`;
}
tela.addEventListener("change", async ev => {
  if (!ev.target.matches("[data-importa]")) return; const f = ev.target.files[0]; if (!f) return;
  try { const d = JSON.parse(await f.text()); if (!d || d.v !== 1 || !d.resp) throw 0; const n = arrumar(d); ev.target.value = "";
    if (await perguntar("Restaurar esta cópia?", `Ela tem ${plural(Object.keys(n.resp).length, "questão respondida", "questões respondidas")} ${conta ? "e será somada ao progresso da sua conta" : "e substitui o progresso deste navegador"}.`, "Restaurar")) { if (conta) { n.zerado = E.zerado; E = arrumar(N.juntar(E, n)); } else E = n; salvar(); desenhar(); avisar("Progresso restaurado."); }
  } catch (x) { ev.target.value = ""; avisar("Este arquivo não é uma cópia do Recenseador Nota Máxima."); }
});

/* ---------- conta ---------- */
const recado = { t: "", bom: false }; let ocupado = false;
const hora = t => new Date(t).toLocaleTimeString("pt-BR", { hour: "2-digit", minute: "2-digit" });
const situacao = () => ({ enviando: "Salvando na internet", pendente: "Salvo neste aparelho. Vai para a internet em instantes.", salvo: `Salvo na internet às ${hora(Nuvem.ultima)}`, offline: "Sem internet. Está salvo neste aparelho e será enviado quando a conexão voltar.", erro: "Não consegui salvar na internet agora. Está salvo neste aparelho, e vou tentar de novo sozinho." }[Nuvem.estado] || "Conectando");
const linhaRecado = () => `<p class="recado${recado.bom ? " bom" : ""}" role="alert">${recado.t}</p>`;
function telaConta() {
  if (!Nuvem.ativo) return `<header class="cabeca"><h1>Conta</h1><p>Este site ainda não tem login. Seu progresso fica guardado neste navegador.</p></header>`;
  if (conta) return `<header class="cabeca"><h1>Sua conta</h1><p>${conta.nome ? esc(conta.nome) + ", " : ""}${esc(conta.email)}</p></header>
    <section class="nuvem ${Nuvem.estado}"><p role="status" class="situacao">${situacao()}</p><button class="botao leve" data-acao="enviar"${Nuvem.pronta && Nuvem.estado !== "enviando" ? "" : " disabled"}>Salvar agora</button></section>
    <p class="nota">Entre com esta mesma conta em outro aparelho para continuar de onde parou. Se você estudar em dois, o site junta tudo.</p>
    ${linhaRecado()}<section><h2>Sair</h2><p class="nota">Use em aparelho emprestado. Seu progresso continua na conta e deixa de aparecer aqui.</p><div class="acoes espaco"><button class="botao leve" data-acao="sair"${Nuvem.pronta || Nuvem.falhou ? "" : " disabled"}>Sair da conta</button></div></section>
    <section><h2>Apagar a conta</h2><p class="nota">Apaga seu cadastro e todo o progresso guardado na internet. <a href="#/privacidade">Veja o que é guardado</a>.</p><div class="acoes"><button class="link perigo" data-acao="apagarConta"${Nuvem.pronta ? "" : " disabled"}>Apagar minha conta</button></div></section>`;
  if (!Nuvem.pronta && !Nuvem.falhou) Nuvem.abrir();
  const d = Nuvem.pronta && !ocupado ? "" : " disabled", embutido = /Instagram|FBAN|FBAV|Line\/|; wv\)/.test(navigator.userAgent);
  return `<div class="entrar"><header class="cabeca"><h1>Entre para guardar seu progresso</h1><p>Com uma conta, suas respostas, revisões e simulados aparecem em qualquer aparelho. Sem conta, o site funciona igual, mas o progresso fica só neste navegador.</p></header>
    ${Nuvem.falhou ? '<p class="recado">Não consegui abrir o login. Confira sua internet.</p><button class="botao leve" data-acao="tentarLogin">Tentar de novo</button>' : `
    <button class="botao google" data-acao="google"${d}><svg viewBox="0 0 48 48" aria-hidden="true"><path fill="#4285F4" d="M45.100 24.500c0-1.600-.1-3.100-.4-4.500H24v8.500h11.800a10.100 10.100 0 0 1-4.400 6.600v5.500h7.100c4.200-3.800 6.600-9.500 6.600-16.100z"/><path fill="#34A853" d="M24 46c5.900 0 10.900-2 14.500-5.400l-7.100-5.500c-2 1.300-4.500 2.100-7.400 2.100-5.700 0-10.600-3.900-12.300-9.100H4.300v5.700A22 22 0 0 0 24 46z"/><path fill="#FBBC05" d="M11.700 28.100a13.200 13.200 0 0 1 0-8.400V14H4.300a22 22 0 0 0 0 19.800z"/><path fill="#EA4335" d="M24 10.700c3.200 0 6.100 1.100 8.400 3.300l6.300-6.300A21.100 21.100 0 0 0 24 2 22 22 0 0 0 4.300 14l7.400 5.700c1.700-5.200 6.600-9 12.300-9z"/></svg>Entrar com Google</button>
    ${embutido ? '<p class="nota">O Google não aceita entrar por dentro de aplicativos como Instagram e Facebook. Abra este site no Chrome ou no Safari, ou use e-mail e senha.</p>' : ""}
    <form class="com-senha" data-form="senha" novalidate><h2>Ou com e-mail e senha</h2><label for="em">E-mail</label><input id="em" name="email" type="email" autocomplete="email" inputmode="email" required><label for="se">Senha</label><input id="se" name="senha" type="password" autocomplete="current-password" required aria-describedby="ds"><p class="nota" id="ds">Para conta nova, pelo menos 8 caracteres.</p>${linhaRecado()}<div class="acoes"><button class="botao" value="entrar"${d}>Entrar</button><button class="botao leve" value="criar"${d}>Criar conta</button><button class="link" value="esqueci"${d}>Esqueci a senha</button></div></form>
    <p class="nota">Ao entrar, você concorda com a <a href="#/privacidade">política de privacidade</a>.</p>`}</div>`;
}
// Atualiza a tela de conta sem apagar o que a pessoa digitou.
function redesenharConta() {
  menus(); if (rota()[0] !== "conta") return;
  const f = $("[data-form=senha]"), v = f && [f.email.value, f.senha.value], foco = document.activeElement, id = foco && foco.id, ac = foco && foco.dataset && foco.dataset.acao; desenhar(true);
  const g = $("[data-form=senha]"); if (g && v) { g.email.value = v[0]; g.senha.value = v[1]; } const x = id && document.getElementById(id) || ac && $(`[data-acao=${ac}]`, tela); if (x) x.focus({ preventScroll: true });
}
async function tentar(f, ok = "") { if (ocupado) return; ocupado = true; recado.t = ""; recado.bom = false; redesenharConta(); try { await f(); recado.t = ok; recado.bom = true; } catch (x) { recado.t = Nuvem.erro(x); } ocupado = false; redesenharConta(); }
document.addEventListener("submit", ev => {
  const f = ev.target; if (f.dataset.form !== "senha") return; ev.preventDefault(); if (!Nuvem.pronta) return;
  const email = f.email.value.trim(), senha = f.senha.value, o = ev.submitter ? ev.submitter.value : "entrar", falta = (t, c) => { recado.t = t; recado.bom = false; redesenharConta(); $("#" + c).focus(); };
  if (!/^\S+@\S+\.\S+$/.test(email)) return falta("Digite seu e-mail completo.", "em");
  if (o === "esqueci") return tentar(() => Nuvem.esqueci(email), "Se houver uma conta com este e-mail, você vai receber um link para trocar a senha. Olhe também o spam.");
  if (senha.length < (o === "criar" ? 8 : 1)) return falta(o === "criar" ? "Use uma senha com pelo menos 8 caracteres." : "Digite sua senha.", "se");
  tentar(() => o === "criar" ? Nuvem.criar(email, senha) : Nuvem.entrar(email, senha));
});
function trocarGaveta(c) { conta = c; try { if (c) localStorage.setItem("rnm:conta", JSON.stringify(c)); else localStorage.removeItem("rnm:conta"); } catch (x) {} E = carregar(); }
Nuvem.ligar({
  conta: () => conta, ler: () => E, mudou: redesenharConta,
  receber(junto) {
    const tipo = emQuestao() && rota()[1], marca = s => s ? [s.ini, s.pos, s.at && s.at.dada].join() : "", tinha = tipo && E.sessoes[tipo], s0 = marca(tinha), antes = N.texto(E);
    E = arrumar(N.juntar(N.forma(JSON.parse(N.texto(junto))), E)); if (N.texto(E) === antes) return;
    guardar(); if (dialogo.open) return menus();
    if (!tipo) { if (rota()[0] === "conta") return redesenharConta(); const y = scrollY; desenhar(true); scrollTo(0, y); }
    else if (tinha && marca(E.sessoes[tipo]) !== s0) desenhar(); else menus();
  },
  async entrou(c, aquiMesmo) {
    if (!conta || conta.uid !== c.uid) { trocarGaveta(c); if (!aquiMesmo) desenhar(); }
    const ok = await Nuvem.sincronizar(); if (!aquiMesmo || !conta) return;
    recado.t = ""; const solto = arrumar(ler(CHAVE));
    if (temProgresso(solto)) {
      const n = Object.keys(solto.resp).length;
      if (await perguntar("Juntar o progresso deste navegador?", `Antes de entrar, este navegador já tinha ${n ? plural(n, "questão respondida", "questões respondidas") : plural(Object.keys(solto.lidas).length, "aula lida", "aulas lidas")}. Se foi você, junte à sua conta.`, "Fui eu, juntar", "Não fui eu")) {
        solto.zerado = E.zerado; E = arrumar(N.juntar(E, solto)); guardar(); largar(CHAVE); Nuvem.sincronizar();
      }
    }
    avisar(ok ? "Pronto. Seu progresso está na sua conta." : "Você entrou. O progresso será enviado quando a conexão permitir."); if (rota()[0] === "conta") ir("#/"); else desenhar(true);
  },
  saiu() { if (!conta) return; trocarGaveta(null); desenhar(); }
});
function privacidade() {
  const r = window.RESPONSAVEL || {};
  return `<article class="aula"><h1>Privacidade</h1><p class="resumo">O que este site guarda, para quê e como apagar.</p>
  <h3>Sem conta</h3><p>Suas respostas ficam só no seu navegador. Ninguém mais tem acesso a elas.</p>
  <h3>Com conta</h3><p>Guardamos o necessário para você continuar de onde parou:</p><ul><li>seu e-mail e, se você entrar com o Google, o nome e o endereço da foto do seu perfil;</li><li>seu progresso: questões respondidas, revisões, aulas lidas e simulados.</li></ul><p>Se você criar uma senha, ela fica protegida pelo Firebase, e quem cuida do site não consegue vê-la.</p>
  <h3>Onde fica</h3><p>No Firebase, serviço do Google. Parte dos dados pode ficar em servidores fora do Brasil. Ao entrar ou estudar, o Google também recebe dados técnicos da conexão, como o endereço IP. As letras do site vêm do Google Fonts, que recebe o mesmo tipo de dado.</p>
  <h3>Para que usamos</h3><p>Só para fazer login e guardar seu progresso. O site não tem anúncios e não vende nem repassa seus dados para propaganda.</p>
  <h3>Seus direitos</h3><ul><li><b>Ver e levar:</b> em <a href="#/desempenho">Desempenho</a>, baixe uma cópia de todo o seu progresso.</li><li><b>Apagar:</b> em <a href="#/conta">Sua conta</a>, apague o cadastro e o progresso na hora.</li></ul>
  ${r.nome || r.contato ? `<h3>Quem responde</h3><p>${[r.nome, r.contato].filter(Boolean).map(esc).join(", ")}</p>` : ""}</article>`;
}

/* ---------- ações ---------- */
const acoes = {
  tema() { const t = temaAtual() === "escuro" ? "claro" : "escuro"; document.documentElement.dataset.tema = t; try { localStorage.setItem("rnm:tema", t); } catch (x) {} menus(); },
  revisar() { const v = vencidas(); if (v.length) comecar("revisao", "Revisão", N.embaralhar(v, agora())); else ir("#/revisao"); },
  adiantar() { comecar("revisao", "Revisão adiantada", Object.keys(E.rev).sort((a, b) => E.rev[a].t - E.rev[b].t).slice(0, 20)); },
  praticar(b) {
    const as = b.dataset.assuntos.split(","), todas = as.flatMap(a => porAssunto[a]), base = b.dataset.filtra ? filtrar(todas) : todas;
    // na aula, vêm primeiro as nunca respondidas, depois as erradas
    const peso = i => !E.resp[i] ? 0 : E.resp[i].u ? 2 : 1, ids = N.embaralhar(base, agora()); if (!b.dataset.filtra) ids.sort((x, y) => peso(x) - peso(y));
    const nome = as.length === 1 ? assunto[as[0]].nome : as.length === listaAssuntos.length ? "Todas as matérias" : assunto[as[0]].materia.nome;
    if (ids.length) comecar("pratica", nome, juntarTextos(ids.slice(0, b.dataset.filtra ? +filtro.qtd : 999)));
  },
  lida(b) { const id = b.dataset.id; if (E.lidas[id]) { delete E.lidas[id]; E.naolidas[id] = agora(); } else { delete E.naolidas[id]; E.lidas[id] = agora(); } salvar(); const y = scrollY; desenhar(true); scrollTo(0, y); $("[data-acao=lida]").focus({ preventScroll: true }); },
  responder, proxima,
  chute() { const s = E.sessoes[rota()[1]]; N.chute(E, s.fila[s.pos], agora()); s.at.chute = 1; salvar(); desenhar(true); $("[data-acao=proxima]").focus({ preventScroll: true }); },
  treino(b) { abrirSimulado(b.dataset.id, "treino"); },
  async prova(b) { if (await perguntar("Começar o simulado em modo prova?", "São 60 questões em 4 horas. O tempo corre mesmo se você fechar a página, e a correção aparece quando entregar.", "Começar")) abrirSimulado(b.dataset.id, "prova"); },
  ante() { pular(-1); }, segue() { pular(1); }, saltar(b) { const s = E.sessoes.prova; s.pos = +b.dataset.n; s.cartao = 0; salvar(); desenhar(); },
  duvida() { const s = E.sessoes.prova, id = s.fila[s.pos]; if (s.marcadas[id]) delete s.marcadas[id]; else s.marcadas[id] = 1; salvar(); redesenharProva("[data-acao=duvida]"); },
  async entregar() { const s = E.sessoes.prova, f = 60 - Object.keys(s.resp).length; if (await perguntar("Entregar a prova?", f ? `${plural(f, "questão está", "questões estão")} em branco. Na prova não há desconto por erro, então vale responder todas.` : "Você respondeu as 60 questões.", "Entregar", "Continuar respondendo") && E.sessoes.prova) encerrar("prova"); },
  google() { tentar(Nuvem.entrarGoogle); }, tentarLogin() { Nuvem.falhou = false; redesenharConta(); }, enviar() { Nuvem.sincronizar(); },
  async sair() {
    const uid = conta.uid, salvo = await Nuvem.sincronizar();
    if (!salvo && !await perguntar("Sair sem enviar?", "Suas últimas respostas ainda não foram para a internet. Se sair, elas ficam guardadas só neste aparelho e vão para a conta quando você entrar aqui de novo.", "Sair assim mesmo", "Ficar")) return;
    try { if (Nuvem.pronta) await Nuvem.sair(); else { trocarGaveta(null); desenhar(); } if (salvo) largar(CHAVE + ":" + uid); avisar("Você saiu da conta."); } catch (x) { avisar("Não consegui sair agora. Tente de novo."); }
  },
  async apagarConta() {
    const uid = conta.uid, senha = Nuvem.senha, r = await perguntar("Apagar sua conta?", `Seu cadastro e todo o progresso na internet serão apagados, em todos os aparelhos. Não dá para desfazer.${senha ? '</p><label for="sa">Digite sua senha para confirmar</label><input id="sa" type="password" autocomplete="current-password"><p>' : " O Google vai pedir para confirmar que é você."}`, "Apagar conta", "Voltar", true);
    if (!r) return; const s = $("#sa"); tentar(async () => { await Nuvem.apagar(s ? s.value : ""); largar(CHAVE + ":" + uid); avisar("Conta apagada."); });
  },
  exportar() { const a = document.createElement("a"); a.href = URL.createObjectURL(new Blob([JSON.stringify(E)], { type: "application/json" })); a.download = `recenseador-progresso-${N.chaveDia(agora())}.json`; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 5000); },
  async zerar() { if (await perguntar("Apagar todo o progresso?", `Respostas, revisão, aulas lidas e simulados feitos serão apagados ${conta ? "da sua conta, em todos os aparelhos" : "deste navegador"}. Não dá para desfazer.`, "Apagar tudo", "Voltar", true)) { E = N.novo(); E.zerado = agora(); salvar(); desenhar(); avisar("Progresso apagado."); } }
};
const pular = d => { const s = E.sessoes.prova; s.pos = Math.max(0, Math.min(59, s.pos + d)); salvar(); desenhar(); };
function redesenharProva(foco) { const y = scrollY, ab = $(".base") ? $(".base").open : 1, c = $(".cartao details").open; desenhar(true); if ($(".base")) $(".base").open = ab; $(".cartao details").open = c; scrollTo(0, y); const f = $(foco); if (f) f.focus({ preventScroll: true }); }
document.addEventListener("click", ev => { const b = ev.target.closest("[data-acao]"); if (b && !b.disabled) acoes[b.dataset.acao](b); });
tela.addEventListener("change", ev => {
  if (ev.target.name !== "alt") return; const k = +ev.target.value;
  if (rota()[1] === "prova") { const s = E.sessoes.prova; s.resp[s.fila[s.pos]] = k; salvar(); redesenharProva(`.alts input[value="${k}"]`); }
  else { escolha = k; $("[data-acao=responder]").disabled = false; }
});
document.addEventListener("keydown", ev => {
  if (!emQuestao() || dialogo.open || ev.ctrlKey || ev.metaKey || ev.altKey) return;
  const k = ev.key.toUpperCase(), i = LETRAS.indexOf(k) >= 0 && k.length === 1 ? LETRAS.indexOf(k) : "12345".indexOf(k) >= 0 && k.length === 1 ? +k - 1 : -1, alts = document.querySelectorAll(".alts input");
  if (i >= 0 && alts[i] && !alts[i].disabled) { ev.preventDefault(); alts[i].focus(); alts[i].click(); }
  else if (ev.key === "Enter" && !ev.target.closest("button, a, summary")) { ev.preventDefault(); const b = $("[data-acao=responder]:not(:disabled), [data-acao=proxima], [data-acao=segue]"); if (b) b.click(); }
});
matchMedia("(prefers-color-scheme: dark)").addEventListener("change", menus);
window.addEventListener("hashchange", () => { if (dialogo.open) dialogo.close("nao"); desenhar(); });
setInterval(menus, 60000);
desenhar();
})();
