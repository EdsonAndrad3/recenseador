/* Aulas de Língua Portuguesa e Matemática. Uma por assunto do edital. */
window.AULA = (id, resumo, corpo) => { BANCO.aulas[id] = { resumo, corpo }; };

AULA("lp-texto","Achar no texto a prova da resposta, sem trazer opinião de fora.",`
<h3>O que a questão pede</h3>
<p><b>Compreender</b> é achar o que está escrito (“segundo o texto”, “o autor afirma”). <b>Interpretar</b> é concluir algo a partir do que está escrito (“infere-se”, “sugere”). Nos dois casos, a resposta precisa de apoio no texto.</p>
<h3>Como resolver</h3>
<ol><li>Leia primeiro os enunciados, para saber o que procurar.</li><li>Leia o texto inteiro e resuma cada parágrafo em poucas palavras.</li><li>Volte à linha citada e leia também a frase anterior e a seguinte.</li><li>Elimine o que o texto não diz, mesmo que pareça verdade.</li></ol>
<h3>As alternativas erradas costumam</h3>
<ul><li><b>Exagerar:</b> “sempre”, “nunca”, “somente”, “todos”, quando o texto foi moderado.</li><li><b>Trocar:</b> usam palavras do texto, mas mudam quem fez, a causa ou o número.</li><li><b>Acrescentar:</b> trazem algo verdadeiro na vida real que o texto não disse.</li><li><b>Reduzir:</b> apresentam um detalhe como se fosse a ideia central.</li></ul>
<h3>A quem a palavra se refere</h3>
<p>Pronomes como <b>isso, esse, ele, a, cujo</b> retomam algo que quase sempre está logo antes. Troque o pronome pelo termo e veja se a frase faz sentido.</p>
<h3>Conectivos que mudam o rumo</h3>
${TABELA([["Ideia","Palavras"],["Oposição","mas, porém, contudo, entretanto, todavia"],["Conclusão","portanto, logo, por isso, assim"],["Causa","porque, pois, já que, visto que"],["Concessão","embora, ainda que, mesmo que"],["Condição","se, caso, desde que"],["Acréscimo","e, também, além disso"]])}
<h3>Linguagem figurada</h3>
<ul><li><b>Metáfora:</b> comparação sem “como” (“a mata é um equipamento”).</li><li><b>Comparação:</b> com “como” (“lonas como velas de um barco”).</li><li><b>Antítese:</b> ideias opostas (“custa pouco para produzir e muito para desmentir”).</li><li><b>Hipérbole:</b> exagero. <b>Ironia:</b> dizer o contrário do que se pensa. <b>Eufemismo:</b> suavizar.</li></ul>
<div class="regra">Se você não consegue apontar o trecho que prova a alternativa, ela provavelmente está errada.</div>`);

AULA("lp-sentido","Sinônimos, antônimos, homônimos e parônimos, sempre dentro da frase.",`
<h3>Os quatro conceitos</h3>
<ul><li><b>Sinônimos:</b> sentido parecido (breve / sucinto).</li><li><b>Antônimos:</b> sentido oposto (árido / fértil).</li><li><b>Homônimos:</b> som ou grafia iguais, sentidos diferentes (sessão / seção; o banco da praça / o banco de dinheiro).</li><li><b>Parônimos:</b> parecidos na escrita e no som (eminente / iminente).</li></ul>
<h3>Pares que mais caem</h3>
${TABELA([["Palavra","Sentido"],["sessão / seção / cessão","reunião ou espetáculo / setor, parte / ato de ceder"],["conserto / concerto","reparo / apresentação musical"],["cassar / caçar","anular / perseguir animais"],["sela / cela","assento do cavalo / quarto de prisão ou convento"],["taxa / tacha","tributo, valor / prego pequeno"],["eminente / iminente","ilustre / prestes a acontecer"],["infringir / infligir","violar a lei / aplicar pena"],["comprimento / cumprimento","extensão / saudação"],["discrição / descrição","ser discreto / ato de descrever"],["emigrar / imigrar","sair do país / entrar no país"],["ratificar / retificar","confirmar / corrigir"],["descriminar / discriminar","deixar de considerar crime / distinguir, separar"],["mandado / mandato","ordem judicial / tempo de um cargo"],["tráfego / tráfico","trânsito / comércio ilegal"]])}
<h3>Sentido próprio e figurado</h3>
<p><b>Denotação</b> é o sentido do dicionário: “a chuva molhou a roça”. <b>Conotação</b> é o figurado: “a chuva castigou a roça”.</p>
<div class="regra">Troque a palavra pela alternativa e releia a frase inteira. Sinônimo bom mantém o sentido naquele contexto.</div>
<div class="cuidado">Leia o comando duas vezes. Quando se pede o antônimo, a banca costuma pôr um sinônimo entre as opções.</div>`);

AULA("lp-pontuacao","Onde a vírgula é proibida, onde é obrigatória e como ordenar frases.",`
<h3>Onde a vírgula é proibida</h3>
<ul><li>Entre o sujeito e o verbo: <s>Os produtores, voltaram</s>.</li><li>Entre o verbo e o complemento: <s>Ele anotou, a produção</s>.</li></ul>
<div class="regra">Ordem direta (quem + verbo + o quê + onde/quando) não pede vírgula. Ela aparece quando algo se desloca, se intercala ou se enumera.</div>
<h3>Onde ela é usada</h3>
${TABELA([["Uso","Exemplo"],["Enumeração","Milho, feijão e mandioca."],["Vocativo (chamamento)","Dona Rosa, posso entrar?"],["Aposto (explicação)","Joana, a agrônoma, chegou."],["Adjunto adverbial deslocado","Na manhã seguinte, ele voltou."],["Oração adverbial antes da principal","Quando ele chegou, chovia."],["Termo intercalado","A visita, segundo ele, foi rápida."],["Antes de mas, porém, portanto","Choveu, mas a estrada resistiu."],["Verbo omitido","Eu planto milho; ele, soja."]])}
<h3>Com vírgula ou sem vírgula: o sentido muda</h3>
<p>“Os funcionários <b>que chegaram cedo</b> receberam o material”: só alguns (restritiva). “Os funcionários<b>,</b> que chegaram cedo<b>,</b> receberam”: todos (explicativa).</p>
<h3>Outros sinais</h3>
<ul><li><b>Dois-pontos:</b> anunciam lista, fala ou explicação.</li><li><b>Ponto e vírgula:</b> separa partes longas ou itens que já têm vírgula.</li><li><b>Aspas:</b> citação ou destaque. <b>Travessão:</b> fala ou intercalação.</li></ul>
<h3>Ordenar frases em um parágrafo</h3>
<ol><li>Ache a frase que se entende sozinha: ela abre o parágrafo.</li><li>Procure retomadas: “por isso”, “esse”, “a obra”, “ele”. Elas vêm depois daquilo que retomam.</li><li>Siga o tempo: antes, em seguida, por fim, hoje.</li></ol>`);

AULA("lp-ortografia","Grafias que confundem, os quatro porquês, acentuação e hífen.",`
<h3>Palavras campeãs de erro</h3>
<p>exceção · privilégio · análise, analisar · pesquisa · paralisar · quis, quiseram · enxurrada · beneficente · reivindicar · empecilho · mexer · ansioso · obsessão · ascensão · rejeição.</p>
<h3>Os quatro porquês</h3>
${TABELA([["Forma","Quando usar","Exemplo"],["por que","pergunta ou “por qual motivo”","Não sei por que faltou."],["porque","resposta, causa","Faltou porque adoeceu."],["por quê","fim de frase","Faltou por quê?"],["porquê","substantivo, com artigo","O porquê da falta."]])}
<h3>Mal / mau, mas / mais, há / a</h3>
<ul><li><b>Mal</b> ≠ bem. <b>Mau</b> ≠ bom.</li><li><b>Mas</b> = porém. <b>Mais</b> ≠ menos.</li><li><b>Há</b> = passado (há dois anos). <b>A</b> = futuro ou distância (daqui a dois anos).</li></ul>
<h3>Acentuação</h3>
${TABELA([["Regra","Exemplos"],["Toda proparoxítona","médico, lâmpada, hectômetro"],["Oxítona terminada em a, e, o, em, ens (e plural)","café, cipó, armazém"],["Paroxítona terminada em l, r, n, x, ps, i, us, ã, um","fácil, açúcar, hífen, táxi, vírus, álbum"],["Paroxítona terminada em ditongo","história, sítio, família"],["I ou U tônico em hiato, sozinho ou com s","saúde, país, baú, saí"],["Ditongo aberto éi, ói, éu em oxítona","papéis, herói, chapéu"]])}
<div class="cuidado">Perderam o acento: ideia, assembleia, heroico, joia (paroxítonas com ei/oi); voo, enjoo; creem, leem, veem. Continuam: têm e vêm (plural), pôde (passado) e pôr (verbo).</div>
<h3>Hífen com prefixos</h3>
<ul><li>Letras iguais se separam: <b>micro-ondas, anti-inflamatório, inter-regional</b>.</li><li>Letras diferentes se juntam: <b>autoescola, antiético, interinstitucional</b>.</li><li>Prefixo com vogal + r ou s: dobra. <b>autorregulação, antissocial</b>.</li><li>Antes de h, usa-se hífen: <b>anti-higiênico</b>.</li></ul>`);

AULA("lp-classes","Reconhecer a função da palavra dentro da frase.",`
<h3>As dez classes</h3>
${TABELA([["Classe","O que faz","Exemplo"],["Substantivo","nomeia","sítio, coragem"],["Artigo","define ou indefine o substantivo","o, uma"],["Adjetivo","caracteriza o substantivo","terra fértil"],["Numeral","quantidade, ordem, fração","três, primeiro, metade"],["Pronome","substitui ou acompanha o nome","ele, este, cujo"],["Verbo","ação, estado, fenômeno","plantar, ser, chover"],["Advérbio","modifica verbo, adjetivo ou advérbio","ontem, ali, muito"],["Preposição","liga palavras","a, de, em, com, para"],["Conjunção","liga orações ou termos","e, mas, se, porque"],["Interjeição","exprime emoção","ah!, cuidado!"]])}
<div class="regra">A classe depende do uso. “O <b>jovem</b> saiu” é substantivo. “O agricultor <b>jovem</b>” é adjetivo.</div>
<h3>Advérbio não varia</h3>
<ul><li>“Ela está <b>meio</b> cansada” (um pouco: advérbio). “<b>Meia</b> laranja” (metade: numeral).</li><li>“Falaram <b>bastante</b>” (advérbio). “<b>Bastantes</b> perguntas” (muitas: pronome).</li><li>Teste: troque por <b>muito</b>. Se “muito” variar, a palavra varia.</li></ul>
<h3>O “a” tem três papéis</h3>
<ul><li><b>Artigo:</b> a casa (troque por “o sítio”).</li><li><b>Preposição:</b> foi a pé, disse a ele.</li><li><b>Pronome:</b> eu a vi (= vi ela, na fala).</li></ul>
<h3>O “que”</h3>
<ul><li><b>Pronome relativo:</b> troca por “o qual”: o mapa <b>que</b> recebi.</li><li><b>Conjunção:</b> troca a oração por “isso”: disse <b>que</b> viria = disse isso.</li></ul>
<h3>Conjunções por sentido</h3>
<p>Causa: porque, como, já que. Condição: se, caso. Tempo: quando, enquanto. Concessão: embora, ainda que. Finalidade: para que. Consequência: tanto que. Conformidade: conforme, segundo.</p>`);

AULA("lp-concordancia","Achar o sujeito antes de olhar para o verbo.",`
<h3>Concordância verbal</h3>
<div class="regra">Pergunte ao verbo “quem?” ou “o quê?”. O verbo concorda com a resposta, mesmo que ela venha depois: <b>Faltam</b> dois dias.</div>
${TABELA([["Caso","Como fica"],["Haver = existir","singular: Havia muitos animais. Deve haver vagas."],["Existir, faltar, sobrar, bastar","concordam: Existem vagas. Faltam dois dias."],["Fazer (tempo)","singular: Faz dez anos."],["Verbo + se, sem preposição","concorda: Vendem-se ovos."],["Verbo + se + preposição","singular: Precisa-se de ajudantes."],["A maioria de + plural","singular ou plural: respondeu / responderam"],["Mais de um","singular: Mais de um produtor faltou."],["Horas","concorda com o número: São duas horas. É uma hora."],["Sujeito composto antes do verbo","plural: Ana e Rui chegaram."],["Fui eu que / fui eu quem","fui eu que fiz / fui eu quem fez"]])}
<h3>Concordância nominal</h3>
<ul><li><b>Anexo, incluso, obrigado, mesmo, próprio, quite</b> concordam: fotos anexas, ela mesma, estamos quites.</li><li><b>Em anexo</b> não varia.</li><li><b>É proibido, é necessário, é bom:</b> sem artigo, não variam (é proibido entrada). Com artigo, variam (é proibid<b>a a</b> entrada).</li><li><b>Meio</b> = um pouco: não varia. <b>Meia</b> = metade: varia.</li><li><b>Menos</b> e <b>alerta</b> não variam.</li><li><b>Bastante:</b> varia quando equivale a “muitos”.</li></ul>
<div class="cuidado">Palavras entre o sujeito e o verbo enganam: “A <b>lista</b> dos produtores <b>está</b> pronta”. Quem está pronta é a lista.</div>`);

AULA("lp-regencia","Qual preposição o verbo ou o nome exige, e quando nasce a crase.",`
<h3>Verbos que mais caem</h3>
${TABELA([["Verbo","Regência"],["assistir (ver)","a: assistiu ao vídeo"],["obedecer, desobedecer","a: obedeceu ao supervisor"],["aspirar (desejar)","a: aspira ao cargo"],["aspirar (respirar)","sem preposição: aspirou o pó"],["visar (ter como meta)","a: visa ao lucro"],["preferir","uma coisa a outra: prefiro café a chá"],["chegar, ir","a: chegou ao sítio"],["necessitar, precisar, gostar","de"],["referir-se, aludir","a"],["confiar, insistir","em"],["implicar (causar)","sem preposição: implica gastos"],["lembrar / esquecer","lembrei o nome / lembrei-me do nome"],["informar, avisar","alguém de algo ou algo a alguém"],["namorar, visitar","sem preposição"]])}
<h3>Nomes</h3>
<p>favorável <b>a</b> · contrário <b>a</b> · acessível <b>a</b> · apto <b>a / para</b> · próximo <b>de / a</b> · ansioso <b>por</b> · necessidade <b>de</b> · respeito <b>a / por</b> · preferível <b>a</b>.</p>
<h3>Com pronome relativo, a preposição vem antes</h3>
<p>O cargo <b>a que</b> aspira. As regras <b>de que</b> necessitamos. Os princípios <b>a que</b> obedecemos. A lei <b>em que</b> confio.</p>
<h3>Crase: a preposição + a artigo</h3>
<div class="regra">Troque a palavra feminina por uma masculina. Se aparecer <b>ao</b>, há crase: foi <b>ao</b> sítio → foi <b>à</b> fazenda.</div>
<ul><li><b>Usa-se:</b> horas (às 14h); locuções femininas (à noite, às vezes, à medida que); “à moda de”.</li><li><b>Não se usa:</b> antes de verbo (a partir), de masculino (a pé, a prazo), de “uma”, de pronome pessoal (a ela), de “quem”, “todos” e “cada”; entre palavras repetidas (cara a cara); com “a” no singular + plural (a pessoas).</li><li><b>Tanto faz:</b> antes de nome de mulher (a/à Maria), de possessivo no singular (a/à minha casa) e depois de “até”.</li><li><b>Cidades:</b> “vou <b>a</b>, volto <b>da</b>, crase há; volto <b>de</b>, crase pra quê?”. Vou à Bahia. Vou a Brasília.</li></ul>`);

AULA("lp-verbos","Futuro do subjuntivo, verbos derivados, imperativo e voz passiva.",`
<h3>Modos</h3>
<ul><li><b>Indicativo:</b> certeza (planto, plantei, plantarei).</li><li><b>Subjuntivo:</b> dúvida, hipótese, desejo (que eu plante, se eu plantasse, quando eu plantar).</li><li><b>Imperativo:</b> ordem, pedido, instrução (plante, não plante).</li></ul>
<h3>Futuro do subjuntivo: onde a banca pega</h3>
${TABELA([["Verbo","Quando / se eu…"],["ver","vir"],["vir","vier"],["ter, manter, deter","tiver, mantiver, detiver"],["pôr, propor, repor","puser, propuser, repuser"],["fazer, refazer","fizer, refizer"],["trazer","trouxer"],["querer","quiser"],["dizer","disser"],["ser e ir","for"]])}
<div class="regra">Verbo derivado segue o original. <b>Intervir</b> segue <b>vir</b>: veio → interveio. <b>Propor</b> segue <b>pôr</b>: puser → propuser. <b>Manter</b> segue <b>ter</b>: teve → manteve.</div>
<h3>Correlação de tempos</h3>
<ul><li>Se eu <b>tivesse</b>, <b>faria</b>.</li><li>Se eu <b>tiver</b>, <b>farei</b>.</li></ul>
<h3>Imperativo</h3>
<p>Com “você”, use a forma do presente do subjuntivo: <b>preencha, venha, faça, traga</b>. Com “tu”, tire o s do presente do indicativo: preenche, vem, faz. Não misture.</p>
<h3>Vozes do verbo</h3>
${TABELA([["Voz","Exemplo"],["Ativa","O técnico conferiu os dados."],["Passiva analítica (ser + particípio)","Os dados foram conferidos pelo técnico."],["Passiva sintética (verbo + se)","Conferiram-se os dados."],["Reflexiva","Ele se cortou."]])}
<h3>Da ativa para a passiva</h3>
<ol><li>O objeto direto vira sujeito.</li><li>O verbo <b>ser</b> fica no tempo do verbo original (conferiu → foi conferido; conferia → era conferido; conferirá → será conferido).</li><li>O sujeito vira agente, com “por”.</li></ol>
<div class="cuidado">Só há passiva com verbo transitivo direto. “Gostar de” e “precisar de” não vão para a passiva.</div>`);

AULA("lp-pronomes","Eu ou mim, o ou lhe, antes ou depois do verbo, cujo e onde.",`
<h3>Eu ou mim</h3>
<ul><li><b>Eu</b> faz a ação: trouxe o mapa para <b>eu</b> ler.</li><li><b>Mim</b> vem depois de preposição, sem ação: trouxe o mapa para <b>mim</b>. Entre <b>mim</b> e você.</li></ul>
<h3>O/a ou lhe</h3>
${TABELA([["Complemento","Pronome","Exemplo"],["Sem preposição (objeto direto)","o, a, os, as","Vi o produtor → vi-o"],["Com “a” (objeto indireto)","lhe, lhes","Entreguei ao produtor → entreguei-lhe"]])}
<ul><li>Verbo terminado em r, s ou z: vira <b>lo, la</b>. Folhear o caderno → folheá-lo.</li><li>Verbo terminado em som nasal: vira <b>no, na</b>. Venderam as frutas → venderam-nas.</li></ul>
<h3>Colocação do pronome</h3>
<ul><li><b>Antes do verbo</b> quando há palavra que atrai: não, nunca, já, sempre, que, se, quando, embora, quem, alguém, tudo. <i>Não <b>me</b> avisaram.</i></li><li><b>Depois do verbo</b> no início da frase: <i>Avisaram-<b>me</b>.</i></li><li><b>No meio</b> com verbo no futuro, sem atração: <i>Avisar-<b>me</b>-ão.</i></li></ul>
<div class="regra">Nunca comece frase com me, te, se, lhe, o, a na norma-padrão.</div>
<h3>Relativos</h3>
<ul><li><b>Cujo</b> indica posse, concorda com o que vem depois e não aceita artigo: a fazenda <b>cuja dona</b>, e não “cuja a dona”.</li><li><b>Onde</b> é só para lugar. <b>Aonde</b>, com verbo de movimento: aonde você vai?</li><li>A preposição que o verbo pede vem antes: a lei <b>de cujas</b> regras necessito.</li></ul>
<h3>Demonstrativos</h3>
<ul><li><b>Este</b>: perto de quem fala, ou o que ainda vai ser dito.</li><li><b>Esse</b>: perto de quem ouve, ou o que já foi dito.</li><li>Ao retomar dois termos: <b>este</b> é o último citado; <b>aquele</b>, o primeiro.</li></ul>`);

AULA("m-naturais","Ordem das operações, MMC, MDC e problemas com resto.",`
<h3>Ordem das operações</h3>
<ol><li>Parênteses, depois colchetes, depois chaves.</li><li>Potências e raízes.</li><li>Multiplicação e divisão, da esquerda para a direita.</li><li>Soma e subtração, da esquerda para a direita.</li></ol>
<div class="exemplo">48 − 6 × (9 − 4) + 12 ÷ 3 = 48 − 6 × 5 + 4 = 48 − 30 + 4 = <b>22</b></div>
<h3>Critérios de divisibilidade</h3>
${TABELA([["Por","Quando"],["2","termina em número par"],["3","a soma dos algarismos é múltipla de 3"],["4","os dois últimos formam múltiplo de 4"],["5","termina em 0 ou 5"],["6","é divisível por 2 e por 3"],["9","a soma dos algarismos é múltipla de 9"],["10","termina em 0"]])}
<h3>MMC ou MDC?</h3>
${TABELA([["","MMC","MDC"],["Ideia","quando vai coincidir de novo","dividir em partes iguais, as maiores possíveis"],["Pistas","“a cada”, “juntos novamente”","“maior tamanho”, “maior número de grupos”, “sem sobrar”"],["Fatores","todos, com o maior expoente","só os comuns, com o menor expoente"]])}
<div class="exemplo"><b>MMC(12, 18):</b> 12 = 2²·3 e 18 = 2·3². MMC = 2²·3² = <b>36</b>.<br><b>MDC(90, 54):</b> 90 = 2·3²·5 e 54 = 2·3³. MDC = 2·3² = <b>18</b>.</div>
<div class="cuidado">No MDC, veja se a pergunta quer o <b>número de grupos</b>, o <b>tamanho</b> de cada um ou o <b>total de pedaços</b>. São respostas diferentes, e as três costumam estar nas alternativas.</div>
<h3>Problemas com resto</h3>
<p>156 pessoas em vans de 14 lugares: 156 ÷ 14 = 11 e sobram 2. São necessárias <b>12</b> vans. O resto também precisa viajar.</p>
<h3>Datas</h3>
<p>Somando dias, desconte os que faltam para acabar o mês. De 3 de março + 36 dias: até 31 de março são 28, faltam 8. Resultado: 8 de abril.</p>`);

AULA("m-racionais","Regras de sinais, frações, decimais e a fração do que restou.",`
<h3>Números inteiros</h3>
<ul><li><b>Soma:</b> sinais iguais, some e repita o sinal. Sinais diferentes, subtraia e use o sinal do maior em valor absoluto. −3 + 14 = 11.</li><li><b>Multiplicação e divisão:</b> sinais iguais dão +; diferentes dão −.</li><li><b>Ordem:</b> entre negativos, o mais distante do zero é o menor. −1,5 &lt; −0,8.</li></ul>
<h3>Frações</h3>
${TABELA([["Operação","Como fazer","Exemplo"],["Somar e subtrair","mesmo denominador","3/8 + 1/4 = 3/8 + 2/8 = 5/8"],["Multiplicar","em linha reta","2/3 × 3/5 = 6/15 = 2/5"],["Dividir","multiplicar pelo inverso","1/2 ÷ 1/4 = 1/2 × 4 = 2"],["Fração de um valor","divida por baixo, multiplique por cima","2/5 de 600 = 240"]])}
<h3>Decimais</h3>
<ul><li><b>Somar e subtrair:</b> vírgula embaixo de vírgula.</li><li><b>Multiplicar:</b> ignore a vírgula e, no fim, conte as casas dos dois números.</li><li><b>Dividir:</b> iguale as casas e corte as vírgulas. 1,5 ÷ 0,25 = 150 ÷ 25 = 6.</li></ul>
<h3>O problema clássico: “do que restou”</h3>
<div class="exemplo">Tanque com 600 L. Usou 2/5 e depois 1/3 <b>do que restou</b>.<br>2/5 de 600 = 240, restam 360. 1/3 de <b>360</b> = 120, restam <b>240 L</b>.<br>Atalho: sobrou 3/5 e depois 2/3 disso. 600 × 3/5 × 2/3 = 240.</div>
<h3>Voltando ao total</h3>
<p>Se 3/4 valem 540, cada quarto vale 540 ÷ 3 = 180, e o total, 180 × 4 = <b>720</b>.</p>
<div class="cuidado">Confira se a pergunta quer o que foi <b>usado</b> ou o que <b>sobrou</b>.</div>
<h3>Saldo</h3>
<p>Dívida é negativa, depósito é positivo. −86,40 + 250 − 13,60 = 150.</p>`);

AULA("m-proporcao","Direta ou inversa, divisão em partes, porcentagem e aumentos sucessivos.",`
<h3>Razão e proporção</h3>
<p>Razão é divisão: 7 vacas para 3 bezerros = 7/3. Proporção é igualdade de razões: 7/3 = 42/x. Multiplique em cruz: 7x = 126, x = 18.</p>
<h3>Regra de três: pergunte antes de montar</h3>
${TABELA([["","Direta","Inversa"],["Comportamento","uma aumenta, a outra aumenta","uma aumenta, a outra diminui"],["Exemplo","mais dias, mais visitas","mais máquinas, menos tempo"],["Conta","multiplique em cruz","multiplique em linha (produto igual)"]])}
<div class="exemplo"><b>Inversa:</b> 4 tratores, 9 horas. 6 tratores, x. 4 × 9 = 6 × x, logo x = <b>6 horas</b>.</div>
<h3>Divisão proporcional</h3>
<ol><li>Some as partes.</li><li>Divida o total pela soma: é o valor de uma parte.</li><li>Multiplique pela parte de cada um.</li></ol>
<div class="exemplo">R$ 7.200 para 5 e 4: 7.200 ÷ 9 = 800. Partes: <b>4.000 e 3.200</b>.</div>
<p><b>Inversamente proporcional:</b> divida em partes proporcionais aos inversos (1/a e 1/b). Com duas pessoas, basta trocar os números.</p>
<h3>Porcentagem</h3>
<ul><li>35% de 2.400 = 0,35 × 2.400 = 840.</li><li>Que porcentagem 68 é de 80? 68 ÷ 80 = 0,85 = 85%.</li><li>10% é só andar uma casa com a vírgula. 5% é a metade de 10%.</li></ul>
<h3>Aumento e desconto</h3>
${TABELA([["Situação","Multiplique por"],["aumento de 20%","1,20"],["desconto de 20%","0,80"],["aumento de 5%","1,05"],["queda de 25%","0,75"]])}
<ul><li><b>Valor antes do aumento:</b> divida. 540 com 20% de aumento: 540 ÷ 1,2 = 450.</li><li><b>Taxa de variação:</b> diferença ÷ valor <b>inicial</b>. De 160 para 184: 24 ÷ 160 = 15%.</li><li><b>Sucessivos:</b> multiplique os fatores. −25% e +40%: 0,75 × 1,40 = 1,05, aumento de 5%.</li></ul>
<div class="cuidado">Não some porcentagens de bases diferentes. Subir 10% e cair 10% não volta ao começo: 1,1 × 0,9 = 0,99.</div>`);

AULA("m-equacao","Traduzir a frase para x, resolver e conferir o que foi perguntado.",`
<h3>Resolver</h3>
<div class="exemplo">5x − 8 = 2x + 13<br>5x − 2x = 13 + 8<br>3x = 21<br>x = <b>7</b></div>
<p>O que muda de lado inverte a operação: soma vira subtração, multiplicação vira divisão.</p>
<h3>Traduzir</h3>
${TABELA([["Em português","Em conta"],["o dobro de um número","2x"],["o triplo, mais 5","3x + 5"],["a metade, menos 4","x/2 − 4"],["10 a menos que o dobro","2x − 10"],["três consecutivos","x, x + 1, x + 2"],["juntos somam 360","x + y = 360"],["daqui a 5 anos","x + 5"],["dois quintos","2x/5"]])}
<h3>Roteiro</h3>
<ol><li>Chame de <b>x</b> o menor valor, ou aquele de que os outros dependem.</li><li>Escreva os outros usando x.</li><li>Monte a igualdade com a informação que sobrou.</li><li>Resolva e <b>releia a pergunta</b>.</li></ol>
<div class="exemplo">Dois silos têm 360 sacas. O maior tem 30 a mais que o dobro do menor.<br>Menor: x. Maior: 2x + 30.<br>x + 2x + 30 = 360, logo 3x = 330 e x = 110.<br>Maior: 2 × 110 + 30 = <b>250</b>.</div>
<div class="cuidado">O valor de x quase sempre está entre as alternativas, mesmo quando a pergunta é sobre o outro.</div>
<h3>Com frações</h3>
<p>Multiplique tudo pelo MMC dos denominadores. x/2 + 9 = x − 6 vira x + 18 = 2x − 12, e x = 30.</p>
<h3>Parte fixa e parte variável</h3>
<p>Frete de R$ 80 mais R$ 2,50 por km, total de R$ 330: 80 + 2,5x = 330, x = 100 km.</p>
<h3>Atalho de prova</h3>
<p>Teste as alternativas no enunciado, começando pela do meio. Muitas vezes é mais rápido que montar a equação.</p>`);

AULA("m-medidas","Escadinha das unidades, hectare, litro, tonelada e contas com horas.",`
<h3>Comprimento, massa e capacidade: de 10 em 10</h3>
<div class="exemplo">km · hm · dam · <b>m</b> · dm · cm · mm<br>kg · hg · dag · <b>g</b> · dg · cg · mg<br>kL · hL · daL · <b>L</b> · dL · cL · mL</div>
<p>Para a direita, multiplique por 10 a cada degrau. Para a esquerda, divida.</p>
<h3>Área: de 100 em 100. Volume: de 1.000 em 1.000</h3>
${TABELA([["Equivalência","Valor"],["1 hectare (ha)","10.000 m²"],["1 km²","100 ha = 1.000.000 m²"],["1 m²","10.000 cm²"],["1 m³","1.000 litros"],["1 dm³","1 litro"],["1 cm³","1 mL"],["1 tonelada","1.000 kg"],["1 arroba","15 kg (medida usada para gado)"]])}
<div class="regra">Passe tudo para a mesma unidade <b>antes</b> de fazer a conta.</div>
<div class="exemplo">3,2 km + 850 m + 45 dam = 3.200 + 850 + 450 = 4.500 m = <b>4,5 km</b></div>
<h3>Tempo: de 60 em 60</h3>
<ul><li>225 min = 3 h 45 min, porque 225 ÷ 60 = 3 e restam 45.</li><li>12 min 30 s = 12,5 min.</li><li>2,5 h = 2 h <b>30</b> min, e não 2 h 50 min.</li><li>8h45 + 2h35 = 10h80 = <b>11h20</b>.</li></ul>
<h3>Entrevistas com intervalos</h3>
<div class="exemplo">6 entrevistas de 35 min, com 20 min de caminho entre elas.<br>Entrevistas: 6 × 35 = 210. Caminhos: <b>5</b> × 20 = 100.<br>Total: 310 min = 5h10. Começando às 7h45, termina às <b>12h55</b>.</div>
<div class="cuidado">Entre 6 visitas há 5 trajetos. Contar 6 é o erro mais comum.</div>`);

AULA("m-areas","Fórmulas que caem, cerca, calçada e água no tanque.",`
<h3>Fórmulas</h3>
${TABELA([["Figura","Área","Perímetro"],["Quadrado","lado × lado","4 × lado"],["Retângulo","base × altura","2 × (base + altura)"],["Triângulo","base × altura ÷ 2","soma dos lados"],["Trapézio","(base maior + base menor) × altura ÷ 2","soma dos lados"],["Círculo","π × raio²","2 × π × raio"]])}
${TABELA([["Sólido","Volume"],["Cubo","aresta × aresta × aresta"],["Bloco retangular","comprimento × largura × altura"]])}
<h3>Área ou perímetro?</h3>
<ul><li><b>Perímetro:</b> cercar, contornar, arame, muro, rodapé.</li><li><b>Área:</b> plantar, pintar, gramar, cobrir.</li><li><b>Volume:</b> encher, capacidade, litros.</li></ul>
<h3>Calçada por dentro do terreno</h3>
<div class="exemplo">Terreno de 24 × 15 com calçada interna de 1 m em toda a volta.<br>Sobra: (24 − <b>2</b>) × (15 − <b>2</b>) = 22 × 13 = <b>286 m²</b>.</div>
<div class="cuidado">A calçada tira dos dois lados: desconte 2 m, e não 1 m.</div>
<h3>Cerca com vários fios</h3>
<p>Calcule o perímetro e multiplique pelo número de fios. Pasto de 120 × 85 com 4 fios: 410 × 4 = 1.640 m.</p>
<h3>Água no tanque</h3>
<div class="exemplo">12 × 5 × 1,5 m, com a água 30 cm abaixo da borda.<br>Altura da água: 1,5 − 0,3 = 1,2 m.<br>12 × 5 × 1,2 = 72 m³ = <b>72.000 L</b>.</div>
<h3>Dobrar os lados</h3>
<p>O perímetro dobra, mas a área fica <b>4 vezes</b> maior. No cubo, o volume fica 8 vezes maior.</p>
<h3>Achar o lado que falta</h3>
<p>Área 600 e largura 20: comprimento = 600 ÷ 20 = 30. Quadrado de perímetro 40: lado = 10.</p>`);

AULA("m-tabelas","Ler título, unidade e total antes de fazer qualquer conta.",`
<h3>Leia nesta ordem</h3>
<ol><li>Título: do que se trata.</li><li>Linhas e colunas, ou eixos do gráfico.</li><li>Unidade: litros, sacas, mil sacas, %.</li><li>Só então, a pergunta.</li></ol>
<h3>Contas que mais aparecem</h3>
${TABELA([["Pedido","Conta"],["Quanto falta","previsto − realizado"],["Percentual realizado","realizado ÷ previsto"],["Participação no total","parte ÷ total"],["Média","soma ÷ quantidade"],["Variação percentual","diferença ÷ valor inicial"],["Produtividade","sacas ÷ hectares"]])}
<div class="exemplo">Setor Sul: 240 de 250 → 96%. Setor Norte: 288 de 320 → 90%.<br>O Norte fez mais visitas, mas o <b>Sul</b> tem o maior percentual.</div>
<div class="regra">“Maior quantidade” e “maior percentual” são perguntas diferentes.</div>
<h3>Atenção ao grupo de referência</h3>
<p>“<b>Entre as pessoas com 60 anos ou mais</b>, o percentual de mulheres”: o total é só o dessa faixa, e não o da tabela inteira. 1.260 ÷ (840 + 1.260) = 60%.</p>
<h3>Tipos de gráfico</h3>
<ul><li><b>Barras ou colunas:</b> comparam quantidades.</li><li><b>Linhas:</b> mostram mudança no tempo.</li><li><b>Setores (pizza):</b> mostram partes de um total. 25% = um quarto = 90°.</li></ul>
<div class="cuidado">Em gráficos, confira se o eixo começa em zero. Se não começar, a diferença entre as barras parece maior do que é.</div>
<h3>Mais que a média</h3>
<p>Calcule a média e conte só os valores <b>maiores</b>. Valor igual à média não entra.</p>`);

AULA("m-mapas","Escala para ir do papel ao terreno, e do terreno ao papel.",`
<h3>O que é escala</h3>
<p>1:50.000 quer dizer que <b>1 cm no papel vale 50.000 cm no terreno</b>, ou seja, 500 m.</p>
${TABELA([["Escala","1 cm vale"],["1:5.000","50 m"],["1:10.000","100 m"],["1:20.000","200 m"],["1:25.000","250 m"],["1:50.000","500 m"],["1:100.000","1 km"]])}
<div class="regra">Corte dois zeros do denominador e você tem os metros: 1:50.000 → 500 m.</div>
<h3>Do papel para o terreno: multiplique</h3>
<div class="exemplo">6 cm na escala 1:25.000 → 6 × 250 m = 1.500 m = <b>1,5 km</b></div>
<h3>Do terreno para o papel: divida</h3>
<div class="exemplo">2 km na escala 1:50.000 → 2.000 ÷ 500 = <b>4 cm</b></div>
<h3>Descobrir a escala</h3>
<div class="exemplo">4 cm representam 200 m. 200 m = 20.000 cm. 20.000 ÷ 4 = 5.000 → <b>1:5.000</b></div>
<h3>Escala maior ou menor</h3>
<p>Quanto <b>menor o denominador</b>, <b>maior a escala</b> e mais detalhes aparecem. 1:10.000 mostra mais detalhes que 1:50.000.</p>
<h3>Croqui</h3>
<ul><li>É um desenho simples do caminho. Some os trechos no papel e converta uma vez só.</li><li>“Quanto a mais pela estrada?”: some os trechos, subtraia a linha reta e converta a diferença.</li></ul>
<h3>Orientação</h3>
<p>Com o norte para cima: sul embaixo, <b>leste à direita</b>, <b>oeste à esquerda</b>. Confira sempre a seta, porque o norte pode não estar para cima.</p>
<div class="cuidado">Erros comuns: dividir por 100 e esquecer que ainda está em metros, ou marcar a distância em centímetros.</div>`);
