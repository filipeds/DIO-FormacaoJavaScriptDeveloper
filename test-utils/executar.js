const fs = require('node:fs');
const vm = require('node:vm');

// Reproduz o ambiente da DIO: "gets" lê uma linha da entrada e "print" escreve uma linha na saída.
function executar(arquivo, entradas) {
  const fila = entradas.map(String);
  const saida = [];
  vm.runInNewContext(fs.readFileSync(arquivo, 'utf8'), {
    gets: () => fila.shift(),
    print: (texto) => saida.push(String(texto)),
  });
  return saida;
}

module.exports = { executar };
