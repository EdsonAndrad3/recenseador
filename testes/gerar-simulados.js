/* Monta dados/simulados.js: 5 simulados fixos de 60 questões (15 + 15 + 30), sem repetir questão.
   Rode só quando acrescentar questões novas:  node testes/gerar-simulados.js */
const fs = require("fs"), path = require("path");
const B = require("./carregar.js")(false);
const N = 5, sims = Array.from({ length: N }, () => ({ lp: [], mat: [], ct: [] }));
const grupos = [["M063", "M064"], ["M065", "M066"], ["M073", "M074"]];
const parDe = id => grupos.find(g => g.includes(id));
for (const m of B.materias) {
  let vez = 0;
  const cabe = (i, n) => sims[i][m.id].length + n <= m.qtd;
  const por = ids => { while (!cabe(vez % N, ids.length)) vez++; sims[vez % N][m.id].push(...ids); vez++; };
  // Textos de Português: um por simulado, com as questões juntas
  for (const t of Object.keys(B.textos)) {
    const ids = B.questoes.filter(q => q.texto === t).map(q => q.id);
    if (m.id === "lp" && ids.length) por(ids);
  }
  if (m.id === "mat") grupos.forEach(por);
  for (const a of m.assuntos)
    for (const q of B.questoes.filter(q => q.assunto === a.id && !q.texto && !parDe(q.id))) por([q.id]);
}
const ordem = B.materias.flatMap(m => m.assuntos.map(a => a.id));
const q = Object.fromEntries(B.questoes.map(x => [x.id, x]));
const saida = sims.map((s, i) => ({ id: "n" + (i + 1), nome: "Simulado " + (i + 1), sobre: "Questões inéditas",
  ids: ["lp", "mat", "ct"].flatMap(k => s[k].sort((a, b) => ordem.indexOf(q[a].assunto) - ordem.indexOf(q[b].assunto) || a.localeCompare(b))) }));
fs.writeFileSync(path.join(__dirname, "../dados/simulados.js"),
  "/* Gerado por testes/gerar-simulados.js. Cada simulado tem 15 Português, 15 Matemática e 30 Técnicos. */\n" +
  saida.map(s => "BANCO.simulados.push(" + JSON.stringify(s) + ");").join("\n") + "\n");
console.log(saida.map(s => s.nome + ": " + s.ids.length).join("\n"));
