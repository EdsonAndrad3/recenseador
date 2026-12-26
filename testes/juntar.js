/* Testa a união do progresso de dois aparelhos:  node testes/juntar.js */
const assert = require("assert"), fs = require("fs"), path = require("path");
global.window = global;
require("vm").runInThisContext(fs.readFileSync(path.join(__dirname, "../js/nucleo.js"), "utf8"));
const N = global.Nucleo, T = +new Date(2026, 11, 26, 10), H = 36e5, copia = e => JSON.parse(JSON.stringify(e)), dia = N.chaveDia(T);
const igual = (a, b, m) => assert.strictEqual(N.texto(a), N.texto(b), m);
const faz = (ap, e, f) => { N.aparelho = ap; f(e); return e; };

// Mesma origem, dois aparelhos estudando separados
const base = faz("cel", N.novo(), e => { N.registrar(e, "q1", false, T); N.registrar(e, "q2", true, T); e.lidas.a1 = T; e.lidas.a2 = T; });
const cel = faz("cel", copia(base), e => { N.registrar(e, "q1", true, T + H); N.registrar(e, "q3", false, T + H); });
const pc = faz("pc", copia(base), e => { N.registrar(e, "q2", false, T + 2 * H); N.registrar(e, "q4", true, T + 2 * H); delete e.lidas.a1; e.naolidas.a1 = T + H; });
const j = N.juntar(cel, pc);
assert.deepStrictEqual(Object.keys(j.resp).sort(), ["q1", "q2", "q3", "q4"]);
assert.strictEqual(j.rev.q1.c, 1, "vale o acerto mais recente"); assert.strictEqual(j.rev.q2.c, 0, "vale o erro mais recente");
assert(!j.lidas.a1 && j.lidas.a2, "aula desmarcada não volta"); assert.strictEqual(N.noDia(j, dia), 6, "2 + 2 + 2 respostas, sem repetir as do começo");
igual(N.juntar(j, cel), j, "juntar de novo não muda nada"); igual(N.juntar(pc, cel), j, "a ordem não importa");

// Questão já aprendida em um aparelho não volta por causa de dado velho do outro
const velho = copia(j), apr = copia(j); apr.rev.q1 = { c: 4, t: T + 3 * H, e: 1 }; N.registrar(apr, "q1", true, T + 4 * H); assert(!apr.rev.q1);
assert(!N.juntar(velho, apr).rev.q1); const ch = copia(j); N.chute(ch, "q4", T + 5 * H); assert(N.juntar(j, ch).rev.q4, "chute também é levado");

// Sessões
const s = (ini, pos, x) => Object.assign({ titulo: "S", fila: ["q1", "q2", "q3"], pos, resp: {}, ini, m: ini + pos }, x);
let a = N.novo(), b = N.novo(); a.sessoes.pratica = s(T, 2); b.sessoes.pratica = s(T, 1, { m: T + 9 * H }); assert.strictEqual(N.juntar(a, b).sessoes.pratica.pos, 2, "vale a mais adiantada");
delete a.sessoes.pratica; a.fechadas.pratica = T + H; assert(!N.juntar(a, b).sessoes.pratica, "sessão encerrada não ressuscita");
a = N.novo(); b = N.novo(); a.sessoes.prova = s(T, 5, { resp: { q1: 1, q2: 2 }, m: T + 1 }); b.sessoes.prova = s(T, 6, { resp: { q2: 3, q3: 0 }, m: T + 2 });
assert.deepStrictEqual(N.juntar(a, b).sessoes.prova.resp, { q1: 1, q2: 3, q3: 0 }, "prova soma as respostas dos dois");

// Simulado entregue pelo relógio nos dois aparelhos conta uma vez só
const sim = (t, dur, resp) => ({ id: "n1", nome: "S1", t, dur, ids: ["q1"], resp, certas: 0 });
a = N.novo(); b = N.novo(); a.sims = [sim(T + H, H, { q1: 0 })]; b.sims = [sim(T + 2 * H, 2 * H, {}), sim(T + 9 * H, H, {})]; assert.strictEqual(N.juntar(a, b).sims.length, 2);

// Apagar tudo vale para o passado, e não para o que veio depois
const z = N.novo(); z.zerado = T + 1.5 * H; const jz = N.juntar(j, z); assert.deepStrictEqual(Object.keys(jz.resp).sort(), ["q2", "q4"]); igual(N.juntar(jz, j), jz, "dado velho não volta depois de apagado");

// Cópia antiga (respostas por dia como número)
assert.strictEqual(N.noDia(N.forma({ v: 1, resp: {}, dias: { [dia]: 7 } }), dia), 7); N.forma(null); N.forma({ resp: [], rev: { a: null }, sims: 3 });

// 3.000 histórias ao acaso: a ordem e a repetição nunca mudam o resultado, e nenhuma questão some
let r = 7; const sorte = n => (r = r * 48271 % 2147483647) % n;
const historia = (ap, e) => faz(ap, copia(e), e => { for (let i = sorte(12); i--;) { const t = T + sorte(200) * H / 4, q = "q" + sorte(6); [() => N.registrar(e, q, !!sorte(2), t), () => e.resp[q] && N.chute(e, q, t), () => { delete e.naolidas[q]; e.lidas[q] = t; }, () => { delete e.lidas[q]; e.naolidas[q] = t; }, () => { e.sessoes.pratica = s(T + sorte(5) * H, sorte(3)); }, () => { delete e.sessoes.pratica; e.fechadas.pratica = t; }, () => e.sims.push(sim(t, H, {})), () => { if (!sorte(4)) { Object.assign(e, N.novo()); e.zerado = t; } }][sorte(8)](); } });
for (let i = 0; i < 3000; i++) {
  const o = historia("o", N.novo()), x = historia("x", o), y = historia("y", o), w = historia("w", o), xy = N.juntar(x, y);
  igual(xy, N.juntar(y, x), "ordem"); igual(N.juntar(xy, x), xy, "repetição"); igual(N.juntar(x, x), N.juntar(x, N.juntar(x, x)));
  // Depois de um "apagar tudo", só a contagem de tentativas (n, a) pode depender da ordem; o resto, nunca.
  const zerou = x.zerado || y.zerado || w.zerado, sem = e => { if (zerou) for (const q in e.resp) { delete e.resp[q].n; delete e.resp[q].a; } return e; };
  igual(sem(N.juntar(xy, w)), sem(N.juntar(x, N.juntar(y, w))), "três aparelhos " + i);
  if (!x.zerado && !y.zerado) for (const e of [x, y]) for (const q in e.resp) assert(xy.resp[q] && xy.resp[q].n >= e.resp[q].n);
}
console.log("União de aparelhos certa.");
