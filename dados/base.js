/* Estrutura do edital: matérias e assuntos (Anexo III do Edital 3/2026). */
window.BANCO = { materias: [], textos: {}, questoes: [], aulas: {}, simulados: [] };

BANCO.materias = [
  { id: "lp", nome: "Língua Portuguesa", curto: "Português", qtd: 15, assuntos: [
    { id: "lp-texto", nome: "Compreensão de texto" },
    { id: "lp-sentido", nome: "Significação das palavras" },
    { id: "lp-pontuacao", nome: "Pontuação e sequência lógica" },
    { id: "lp-ortografia", nome: "Ortografia e acentuação" },
    { id: "lp-classes", nome: "Classes das palavras" },
    { id: "lp-concordancia", nome: "Concordância" },
    { id: "lp-regencia", nome: "Regência e crase" },
    { id: "lp-verbos", nome: "Verbos e vozes" },
    { id: "lp-pronomes", nome: "Emprego dos pronomes" }
  ]},
  { id: "mat", nome: "Matemática", curto: "Matemática", qtd: 15, assuntos: [
    { id: "m-naturais", nome: "Naturais, múltiplos e divisores" },
    { id: "m-racionais", nome: "Inteiros e racionais" },
    { id: "m-proporcao", nome: "Proporção, regra de três e porcentagem" },
    { id: "m-equacao", nome: "Equações do 1º grau" },
    { id: "m-medidas", nome: "Medidas e conversões" },
    { id: "m-areas", nome: "Áreas, perímetros e volumes" },
    { id: "m-tabelas", nome: "Tabelas e gráficos" },
    { id: "m-mapas", nome: "Mapas, croquis e escalas" }
  ]},
  { id: "ct", nome: "Conhecimentos Técnicos", curto: "Técnicos", qtd: 30, assuntos: [
    { id: "ct-ibge", nome: "O IBGE" },
    { id: "ct-censo", nome: "O Censo Agropecuário e o 12º Censo" },
    { id: "ct-estrutura", nome: "Estrutura censitária e funções" },
    { id: "ct-instrumentos", nome: "Instrumentos de trabalho" },
    { id: "ct-navegacao", nome: "Navegação em campo" },
    { id: "ct-divisao", nome: "Divisão territorial e geocódigo" },
    { id: "ct-setores", nome: "Situação e tipos de setor" },
    { id: "ct-pct", nome: "Povos tradicionais e AIO" },
    { id: "ct-endereco", nome: "Endereço (CNEFE)" },
    { id: "ct-coordenadas", nome: "Coordenadas geográficas" },
    { id: "ct-estabelecimento", nome: "Estabelecimento agropecuário" },
    { id: "ct-semarea", nome: "Produtores sem área" },
    { id: "ct-especiais", nome: "Situações especiais" }
  ]}
];

/* Atalhos para escrever o banco.
   Q(id, assunto, enunciado, alternativas, explicação, extras)
   A PRIMEIRA alternativa é sempre a correta: o site embaralha na hora de exibir. */
window.Q = function (id, assunto, enunciado, alternativas, explicacao, extras) {
  BANCO.questoes.push(Object.assign({ id, assunto, enunciado, alternativas, certa: 0, explicacao }, extras || {}));
};
window.TABELA = function (linhas) {
  const [cab, ...corpo] = linhas;
  return '<div class="rolagem"><table><thead><tr>' + cab.map(c => `<th scope="col">${c}</th>`).join("") + "</tr></thead><tbody>" +
    corpo.map(l => "<tr>" + l.map((c, i) => i ? `<td>${c}</td>` : `<th scope="row">${c}</th>`).join("") + "</tr>").join("") + "</tbody></table></div>";
};
window.BARRAS = function (titulo, pares) {
  const max = Math.max(...pares.map(p => p[1]));
  return `<figure class="barras"><figcaption>${titulo}</figcaption>` + pares.map(([n, v]) =>
    `<div class="barra"><span>${n}</span><i style="width:${(v / max * 100).toFixed(1)}%"></i><b>${v.toLocaleString("pt-BR")}</b></div>`).join("") + "</figure>";
};
