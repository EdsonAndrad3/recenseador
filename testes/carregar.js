/* Carrega os dados do site em Node, na mesma ordem do index.html. */
const fs = require("fs"), path = require("path"), vm = require("vm");
global.window = global;
const raiz = path.join(__dirname, "..");
module.exports = function (comOriginais = true) {
  const html = fs.readFileSync(path.join(raiz, "index.html"), "utf8");
  for (const [, arq] of html.matchAll(/<script src="(dados\/[^"]+)"/g)) {
    const p = path.join(raiz, arq);
    if (arq.includes("provas-originais") && !comOriginais) continue;
    vm.runInThisContext(fs.readFileSync(p, "utf8"), { filename: arq });
  }
  return global.BANCO;
};
