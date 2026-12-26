/* Confere o banco inteiro:  node testes/validar.js */
const B = require("./carregar.js")();
let erros = 0; const falha = m => { erros++; console.log("ERRO  " + m); };
const limpo = s => String(s).replace(/<[^>]+>/g, "").replace(/\s+/g, " ").trim();

const assuntos = {}; B.materias.forEach(m => m.assuntos.forEach(a => assuntos[a.id] = m.id));
const q = {}, enun = {};
for (const x of B.questoes) {
  if (q[x.id]) falha("id repetido " + x.id); q[x.id] = x;
  if (!assuntos[x.assunto]) falha(x.id + ": assunto inexistente " + x.assunto);
  if (x.alternativas.length !== 5) falha(x.id + ": não tem 5 alternativas");
  if (new Set(x.alternativas.map(a => limpo(a).toLowerCase())).size !== 5 && !x.alternativas.some(a => /<[bu]>/.test(a))) falha(x.id + ": alternativas iguais");
  if (!(x.certa >= 0 && x.certa < 5)) falha(x.id + ": gabarito inválido");
  if (!limpo(x.explicacao || "")) falha(x.id + ": sem explicação");
  if (/\b(alternativa|letra|opção) ["“]?[A-E]\b/.test(limpo(x.explicacao))) falha(x.id + ": explicação cita letra (elas são embaralhadas)");
  if (x.texto && !B.textos[x.texto]) falha(x.id + ": texto inexistente");
  const e = limpo(x.enunciado) + (x.extra || "") + x.alternativas.join(); if (enun[e]) falha(x.id + " repete " + enun[e]); enun[e] = x.id;
}
for (const a in assuntos) {
  if (!B.aulas[a]) falha("sem aula: " + a);
  if (!B.questoes.some(x => x.assunto === a)) falha("sem questão: " + a);
}
// HTML das aulas e questões com tags equilibradas
const html = [...Object.entries(B.aulas).map(([k, a]) => [k, a.corpo]), ...B.questoes.map(x => [x.id, x.enunciado + (x.extra || "") + x.alternativas.join("") + x.explicacao]), ...Object.entries(B.textos).map(([k, t]) => [k, t.corpo])];
for (const [k, h] of html) {
  const pilha = [];
  for (const [, f, t, auto] of h.matchAll(/<(\/?)([a-zA-Z][a-zA-Z0-9]*)[^>]*?(\/?)>/g)) {
    if (auto || t === "br") continue;
    if (!f) pilha.push(t); else if (pilha.pop() !== t) { falha(k + ": tag </" + t + "> fora de lugar"); break; }
  }
  if (pilha.length) falha(k + ": tag aberta <" + pilha.join("><") + ">");
}
// Simulados
const usados = {};
for (const s of B.simulados) {
  const c = {}; s.ids.forEach(i => { if (!q[i]) falha(s.id + ": questão inexistente " + i); else c[assuntos[q[i].assunto]] = (c[assuntos[q[i].assunto]] || 0) + 1;
    if (usados[i]) falha(i + " está em dois simulados"); usados[i] = s.id; });
  B.materias.forEach(m => { if (c[m.id] !== m.qtd) falha(s.id + ": " + m.id + " tem " + c[m.id]); });
}

// Contas de Matemática refeitas aqui, sem olhar o gabarito
const mdc = (a, b) => b ? mdc(b, a % b) : a, mmc = (a, b) => a * b / mdc(a, b);
const h = min => { const m = min % 60; return Math.floor(min / 60) + "h" + (m ? String(m).padStart(2, "0") + "min" : ""); };
const br = (n, d) => n.toLocaleString("pt-BR", d ? { minimumFractionDigits: d, maximumFractionDigits: d } : { maximumFractionDigits: 6 });
const acha = (f, ate = 9999) => { for (let i = 1; i <= ate; i++) if (f(i)) return i; };
const tab = id => [...q[id].extra.matchAll(/<tr>(.*?)<\/tr>/g)].slice(1).map(l => [...l[1].matchAll(/<t[hd][^>]*>(.*?)<\/t[hd]>/g)].map((c, i) => i ? +c[1].replace(/\./g, "").replace(",", ".") : c[1]));
const bar = id => [...q[id].extra.matchAll(/<b>([\d.]+)<\/b>/g)].map(m => +m[1].replace(/\./g, ""));
const soma = v => v.reduce((a, b) => a + b, 0);
const melhor = (l, f) => l.reduce((a, b) => f(b) > f(a) ? b : a)[0];
const [t63, g65, t67, t68, g69] = [tab("M063"), bar("M065"), tab("M067"), tab("M068"), bar("M069")];
const suinos = t67.find(l => /su[ií]no/i.test(l[0]))[1], total67 = soma(t67.filter(l => !/total/i.test(l[0])).map(l => l[1]));
const conta = {
  M001: h(360 + mmc(20, 30)), M002: mdc(84, 126), M003: h(600 + mmc(mmc(4, 6), 9)), M004: 1728 / 36, M005: acha(i => (517 + i) % 9 === 0),
  M006: Math.ceil(156 / 14), M007: 25 * 18 - 137, M008: 48 - 6 * (9 - 4) + 12 / 3, M009: (96 + 144) / mdc(96, 144), M010: 38 + 76 + 76 - 15,
  M011: -3 + 14 - 9, M012: (-4) * (-3) + (-10) / 2, M013: (8 - 3 - 2) + "/8", M014: 600 * 3 / 5 * 2 / 3, M015: br(2.5 + .75 - 1.2), M016: 1.5 / .25,
  M018: "R$ " + br(-86.4 + 250 - 13.6, 2), M019: 540 / .75, M020: br(.75 * 2.5), M021: 12 / 3 * 8, M022: 4 * 9 / 6, M023: br(2400 * .65),
  M024: br((184 - 160) / 160 * 100) + "%", M025: "diminuiu " + br(Math.round((1 - 1.1 * .9) * 100)) + "%", M026: "R$ " + br(7200 / 9 * 5, 2), M027: 42 / 7 * 3,
  M028: 72 * 5 / 40, M029: "R$ " + br(56 / .8, 2), M030: 68 / 80 * 100 + "%", M031: 130 * (1 / 20) / (1 / 20 + 1 / 45), M032: 6 * 15 / 18, M033: 150 * .6 * .7,
  M034: 207 * 12 / 138, M035: 240 * 3 / 5, M036: 900 / 2 / 3, M037: (500 - 420) / 500 * 100 + "%", M038: acha(x => 5 * x - 8 === 2 * x + 13), M039: 96 / 4 * 3,
  M040: 141 / 3 + 1, M041: "R$ " + br((185 - 35) / 2, 2), M042: (330 - 80) / 2.5, M043: acha(x => x / 2 + 9 === x - 6), M044: acha(x => 46 + x === 2 * (16 + x)),
  M045: acha(m => 2 * m + 4 * (25 - m) === 78), M046: br(7.5 * 1e4), M047: br(2400 + 650 + 300), M048: br(2.8 * 1000), M049: h(525 + 155), M050: 3600 / 60,
  M051: .45 * 100, M052: Math.floor(225 / 60) + " horas e " + 225 % 60, M053: br(3200 / 1000), M054: 750 / 15, M055: br(2 * (120 + 85) * 4), M056: 18 * 10 / 2,
  M057: br(8 * 1000), M058: 2 * (20 + 600 / 20), M059: (40 / 4) ** 2, M060: br(4 * 3 * 1.5 * 2 / 3 * 1000), M061: br(50 * 30 - 100), M062: "quatro",
  M063: soma(t63.map(l => l[1])) - soma(t63.map(l => l[2])), M064: melhor(t63, l => -l[2] / l[1]).replace(/.* /, ""), M065: soma(g65) / g65.length,
  M066: Math.max(...g65.slice(1).map((v, i) => v - g65[i])), M067: suinos / total67 * 100 + "%", M068: melhor(t68, l => l[2] / l[1]), M069: g69.filter(v => v > soma(g69) / g69.length).length,
  M070: br(6 * 250 / 1000), M071: 8, M072: "1:" + br(200 * 100 / 4)
};
let ok = 0;
for (const [id, v] of Object.entries(conta)) {
  const g = limpo(q[id].alternativas[0]).replace(/\.$/, ""), e = String(typeof v === "number" ? br(Math.round(v * 1e6) / 1e6) : v).replace("-", "−");
  if (g === e || g.startsWith(e + " ") || g.replace(/^Sítio /, "") === e) ok++; else falha(`${id}: conta deu "${e}", gabarito diz "${g}"`);
}
const por = {}; B.questoes.forEach(x => por[assuntos[x.assunto]] = (por[assuntos[x.assunto]] || 0) + 1);
console.log(`${B.questoes.length} questões`, por, `| ${Object.keys(B.aulas).length} aulas | ${B.simulados.length} simulados | ${ok} contas refeitas`);
console.log(erros ? erros + " erro(s)" : "Tudo certo."); process.exitCode = erros ? 1 : 0;
