const test = require('node:test');
const assert = require('node:assert');
const path = require('node:path');
const { executar } = require('../test-utils/executar');

const arquivo = path.join(__dirname, 'desafio.js');

for (const [salario, beneficios, esperado] of [[2000, 250, '2050.00'], [1100, 50, '1095.00'], [3000, 400, '2950.00']]) {
  test(`salário ${salario} + benefícios ${beneficios} => ${esperado}`, () => {
    assert.deepStrictEqual([...executar(arquivo, [salario, beneficios])], [esperado]);
  });
}
