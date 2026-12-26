/* Regras do estudo, sem nada de tela: repetição dos erros, ordem das alternativas, notas. */
(function () {
  const DIA = 864e5, MIN = 6e4;
  const PROVA = new Date(2027, 0, 31, 13, 0);
  const CAIXAS = [0, 1, 3, 7, 15];      // dias até a próxima vez, por caixa
  const ESPERA = 10 * MIN;              // caixa 0: volta em 10 minutos
  const RETORNO = 7;                    // na mesma sessão, volta depois de 7 questões
  const MINIMO = 3;                     // se restam menos que isso, fica para a revisão

  const novo = () => ({ v: 1, resp: {}, rev: {}, lidas: {}, naolidas: {}, sims: [], sessoes: {}, fechadas: {}, dias: {}, zerado: 0 });
  const meiaNoite = t => { const d = new Date(t); d.setHours(0, 0, 0, 0); return d; };
  const chaveDia = t => { const d = new Date(t); return d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0"); };

  function vencimento(caixa, agora) {
    if (!caixa) return agora + ESPERA;
    const d = meiaNoite(agora); d.setDate(d.getDate() + CAIXAS[caixa]);
    // Antes da prova, ninguém pode ter revisão marcada para depois dela: o limite é a véspera.
    const vespera = meiaNoite(PROVA); vespera.setDate(vespera.getDate() - 1);
    const amanha = meiaNoite(agora); amanha.setDate(amanha.getDate() + 1);
    if (agora < +vespera && d > vespera) return Math.max(+vespera, +amanha);
    return +d;
  }

  function registrar(e, id, certo, agora) {
    const r = e.resp[id] || (e.resp[id] = { n: 0, a: 0, u: 0 });
    r.n++; r.u = certo ? 1 : 0; r.t = agora; if (certo) r.a++;
    const dia = e.dias[chaveDia(agora)] || (e.dias[chaveDia(agora)] = {}), ap = window.Nucleo.aparelho; dia[ap] = (dia[ap] || 0) + 1;
    const v = e.rev[id];
    if (!certo) e.rev[id] = { c: 0, t: vencimento(0, agora), e: (v ? v.e : 0) + 1 };
    else if (v && (v.c === 0 || v.t <= agora)) {
      if (v.c + 1 >= CAIXAS.length) delete e.rev[id];       // passou por todas as caixas: aprendida
      else { v.c++; v.t = vencimento(v.c, agora); }
    }
  }
  // Acertou sem ter certeza: entra na revisão a partir de amanhã.
  function chute(e, id, agora) { const v = e.rev[id]; if (e.resp[id]) e.resp[id].t = agora; e.rev[id] = { c: 1, t: vencimento(1, agora), e: v ? v.e : 0 }; }

  const vencidas = (e, agora) => Object.keys(e.rev).filter(i => e.rev[i].t <= agora).sort((a, b) => e.rev[a].t - e.rev[b].t);

  // Depois de um erro, recoloca a questão mais à frente na fila. Devolve em quantas questões ela volta (0 = só na revisão).
  function devolver(sessao, id) {
    const restam = sessao.fila.length - sessao.pos - 1;
    if (restam < MINIMO) return 0;
    const onde = Math.min(sessao.pos + 1 + RETORNO, sessao.fila.length);
    sessao.fila.splice(onde, 0, id);
    return onde - sessao.pos;
  }

  function acaso(texto) {               // sorteio repetível a partir de um texto
    let h = 2166136261; for (const c of String(texto)) { h ^= c.codePointAt(0); h = Math.imul(h, 16777619); }
    return () => { h += 0x6D2B79F5; let t = Math.imul(h ^ h >>> 15, 1 | h); t ^= t + Math.imul(t ^ t >>> 7, 61 | t); return ((t ^ t >>> 14) >>> 0) / 4294967296; };
  }
  function embaralhar(lista, semente) {
    const r = acaso(semente), v = lista.slice();
    for (let i = v.length - 1; i > 0; i--) { const j = Math.floor(r() * (i + 1)); [v[i], v[j]] = [v[j], v[i]]; }
    return v;
  }

  const limpo = s => s.replace(/<[^>]+>/g, "").trim().replace(/\.$/, "");
  function valor(s) {                   // [número, unidade] ou nada
    let m = s.match(/^(\d+)\s*h(?:oras?)?(?:\s*(?:e\s*)?(\d+)\s*min(?:utos)?)?$/); if (m) return [+m[1] * 60 + +(m[2] || 0), "h"];
    m = s.match(/^(\d+)\/(\d+)$/); if (m) return [m[1] / m[2], "fração"];
    m = s.match(/^1:([\d.]+)$/); if (m) return [+m[1].replace(/\./g, ""), "escala"];
    m = s.match(/^([−-]?)(?:R\$ )?([−-]?)(\d[\d.]*(?:,\d+)?)([^\d]*)$/); if (!m) return;
    const n = +m[3].replace(/\./g, "").replace(",", ".");
    return [(m[1] || m[2]) ? -n : n, m[4].trim()];
  }
  const romanos = s => { const m = s.match(/^(?:Apenas )?((?:[IV]+)(?:(?:, | e )(?:[IV]+))*)(?:, apenas)?$/); return m && m[1].split(/, | e /).map(x => ["I", "II", "III", "IV", "V"].indexOf(x)); };

  // Ordem de exibição das alternativas. Números em ordem crescente, "I e II" na ordem de sempre; o resto, embaralhado.
  function ordem(q, semente) {
    const t = q.alternativas.map(limpo), ix = [0, 1, 2, 3, 4];
    if (q.fixa && (!semente || semente === "fixa")) return ix;
    const v = t.map(valor);
    if (v.every(Boolean) && v.every(x => x[1] === v[0][1])) return ix.sort((a, b) => v[a][0] - v[b][0]);
    const r = t.map(romanos);
    if (r.every(Boolean)) return ix.sort((a, b) => r[a].length - r[b].length || r[a].join("").localeCompare(r[b].join("")));
    if (t.every(x => /^[A-E](,|$)/.test(x))) return ix.sort((a, b) => t[a].localeCompare(t[b]));
    const o = embaralhar(ix, q.id + ":" + (semente || 0));
    // Na volta, a certa nunca fica na mesma letra da vez anterior.
    if (semente > 0 && o.indexOf(q.certa) === ordem(q, semente - 1).indexOf(q.certa)) o.push(o.shift());
    return o;
  }

  // Aprovação pelo edital: ao menos 18 dos 60 pontos e ao menos 1 em cada matéria.
  function nota(materias, ids, certas, materiaDe) {
    const por = materias.map(m => ({ id: m.id, nome: m.nome, total: ids.filter(i => materiaDe(i) === m.id).length, certas: ids.filter(i => materiaDe(i) === m.id && certas(i)).length }));
    const total = por.reduce((s, m) => s + m.certas, 0);
    return { por, total, de: ids.length, minimo: total >= ids.length * 0.3 && por.every(m => m.certas >= 1) };
  }

  const diasAte = agora => Math.round((meiaNoite(PROVA) - meiaNoite(agora)) / DIA);
  const nivel = f => f <= 0 ? 0 : f < .25 ? 1 : f < .5 ? 2 : f < .8 ? 3 : 4;

  /* ---------- juntar o progresso de dois aparelhos ----------
     Não importa a ordem nem quantas vezes se junte: o resultado é sempre o mesmo. */
  const objeto = x => x && typeof x === "object" && !Array.isArray(x) ? x : {};
  function forma(d) {                   // garante o formato, inclusive de cópias antigas
    const e = Object.assign(novo(), objeto(d));
    for (const k of ["resp", "rev", "lidas", "naolidas", "sessoes", "fechadas", "dias"]) e[k] = Object.assign({}, objeto(e[k]));
    for (const k of ["resp", "rev", "sessoes"]) for (const i in e[k]) if (!e[k][i] || typeof e[k][i] !== "object") delete e[k][i];
    for (const d in e.dias) if (typeof e.dias[d] === "number") e.dias[d] = { antigo: e.dias[d] }; else e.dias[d] = objeto(e.dias[d]);
    e.sims = Array.isArray(e.sims) ? e.sims.filter(s => s && s.resp && Array.isArray(s.ids)) : []; e.zerado = +e.zerado || 0; e.v = 1;
    return e;
  }
  const noDia = (e, chave) => Object.values(e.dias[chave] || {}).reduce((s, n) => s + n, 0);
  const inicio = s => s.t - (s.dur || 0), qtd = o => Object.keys(o || {}).length;
  // Texto sempre igual para o mesmo conteúdo, qualquer que seja a ordem das chaves.
  const texto = x => JSON.stringify(x, (k, v) => v && typeof v === "object" && !Array.isArray(v) ? Object.keys(v).sort().reduce((o, c) => (o[c] = v[c], o), {}) : v);
  const vence = (a, b, ...regras) => { for (const f of regras) { const d = (f(a) || 0) - (f(b) || 0); if (d) return d > 0; } return texto(a) >= texto(b); };

  function depoisDe(e, z) {             // "Apagar tudo" em um aparelho vale para o que veio antes, nos outros
    if (e.zerado >= z) return e;
    const f = forma(e), corte = chaveDia(z);
    for (const i in f.resp) if (!(f.resp[i].t > z)) { delete f.resp[i]; delete f.rev[i]; }
    for (const k of ["lidas", "naolidas"]) for (const i in f[k]) if (!(f[k][i] > z)) delete f[k][i];
    for (const i in f.sessoes) if (!(f.sessoes[i].ini > z)) delete f.sessoes[i];
    for (const d in f.dias) if (d <= corte) delete f.dias[d];
    f.sims = f.sims.filter(s => inicio(s) > z);
    return f;
  }
  function juntar(x, y) {
    const z = Math.max(x.zerado || 0, y.zerado || 0), a = depoisDe(x, z), b = depoisDe(y, z), r = novo(); r.zerado = z;
    const todas = k => new Set([...Object.keys(a[k]), ...Object.keys(b[k])]);
    // Questões: vale a resposta mais recente, e a revisão acompanha.
    for (const i of todas("resp")) {
      const p = a.resp[i] && { r: a.resp[i], v: a.rev[i] }, q = b.resp[i] && { r: b.resp[i], v: b.rev[i] };
      const g = !q || p && vence(p, q, o => o.r.t, o => o.r.n, o => o.v && o.v.t) ? p : q;
      r.resp[i] = Object.assign({}, g.r, { n: Math.max(p ? p.r.n : 0, q ? q.r.n : 0), a: Math.max(p ? p.r.a : 0, q ? q.r.a : 0) });
      if (g.v) r.rev[i] = Object.assign({}, g.v);
    }
    // Aulas: vale o último toque em "marcar" ou "desmarcar".
    for (const i of new Set([...todas("lidas"), ...todas("naolidas")])) {
      const l = Math.max(a.lidas[i] || 0, b.lidas[i] || 0), n = Math.max(a.naolidas[i] || 0, b.naolidas[i] || 0);
      if (l > n) r.lidas[i] = l; else r.naolidas[i] = n;
    }
    // Respostas por dia: cada aparelho tem a própria conta, para somar sem repetir.
    for (const d of todas("dias")) { const o = r.dias[d] = {}; for (const e of [a, b]) for (const k in e.dias[d] || {}) o[k] = Math.max(o[k] || 0, e.dias[d][k]); }
    for (const k of todas("fechadas")) r.fechadas[k] = Math.max(a.fechadas[k] || 0, b.fechadas[k] || 0);
    // Simulados feitos: todos, sem repetir o mesmo.
    const sims = {};
    for (const s of [...a.sims, ...b.sims]) { const c = s.id + ":" + inicio(s); if (!sims[c] || vence(s, sims[c], o => qtd(o.resp), o => -o.t)) sims[c] = s; }
    r.sims = Object.values(sims).sort((m, n) => m.t - n.t || (texto(m) < texto(n) ? -1 : 1)).slice(-40);
    // Sessões em andamento: some a que já foi encerrada; na mesma sessão, vale a mais adiantada.
    for (const k of todas("sessoes")) {
      const [p, q] = [a.sessoes[k], b.sessoes[k]].map(s => s && s.ini > (r.fechadas[k] || 0) ? s : null); if (!p && !q) continue;
      if (!p || !q) { r.sessoes[k] = p || q; continue; }
      const mesma = p.ini === q.ini, prova = k === "prova", g = (mesma && !prova ? vence(p, q, s => s.pos, s => qtd(s.resp), s => s.m) : vence(p, q, s => s.m || s.ini, s => s.ini)) ? p : q, o = g === p ? q : p;
      r.sessoes[k] = mesma && prova ? Object.assign({}, g, { resp: Object.assign({}, o.resp, g.resp) }) : g;
    }
    return r;
  }

  window.Nucleo = { aparelho: "este", forma, juntar, texto, noDia, PROVA, CAIXAS, novo, registrar, chute, vencidas, devolver, embaralhar, ordem, nota, diasAte, nivel, chaveDia, vencimento, limpo };
})();
