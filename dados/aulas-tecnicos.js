/* Aulas de Conhecimentos Técnicos, com base na apostila oficial (retificada em 04/12/2026).
   "p." indica a página da apostila. */
AULA("ct-ibge","Missão, ano, rede nacional e vínculo com a Presidência.",`
<p class="pag">Apostila oficial, p. 4 e 5</p>
<h3>O que é</h3>
<p>O IBGE é o <b>órgão coordenador e produtor de informações estatísticas e geográficas</b> do País. Atua desde <b>1936</b>.</p>
<div class="regra"><b>Missão:</b> “Retratar o Brasil com informações necessárias ao conhecimento de sua realidade e ao exercício da cidadania.”</div>
<h3>O que ele faz</h3>
<ul><li>produção de informações estatísticas, geográficas e ambientais;</li><li>contagem populacional;</li><li>identificação, mapeamento e análise do território;</li><li>documentação e disseminação de informações;</li><li>apresentação da evolução econômica e da realidade vivida pela população.</li></ul>
<p>O IBGE <b>não</b> fiscaliza produtor, não cobra imposto, não regula preço e não executa política pública. Ele fornece os dados que ajudam a decidir.</p>
<h3>Rede nacional de pesquisa e disseminação</h3>
${TABELA([["Unidade","Quantidade"],["Superintendências Estaduais (SES)","27, sendo 26 nas capitais e 1 no Distrito Federal"],["Agências municipais","566"]])}
<p>São vinculadas à <b>Presidência</b> do Instituto e cuidam de planejamento, coordenação, execução e monitoramento das atividades <b>técnicas e administrativas</b>.</p>
<div class="cuidado">Trocas prováveis: 26 no lugar de 27; 556 no lugar de 566; 1920 (primeiro Censo Agropecuário) no lugar de 1936 (IBGE).</div>`);

AULA("ct-censo","Linha do tempo, conceitos e os números do 12º Censo.",`
<p class="pag">Apostila oficial, p. 6 a 10</p>
<h3>Pesquisa censitária</h3>
<p>Coleta dados de <b>toda a população</b> do universo investigado, sem amostra. No Censo Agro, o universo são os <b>estabelecimentos agropecuários</b>, e não pessoas nem domicílios.</p>
<h3>Três palavras do nome</h3>
${TABELA([["Termo","Significa"],["Agropecuário","produção vegetal e criação de animais"],["Florestal","cultivo, manejo ou exploração de florestas e matas, nativas ou plantadas, e extrativismo florestal"],["Aquícola","criação e multiplicação de plantas e animais com ciclo de vida total ou parcialmente em meio aquático"]])}
<h3>Linha do tempo</h3>
${TABELA([["Quando","O que houve"],["1920","primeiro Censo Agropecuário"],["1936","fundação do IBGE"],["1940, 1950, 1960, 1970","a cada dez anos"],["1975, 1980, 1985","a cada cinco anos"],["1990","não foi possível realizar"],["1996","realizado o que faltou em 1990"],["2007 e 2017","os dois do século XXI até agora"],["2027","coleta do 12º Censo"]])}
<p>De 1940 a 1985, contando os extremos, foram <b>7</b> censos.</p>
<h3>12º Censo em números</h3>
<ul><li>Coleta em <b>2027</b>, com dados de <b>2026</b>.</li><li>Cerca de <b>5,1 milhões</b> de estabelecimentos.</li><li>Cerca de <b>36 mil</b> profissionais temporários.</li></ul>
<h3>O que se espera</h3>
<ul><li>informações <b>atualizadas</b>, comparáveis com os censos anteriores;</li><li>informações <b>estratificadas</b> por tipologia (agricultura familiar, médio produtor, patronal, povos e comunidades tradicionais);</li><li><b>edições digitais</b> com resultados por município, UF e grande região;</li><li>um <b>cadastro</b> de estabelecimentos para futuras <b>pesquisas amostrais</b>.</li></ul>
<h3>Concepção, abrangência e impacto</h3>
<ul><li><b>Concepção:</b> segue a Estratégia Global e o Programa Mundial de Censos Agropecuários da <b>FAO</b>.</li><li><b>Abrangência:</b> resultados por <b>município</b>, com recortes como unidades de conservação, terras indígenas, territórios quilombolas, biomas e assentamentos.</li><li><b>Impacto:</b> avaliação de políticas, como o <b>Pronaf</b>, e estudos sobre fronteiras agrícolas, tecnologia e ambiente.</li></ul>
<div class="cuidado">Fomentar o desenvolvimento rural e aumentar a renda é objetivo do <b>Pronaf</b>, não do censo.</div>`);

AULA("ct-estrutura","Quem é permanente, quem é temporário e quem manda em quem.",`
<p class="pag">Apostila oficial, p. 11 a 19</p>
<h3>Duas estruturas</h3>
${TABELA([["Permanente","Temporária"],["Sede (diretorias e coordenações-gerais)","Centro Nacional de Qualidade (CNQ)"],["Superintendências Estaduais (SES)","Centro Estadual de Qualidade (CEQ)"],["","Postos censitários"]])}
<h3>Os centros de qualidade</h3>
<ul><li><b>CNQ:</b> vinculado à <b>Sede</b>. Monitora a qualidade em nível nacional e <b>orienta</b> os CEQs.</li><li><b>CEQ:</b> vinculado à <b>SES</b>. Monitora a qualidade em nível estadual.</li></ul>
<h3>Posto censitário</h3>
<p>Local de trabalho criado temporariamente, base da equipe de supervisão e dos Recenseadores. Atende a <b>um município ou a um conjunto</b> deles e é vinculado às Superintendências e Agências.</p>
<div class="hierarquia"><span>AOR</span><span>ACR</span><span>ACS</span><span>Recenseador</span></div>
<p>O <b>ACI</b> (informática) e o <b>ACA</b> (administrativo) apoiam o AOR.</p>
<h3>Quem faz o quê</h3>
${TABELA([["Função","Responsabilidade"],["AOR, Assistente Operacional Regional","gerir o posto e garantir o cumprimento das instruções operacionais, técnicas e administrativas"],["ACA, Administrativo","apoiar as atividades administrativas do AOR"],["ACI, Informática","apoiar o AOR em tecnologia da informação"],["ACR, Regional","coordenar as atividades censitárias do posto, gerenciar os ACS, monitorar cobertura e cronograma, resolver pendências da Supervisão de Qualidade"],["ACS, Supervisor","treinar e supervisionar os Recenseadores, analisar relatórios de produção, responder a alertas no SIGC, atender ao CEQ"],["Recenseador","coleta presencial, em rotas diárias determinadas"],["ACQ, Qualidade","supervisionar a qualidade dos dados coletados"],["Analista Censitário","coordenar os ACQ, em nível nacional (CNQ) ou estadual (CEQ)"]])}
<div class="regra">O <b>ACS é o elo</b> entre quem coleta e quem gerencia o Posto. É dele que o Recenseador recebe material e orientação, e é a ele que se reporta.</div>
<h3>O Recenseador</h3>
<ul><li>vai a campo <b>diariamente</b>, na rota definida;</li><li>aborda, entrevista e preenche os questionários;</li><li>registra e transmite dados, fotos, parcelas e coordenadas;</li><li>agenda entrevistas, se o informante pedir;</li><li>zela pelo DMC e pela <b>confidencialidade</b>;</li><li>volta a campo se a supervisão indicar correção.</li></ul>
<div class="cuidado">“Gerir o posto” é do AOR. “Coordenar as atividades censitárias do posto” é do ACR. Leia o verbo com atenção.</div>`);

AULA("ct-instrumentos","Os cinco instrumentos e as três ações na lista de endereços.",`
<p class="pag">Apostila oficial, p. 20 a 22</p>
<h3>Setor censitário</h3>
<p>É a <b>menor área geográfica</b> definida pelo IBGE e a unidade territorial de coleta. É a área pela qual cada Recenseador responde.</p>
<h3>Os cinco instrumentos</h3>
${TABELA([["Instrumento","Para que serve"],["1. Mapa do Setor","representação gráfica da área. No verso, a descrição dos limites"],["2. Descritivo do Setor","texto que define todo o contorno do setor"],["3. Mapa Municipal Estatístico (MME)","visão geral dos setores do município e das vias de acesso. Fica fixado no posto"],["4. DMC","tablet para registrar e armazenar as informações"],["5. Manual do Recenseador","conceitos e procedimentos, no treinamento e em campo"]])}
<h3>O que há no DMC</h3>
<ul><li><b>Mapa digital do setor</b>, sobre imagem de satélite;</li><li><b>Lista de Endereços</b> (lista prévia);</li><li><b>Questionários</b>;</li><li>GPS integrado.</li></ul>
<div class="cuidado">O MME <b>não</b> está no DMC. Ele fica na parede do posto.</div>
<h3>Lista prévia: três ações</h3>
${TABELA([["Situação em campo","Ação"],["o endereço continua lá","confirmar"],["há estabelecimento fora da lista","incluir"],["o endereço não foi encontrado","excluir"]])}
<p>A lista vem de pesquisas anteriores e de registros administrativos. É ponto de partida, não lista fechada.</p>
<div class="regra">Visite <b>todos</b> os estabelecimentos agropecuários do setor, mesmo os que não estão na lista.</div>
<h3>O que o questionário pergunta</h3>
<p>Identificação, localização e características do estabelecimento; dados do produtor ou administrador; produção; área; uso das terras, entre outros.</p>`);

AULA("ct-navegacao","Legenda, escala, imagem de satélite e as cinco partes do descritivo.",`
<p class="pag">Apostila oficial, p. 23 a 31</p>
<h3>Elementos do mapa</h3>
<ul><li><b>Legenda:</b> explica símbolos e cores. Nunca interprete um símbolo sem consultá-la.</li><li><b>Escala:</b> 1:50.000 → 1 cm = 500 m. Assim, 3 cm = 1,5 km, cerca de 20 minutos a pé.</li><li><b>Imagem de satélite:</b> o terreno visto de cima. Compare sempre com o que você vê em campo.</li></ul>
<h3>Ler a imagem de satélite</h3>
${TABELA([["Característica","Exemplo"],["Forma","rotatória aparece como círculo"],["Tamanho","galpão é maior que casa"],["Localização","estrada que acompanha o rio ou liga propriedades"],["Cores","pastagem em verde; telhado vermelho, laranja, cinza ou branco"]])}
<h3>As cinco partes do descritivo</h3>
<ol><li><b>Ponto Inicial e Ponto Final.</b> Se o inicial não for acessível, adote outro de mais fácil acesso e <b>comunique o Supervisor</b>.</li><li><b>Descrição do Perímetro.</b> Limites por rios, estradas e ferrovias, caminhos e <b>linhas secas</b>.</li><li><b>Setores a serem excluídos.</b> Ficam dentro do perímetro, mas são de outro Recenseador. <b>Não colete.</b></li><li><b>Estruturas territoriais não setorizadas.</b> Aglomerados e localidades indígenas sem o mínimo de domicílios. <b>Recenseie normalmente.</b></li><li><b>Acessibilidade e Observações.</b> Por exemplo, acesso só por rio, que exige planejar com a supervisão.</li></ol>
<h3>Linha seca</h3>
<p>Reta que define um limite, mas <b>não existe no terreno</b>. Não é rio seco nem cerca.</p>
<div class="regra">O Recenseador não pode alterar o perímetro do setor <b>em hipótese alguma</b>. Limite difícil de identificar? Comunique imediatamente a supervisão.</div>
<div class="cuidado">Itens 3 e 4 são opostos: <b>excluído</b> = não coleta; <b>não setorizado</b> = coleta.</div>
<p>Respeitar o perímetro evita dois erros: <b>invadir</b> o setor de outro e <b>omitir</b> parte do seu.</p>`);

AULA("ct-divisao","Estado, município, distrito, subdistrito, setor e os 15 dígitos.",`
<p class="pag">Apostila oficial, p. 32 a 34</p>
<h3>Do maior para o menor</h3>
${TABELA([["Unidade","Quantidade","Detalhe"],["Estados e DF","26 + 1","no DF fica a sede do Governo Federal"],["Municípios","5.569","criados por lei estadual; autônomos"],["Distritos","10.744","criados por legislação municipal; sem autonomia"],["Subdistritos","cerca de 645","em geral, só nas grandes cidades"],["Setor censitário","","divisão criada pelo IBGE para estatística"]])}
<div class="regra"><b>Município → lei estadual. Distrito → lei municipal.</b></div>
<p>Há municípios com um único distrito. A maioria não tem subdistritos.</p>
<h3>Setor censitário</h3>
<p>É planejado para ter dimensão adequada ao trabalho e respeita a divisão político-administrativa. Não se registram endereços nem se fazem entrevistas fora do setor designado.</p>
<h3>Geocódigo: 15 dígitos</h3>
${TABELA([["Estado","Município","Distrito","Subdistrito","Setor"],["51","04104","05","00","0016"],["2 dígitos","5 dígitos","2 dígitos","2 dígitos","4 dígitos"]])}
<p>Subdistrito <b>00</b> indica que não há subdistrito.</p>
<h3>Onde encontrar o geocódigo</h3>
<ul><li>no <b>título</b> e no <b>rodapé</b> dos mapas;</li><li>no <b>canto superior direito</b> do Descritivo do Setor.</li></ul>
<div class="cuidado">Dois setores podem ter o mesmo número final (0016) e ser diferentes. Compare o código inteiro.</div>`);

AULA("ct-setores","Situação (rural ou urbana), tipos especiais e os números 15 e 50.",`
<p class="pag">Apostila oficial, p. 35 a 38</p>
<h3>Dois códigos</h3>
<p><b>Situação:</b> rural ou urbana. <b>Tipo:</b> características específicas, que podem exigir abordagem diferente.</p>
<h3>Situação</h3>
${TABELA([["Área","Classificação","Definição"],["Rural","Aglomerado rural","domicílios normalmente a até 50 m entre si e a mais de 1 km da cidade ou vila"],["Rural","Área rural, excluídos os aglomerados","domicílios dispersos, com presença usual de estabelecimentos"],["Urbana","Alta densidade de edificações","muitas edificações"],["Urbana","Baixa densidade de edificações","expansão urbana, áreas verdes desabitadas"],["Urbana","Núcleo urbano","a menos de 1 km da cidade, ou a mais de 1 km com características urbanas (loteamento, conjunto, condomínio)"]])}
<div class="cuidado">Condomínio a 5 km da cidade é <b>núcleo urbano</b>. As características urbanas pesam mais que a distância.</div>
<p><b>Massa d’água:</b> não é área de coleta, mas pode interferir na operação.</p>
<h3>Tipos</h3>
${TABELA([["Tipo","Critério"],["Não especial","não se encaixa em outro tipo"],["Quartel e Base Militar","pelo menos 50 habitantes permanentes há mais de um ano"],["Alojamento/Acampamento","no mínimo 50 habitantes há mais de um ano"],["Baixo Patamar Domiciliar","poucos ou nenhum domicílio"],["Agrupamento Indígena","15 ou mais indivíduos"],["Unidade prisional","mais de 50 presos permanentes"],["Convento, Hospital, ILPI, IACA","mais de 50 habitantes permanentes há mais de um ano"],["Agrovila","mais de 50 domicílios em Projeto de Assentamento"],["Agrupamento Quilombola","15 ou mais indivíduos"]])}
<div class="regra"><b>15</b> para agrupamentos indígenas e quilombolas. <b>50</b> para os demais. Na agrovila, são 50 <b>domicílios</b>.</div>
<p>Setores de tipos especiais só são visitados no Censo Agro <b>se tiverem produção</b> agropecuária, florestal ou aquícola.</p>
<h3>Nomes atuais</h3>
<ul><li>asilo → <b>ILPI</b>, Instituição de Longa Permanência para Idosos;</li><li>orfanato → <b>IACA</b>, Instituição de Acolhimento de Crianças e Adolescentes.</li></ul>`);

AULA("ct-pct","Autodeclaração, acesso negociado e áreas de interesse operacional.",`
<p class="pag">Apostila oficial, p. 39 a 42</p>
<h3>Quem são</h3>
<p>Grupos culturalmente diferenciados que <b>se reconhecem como tais</b>, com organização social própria e uso do território como condição de sua reprodução cultural, social, religiosa, ancestral e econômica.</p>
<p>Exemplos: indígenas, quilombolas, povos ciganos, pescadores artesanais, extrativistas, caiçaras, caatingueiros, vazanteiros, pantaneiros, retireiros, morroquianos, fundos e fechos de pasto.</p>
<h3>Autodeclaração</h3>
<div class="regra">Registre o que a pessoa declarar, <b>sem questionar, julgar ou corrigir</b>, e sem pedir documento. Uma pessoa pode declarar mais de uma identidade.</div>
<h3>Três categorias de áreas</h3>
${TABELA([["Categoria","Inclui"],["Territórios oficialmente reconhecidos","terras indígenas e territórios quilombolas oficialmente delimitados, unidades de conservação, parte dos projetos de assentamento"],["Agrupamentos identificados pelo IBGE","agrupamentos indígenas e quilombolas"],["Áreas delimitadas para a operação","AIO de povos e comunidades tradicionais"]])}
<h3>AIO, Área de Interesse Operacional</h3>
<ul><li>É recorte <b>independente</b> dos setores.</li><li>Indica presença <b>efetiva ou potencial</b> de povos tradicionais.</li><li>Pode ser menor ou maior que um setor, e até cobrir um município inteiro.</li><li>Se o setor pertence total ou parcialmente a uma AIO, o mapa e as perguntas específicas aparecem <b>automaticamente</b> no DMC.</li></ul>
<h3>Acesso</h3>
<ul><li>É <b>negociado previamente</b> com lideranças, associações e órgãos parceiros.</li><li>Base: <b>Convenção nº 169 da OIT</b>, que obriga à consulta.</li><li>Só <b>67,1%</b> dos indígenas em terras indígenas falam português no domicílio (Censo 2022).</li><li>O <b>guia institucional ou guia-intérprete</b> é indicado com apoio da <b>FUNAI</b> e da <b>SESAI</b>.</li></ul>
<div class="cuidado">OIT = consulta aos povos. FAO = recomendações para censos agropecuários.</div>`);

AULA("ct-endereco","Os componentes do CNEFE e a proibição de citar nomes de pessoas.",`
<p class="pag">Apostila oficial, p. 43 a 47</p>
<h3>Padrão CNEFE</h3>
<p>Cadastro Nacional de Endereços para Fins Estatísticos. Primeiro o endereço <b>formal</b>; na falta dele, referências reconhecidas no local.</p>
${TABELA([["Componente","O que é","Exemplo"],["Logradouro","área pública de circulação: estrada, rodovia, travessa, acesso, até um rio","Estrada Buriti"],["Localidade","nome do local ou da região","Assentamento Chico Mendes"],["CEP","8 dígitos, mantido pelos Correios","00000-000"],["Número","valor numérico da posição, pode não existir","4573"],["Modificador","acompanha e diferencia o número","B, KM"],["Complemento","diferencia unidades na mesma posição","lote 9, casa 2, fundos"],["Ponto de referência","ponto fixo e estável, de fácil visualização","Após a ponte do Rio Pedra Linda"],["Coordenadas geográficas","latitude e longitude","−22,326; −42,669"]])}
<h3>Exemplos lidos em partes</h3>
<div class="exemplo">Estrada da Serrinha, 4573 B → logradouro, número 4573, modificador <b>B</b><br>Rodovia BR-230, 58 KM, lote 9 → logradouro, número 58, modificador <b>KM</b>, complemento <b>lote 9</b></div>
<h3>Regras do logradouro</h3>
<ul><li>Preferência pelo nome oficial, <b>sem omitir termos e sem abreviar</b>.</li><li>Sem nome oficial, use o <b>nome localmente reconhecido</b>.</li></ul>
<h3>Localidade</h3>
<p>Na área rural, indica povoados, assentamentos, comunidades. Na urbana, equivale ao bairro. Evite expressões genéricas e pergunte à população local.</p>
<h3>Ponto de referência</h3>
<p>É <b>obrigatório</b> quando não há número nem complemento que permitam localizar. Não deve ser redundante.</p>
<div class="regra">É <b>proibido identificar pessoas</b> no endereço. “Sítio do seu João” fere o sigilo estatístico. Use “próximo à caixa-d’água”.</div>
<div class="cuidado">“Após a porteira da Fazenda Boa Vista” pode, porque é nome de fazenda. “Casa da dona Rosa” não pode.</div>`);

AULA("ct-coordenadas","Latitude, longitude, sinais e o lugar certo da captura.",`
<p class="pag">Apostila oficial, p. 48 a 50</p>
<h3>Latitude e longitude</h3>
${TABELA([["","Latitude","Longitude"],["Referência","Linha do Equador","Meridiano de Greenwich"],["Vai de","0° a 90°","0° a 180°"],["Pode ser","Norte (+) ou Sul (−)","Leste (+) ou Oeste (−)"],["Linha no mapa","horizontal","vertical"]])}
<div class="regra">Para lembrar: <b>lat</b>itude, linhas dei<b>tadas</b>. <b>Long</b>itude, linhas <b>long</b>as, de polo a polo.</div>
<h3>Exemplo da apostila</h3>
<div class="exemplo">Latitude −22,326 → ao <b>sul</b> do Equador<br>Longitude −42,669 → a <b>oeste</b> de Greenwich</div>
<p>O Brasil inteiro fica a oeste de Greenwich, então a longitude é sempre negativa. A maior parte do País fica ao sul do Equador, com latitude negativa. Uma parte do Norte, porém, fica acima da linha e tem latitude positiva.</p>
<h3>Captura em campo</h3>
<ul><li>O sinal vem de satélites, pelo GPS integrado ao DMC.</li><li>Em área rural, a captura é <b>manual</b>: posicione-se primeiro, registre depois.</li><li>Local ideal: a <b>entrada da edificação que representa a sede</b>, caso haja.</li><li>A coordenada representa o <b>ponto de acesso</b> à unidade.</li></ul>
<div class="cuidado">Confiar só no GPS ou deixar o mapa em papel de lado são erros. “A interpretação correta das informações depende do Recenseador.”</div>`);

AULA("ct-estabelecimento","O que conta, o que não conta e as datas atualizadas do censo.",`
<p class="pag">Apostila oficial, p. 51 a 56</p>
<h3>Datas: atualizadas em 04/12/2026</h3>
${TABELA([["Conceito","Valor"],["Data de referência (um momento)","31/12/2026"],["Período de referência (um intervalo)","01/01/2026 a 31/12/2026"]])}
<div class="cuidado">Muito material ainda traz <b>2025</b>. A Cesgranrio retificou a página 51 da apostila. Vale 2026.</div>
<h3>Conceito</h3>
<div class="regra">Toda unidade de produção ou exploração dedicada, <b>total ou parcialmente</b>, a atividades agropecuárias, florestais e aquícolas, com objetivo de <b>venda ou subsistência</b>.</div>
<p><b>Independentemente de:</b> tamanho, forma jurídica, localização (rural ou urbana) e valor da produção.</p>
<h3>Recenseável ou não?</h3>
${TABELA([["Finalidade","Resultado"],["Venda ou troca","recenseável"],["Subsistência (necessidades vitais da família)","recenseável"],["Só lazer, passatempo ou deleite","não recenseável: nada é coletado"]])}
<p>Na subsistência, parte da produção pode ser vendida ou trocada de vez em quando.</p>
<h3>Quem classifica</h3>
<p>O <b>questionário de abordagem inicial</b>, e não o Recenseador olhando por cima do muro. Pergunte sempre.</p>
<h3>Nunca entram</h3>
<ul><li>Criação de pássaros, cães e gatos.</li><li>Animais para laboratório, soros e vacinas.</li><li>Hortos, postos zootécnicos e estações experimentais; hotéis-fazenda; conventos e igrejas; hospitais, asilos e orfanatos; escolas profissionalizantes e patronatos; prisões e reformatórios.</li></ul>
<h3>Exemplos de atividades</h3>
${TABELA([["Atividade","Exemplos"],["Lavoura temporária","milho, feijão, arroz, soja"],["Lavoura permanente","café, laranja, uva"],["Horticultura","legumes, verduras, plantas medicinais, cogumelos"],["Cultivo em outros meios","hidroponia"],["Criação de animais","bois, porcos, galinhas, abelhas"],["Aquicultura","peixes, camarões, moluscos, jacarés, rãs"],["Matas e florestas","árvores para celulose; coleta de babaçu, açaí, buriti"]])}
<div class="cuidado"><b>Pesque-pague</b> só conta se houver criação e engorda. Se apenas compra o peixe, não é estabelecimento.</div>`);

AULA("ct-semarea","Quem produz sem ter terra também é recenseado.",`
<p class="pag">Apostila oficial, p. 57 e 58</p>
<h3>Conceito</h3>
<p>Produtor que não tem área própria nem espaço delimitado: usa recursos naturais ou áreas disponíveis <b>temporariamente</b>.</p>
<div class="regra">Registre a atividade <b>e</b> aplique o questionário.</div>
<h3>Exemplos</h3>
<ul><li>produtor de mel com colmeias em matas ou em áreas de outros estabelecimentos;</li><li>extrativista (babaçu, castanha-do-brasil, látex, lenha);</li><li>criador de animais em beira de estrada;</li><li>quem produziu em terra própria, arrendada, em comodato, parceria ou ocupada, mas <b>não estava mais nela na data de referência</b>;</li><li>quem trabalhou em vazante de rio, roça itinerante ou beira de estrada e não ocupava mais a área nessa data.</li></ul>
<h3>O caso de Mário e Jorge</h3>
<p>Mário arrendou a terra para Jorge, que produziu durante o período de referência. Na data de referência, Jorge já não tinha a posse da área. Se o Recenseador conseguir <b>localizar Jorge</b>, coleta com ele essa produção e assinala o item que o identifica como produtor sem área.</p>
<div class="cuidado">A produção é de quem <b>produziu</b>, e não do dono da terra. O dono do sítio onde estão as colmeias não informa o mel do apicultor.</div>
<h3>Formas de usar a terra</h3>
${TABELA([["Forma","Como é"],["Arrendamento","aluguel, com pagamento"],["Parceria","a produção é dividida com o dono"],["Comodato","empréstimo, sem pagar"],["Ocupação","sem autorização do dono"]])}
<h3>Teste rápido</h3>
<p>Pergunte: <b>em 31/12/2026, a pessoa ainda ocupava a terra?</b> Se sim, é estabelecimento com área. Se não, mas produziu em 2026, é produtora sem área.</p>`);

AULA("ct-especiais","Indústria, boitel, sede, áreas separadas, herança e área comunitária.",`
<p class="pag">Apostila oficial, p. 59 a 66</p>
<h3>Indústria com lavoura</h3>
<p>Investiga-se <b>somente a parte agropecuária</b>, florestal ou aquícola. A parte industrial é assunto de outras pesquisas do IBGE.</p>
<h3>Boitel (confinamento de gado)</h3>
<ul><li>Só é estabelecimento se tiver <b>animais próprios</b> ou <b>outra atividade</b> agropecuária.</li><li>Animais de terceiros contam no estabelecimento do <b>dono</b>.</li></ul>
<h3>Propriedade não é o mesmo que estabelecimento</h3>
<ul><li>Nem toda propriedade rural é estabelecimento (sítio de lazer).</li><li>Uma propriedade pode ter <b>vários</b> (cada produtor com sua produção).</li><li>Várias propriedades podem formar <b>um só</b> (mesmo produtor, mesma unidade).</li></ul>
<h3>Sede: onde recensear</h3>
<p>Local de administração <b>dentro da área</b> do estabelecimento.</p>
${TABELA([["Situação","Onde se recenseia"],["Mais de um setor, com sede","no setor da sede"],["Municípios diferentes, com sede","toda a produção no município da sede"],["Sem sede","no setor da maior parte das terras"]])}
<h3>Áreas não contínuas</h3>
<p>Formam um só estabelecimento se cumprirem <b>as quatro</b> condições ao mesmo tempo:</p>
<ol><li>mesmo <b>município</b>;</li><li>mesmos <b>recursos técnicos</b> (máquinas, implementos, animais de trabalho);</li><li>mesmo <b>pessoal</b>;</li><li>uma única <b>administração</b>.</li></ol>
<div class="regra">Faltou uma, é outro estabelecimento. A forma de posse (própria ou arrendada) <b>não</b> está na lista.</div>
<ul><li>Rio, estrada ou ferrovia cortando a terra <b>não</b> separa o estabelecimento.</li><li>Áreas totalmente em municípios diferentes são estabelecimentos diferentes. <b>Contate o supervisor.</b></li><li>Some as áreas: 15,5 ha próprios + 4,5 ha arrendados = 20 ha.</li></ul>
<h3>Sucessão, partilha e litígio</h3>
${TABELA([["Situação","O que fazer"],["Consenso entre herdeiros","um estabelecimento; informa o inventariante, seu representante legal ou o condômino responsável"],["Cada herdeiro ocupa uma parte","um estabelecimento por parte"],["Disputa judicial (litígio)","o produtor é quem era responsável economicamente na data de referência"]])}
<h3>Novo ou sem produção</h3>
<p>É recenseado se <b>existia na data de referência</b>: pés novos, perda por clima, exploração iniciada no período. Anote o motivo nas <b>Observações do DMC</b>.</p>
<h3>Exploração comunitária</h3>
${TABELA([["Produção","Questionários"],["Coletiva: trabalham juntos e dividem","um só"],["Individual: cada família decide","um por família"]])}`);
