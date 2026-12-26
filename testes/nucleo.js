/* Testa a repetição dos erros e a ordem das alternativas:  node testes/nucleo.js */
const assert = require("assert"), fs = require("fs"), path = require("path");
const B = require("./carregar.js")();
require("vm").runInThisContext(fs.readFileSync(path.join(__dirname, "../js/nucleo.js"), "utf8"));
const N = global.Nucleo, D = 864e5, dia = (a, m, d, h = 10) => +new Date(a, m - 1, d, h);
let t = dia(2026, 12, 26), e = N.novo();

N.registrar(e, "x", true, t); assert(!e.rev.x, "acerto de primeira não entra na revisão");
N.registrar(e, "y", false, t); assert.strictEqual(N.vencidas(e, t).length, 0, "não volta no mesmo momento");
assert.deepStrictEqual(N.vencidas(e, t + 10 * 6e4), ["y"], "volta em 10 minutos");
const datas = [];
for (let i = 0; i < 6 && e.rev.y; i++) { t = Math.max(t, e.rev.y.t) + 36e5; N.registrar(e, "y", true, t); if (e.rev.y) datas.push(N.chaveDia(e.rev.y.t)); }
assert.deepStrictEqual(datas, ["2026-12-27", "2026-12-30", "2027-01-06", "2027-01-21"]); assert(!e.rev.y, "sai depois da última caixa");
N.registrar(e, "z", false, t); N.registrar(e, "z", true, t); N.registrar(e, "z", false, t); assert.strictEqual(e.rev.z.c, 0, "errou de novo: volta ao começo"); assert.strictEqual(e.rev.z.e, 2);
e.rev.w = { c: 3, t: dia(2027, 1, 25), e: 1 }; N.registrar(e, "w", true, dia(2027, 1, 25)); assert.strictEqual(N.chaveDia(e.rev.w.t), "2027-01-30", "nunca passa da véspera da prova");
e.rev.k = { c: 2, t: dia(2027, 1, 20), e: 1 }; N.registrar(e, "k", true, dia(2027, 1, 10)); assert.strictEqual(e.rev.k.c, 2, "acerto antes da hora não adianta a caixa");
N.chute(e, "x", dia(2026, 12, 26)); assert.strictEqual(N.chaveDia(e.rev.x.t), "2026-12-27");

const s = { fila: [..."abcdefghijkl"], pos: 0 }; assert.strictEqual(N.devolver(s, "a"), 8); assert.strictEqual(s.fila[8], "a");
const c = { fila: ["a", "b"], pos: 0 }; assert.strictEqual(N.devolver(c, "a"), 0, "fila curta: fica para a revisão");

const pos = [0, 0, 0, 0, 0]; let mudam = 0, ined = 0;
for (const q of B.questoes) {
  const o = N.ordem(q, 0), p = N.ordem(q, 1);
  assert.deepStrictEqual([...o].sort(), [0, 1, 2, 3, 4]); assert.deepStrictEqual(o, N.ordem(q, 0));
  if (q.fixa) assert.deepStrictEqual(o, [0, 1, 2, 3, 4]); else { pos[o.indexOf(0)]++; ined++; if (o.join() !== p.join()) mudam++; }
}
console.log("gabaritos por posição A–E nas inéditas:", pos.join(" "), "| mudam de ordem na revisão:", mudam, "de", ined);
const lista = id => { const q = B.questoes.find(x => x.id === id); return N.ordem(q, 3).map(i => N.limpo(q.alternativas[i])).join(" ; "); };
for (const id of ["M001", "M011", "M013", "M022", "M064", "M072", "B51", "B10"].filter(i => B.questoes.some(q => q.id === i))) console.log(id, lista(id));
const livre = B.questoes.find(q => q.id === "P001"); for (let i = 1; i < 30; i++) assert.notStrictEqual(N.ordem(livre, i).indexOf(0), N.ordem(livre, i - 1).indexOf(0), "a letra muda a cada volta");
console.log("Núcleo certo.");
