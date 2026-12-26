# Recenseador Nota Máxima

Plataforma de estudos para a prova de Recenseador do IBGE (12º Censo Agropecuário, Florestal e Aquícola, Edital 3/2026, Cesgranrio, 31/01/2027).

- 30 aulas, uma para cada assunto do edital
- 420 questões com explicação: 300 inéditas (75 Português, 75 Matemática, 150 Conhecimentos Técnicos) e 120 de simulados de cursinho
- 7 simulados fixos de 60 questões, mais simulado sorteado
- Revisão dos erros: a questão errada volta 7 ou 8 questões depois e, em seguida, em 1, 3, 7 e 15 dias

## Abrir

Dê dois cliques em `index.html`. Não precisa instalar nada.

## Publicar

É um site estático. No GitHub Pages, Vercel ou Netlify, basta apontar para esta pasta, sem comando de build.

## Contas e progresso

Sem conta, o progresso fica no navegador (`localStorage`). Com conta, ele também vai para o Firebase e aparece em qualquer aparelho. Quando a pessoa estuda em dois, o site junta os progressos. Em Desempenho dá para baixar e restaurar uma cópia.

A configuração fica em `js/config.js`, e o passo a passo, em [FIREBASE.md](FIREBASE.md). O login só aparece com o site publicado ou em `localhost`; abrindo o `index.html` com dois cliques, o site funciona sem conta.

## As 120 questões dos cursinhos

Ficam em `dados/provas-originais.js`. São do Estratégia Concursos e da Escola de Concursados, publicadas com autorização deles. O gabarito e os comentários são próprios, porque os simulados vieram sem gabarito.

## Editar o conteúdo

| Arquivo | O que tem |
|---|---|
| `dados/base.js` | matérias e assuntos do edital |
| `dados/aulas-*.js` | textos das aulas |
| `dados/questoes-*.js` | questões |
| `dados/simulados.js` | gerado; não editar à mão |
| `js/nucleo.js` | regras da revisão e data da prova |
| `js/config.js`, `js/nuvem.js`, `firestore.rules` | Firebase: configuração, login e sincronização, regras de acesso |
| `js/app.js`, `js/mapa.js`, `css/estilo.css` | telas |

Uma questão nova:

```js
Q("C151", "ct-censo", "Enunciado", ["a certa vem sempre primeiro", "errada", "errada", "errada", "errada"], "Explicação.", { pag: 10 });
```

O site embaralha as alternativas na hora de mostrar, então a explicação não deve citar letras. Não mude o `id` de uma questão já publicada: o progresso das pessoas depende dele.

## Conferir

Com Node instalado:

```
node testes/validar.js          # estrutura do banco e contas de Matemática
node testes/nucleo.js           # regras da revisão
node testes/juntar.js           # união do progresso de dois aparelhos
node testes/gerar-simulados.js  # remonta os 5 simulados inéditos
```
