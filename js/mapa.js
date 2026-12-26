/* O mapa do setor: cada talhão é um assunto do edital. O tamanho de cada região segue o peso na prova
   (Técnicos vale metade), e a cor do talhão mostra quanto do assunto a pessoa já domina. */
(function () {
  const nomes = { "lp-texto": "Texto", "lp-sentido": "Sentido", "lp-pontuacao": "Pontuação", "lp-ortografia": "Ortografia", "lp-classes": "Classes", "lp-concordancia": "Concordância", "lp-regencia": "Regência", "lp-verbos": "Verbos", "lp-pronomes": "Pronomes",
    "m-naturais": "Naturais", "m-racionais": "Racionais", "m-proporcao": "Proporção", "m-equacao": "Equações", "m-medidas": "Medidas", "m-areas": "Áreas", "m-tabelas": "Tabelas", "m-mapas": "Escalas",
    "ct-ibge": "IBGE", "ct-censo": "Censo", "ct-estrutura": "Funções", "ct-instrumentos": "Instrumentos", "ct-navegacao": "Navegação", "ct-divisao": "Geocódigo", "ct-setores": "Tipos de setor", "ct-pct": "Povos e AIO", "ct-endereco": "Endereço", "ct-coordenadas": "Coordenadas", "ct-estabelecimento": "Estabelecimento", "ct-semarea": "Sem área", "ct-especiais": "Casos especiais" };
  // região: x, y, largura, altura e quantos talhões por linha. No celular, as regiões ficam empilhadas.
  const largo = { L: 900, A: 560, lp: [40, 46, 390, 232, [3, 3, 3]], mat: [40, 300, 390, 214, [3, 2, 3]], ct: [474, 46, 388, 468, [2, 3, 3, 3, 2]],
    rio: [[452, 22], [452, 536]], estrada: [[24, 289], [436, 289]], borda: [[24, 30], [878, 30], [878, 530], [24, 530]] };
  const alto = { L: 500, A: 880, lp: [34, 46, 428, 212, [3, 3, 3]], mat: [34, 282, 428, 212, [3, 2, 3]], ct: [34, 536, 428, 300, [3, 2, 3, 2, 3]],
    rio: [[14, 515], [484, 515]], estrada: [[18, 270], [478, 270]], borda: [[18, 30], [478, 30], [478, 852], [18, 852]] };
  // A mesma deformação vale para tudo, então as divisas vizinhas sempre se encaixam.
  const dobra = (x, y) => [x + 11 * Math.sin(y / 61 + 1) + 6 * Math.sin(y / 27 + x / 160), y + 12 * Math.sin(x / 88) + 6 * Math.sin(x / 37 + y / 120)];
  const p = v => v.map(n => n.toFixed(1)).join(" ");
  function lado(a, b, n) { const o = []; for (let i = 0; i < n; i++) o.push(dobra(a[0] + (b[0] - a[0]) * i / n, a[1] + (b[1] - a[1]) * i / n)); return o; }
  function forma(cantos, n = 12) { let o = []; cantos.forEach((c, i) => o = o.concat(lado(c, cantos[(i + 1) % cantos.length], n))); return "M" + o.map(p).join("L") + "Z"; }
  const linha = (a, b) => "M" + lado(a, b, 30).concat([dobra(...b)]).map(p).join("L");

  const sulco = (id, passo, esp, ang) => `<pattern id="${id}" width="${passo}" height="${passo}" patternUnits="userSpaceOnUse" patternTransform="rotate(${ang})"><path d="M0 ${passo / 2}H${passo}" stroke="var(--sulco)" stroke-width="${esp}"/></pattern>`;
  const defs = "<defs>" + [18, -34, 72].map((g, i) => sulco("s1" + i, 15, 1, g) + sulco("s2" + i, 10, 1.4, g) + sulco("s3" + i, 7, 1.8, g) + sulco("s4" + i, 5, 2.1, g)).join("") + "</defs>";

  window.MAPA = function (materias, dominio, rotulo, estreito) {
    const g = estreito ? alto : largo; let talhoes = "", n = 0;
    for (const m of materias) {
      const [x, y, w, h, linhas] = g[m.id]; let k = 0;
      linhas.forEach((qtd, l) => {
        for (let c = 0; c < qtd; c++) {
          const a = m.assuntos[k++], cw = w / qtd, ch = h / linhas.length, folga = 2.5;
          const x0 = x + c * cw + folga, x1 = x + (c + 1) * cw - folga, y0 = y + l * ch + folga, y1 = y + (l + 1) * ch - folga;
          const f = dominio(a.id), nv = Nucleo.nivel(f), d = forma([[x0, y0], [x1, y0], [x1, y1], [x0, y1]]), [cx, cy] = dobra((x0 + x1) / 2, (y0 + y1) / 2);
          n++;
          talhoes += `<a href="#/conteudo/${a.id}" class="talhao n${nv}" data-assunto="${a.id}" aria-label="${rotulo(a)}"><path d="${d}"/>${nv ? `<path class="sulcos" d="${d}" fill="url(#s${nv}${n % 3})"/>` : ""}<text x="${cx.toFixed(0)}" y="${(cy + 5).toFixed(0)}">${nomes[a.id]}</text></a>`;
        }
      });
    }
    return `<svg class="setor" viewBox="0 0 ${g.L} ${g.A}" role="group" aria-label="Mapa do seu setor, com 30 assuntos">${defs}` +
      `<path class="rio" d="${linha(...g.rio)}"/><path class="estrada" d="${linha(...g.estrada)}"/><path class="faixa" d="${linha(...g.estrada)}"/>` +
      talhoes + `<path class="perimetro" d="${forma(g.borda, 48)}"/></svg>`;
  };
})();
