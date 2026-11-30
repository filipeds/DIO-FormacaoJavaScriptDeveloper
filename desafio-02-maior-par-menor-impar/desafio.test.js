const test = require('node:test');
const assert = require('node:assert');
const path = require('node:path');
const { executar } = require('../test-utils/executar');

const arquivo = path.join(__dirname, 'desafio.js');

test('exemplo do enunciado', () => {
  assert.deepStrictEqual([...executar(arquivo, [5, 3, 4, 1, 10, 8])], [
    'Maior número par: 10',
    'Menor número impar: 1',
  ]);
});

test('teste aberto da DIO', () => {
  assert.deepStrictEqual([...executar(arquivo, [3, 2, 1, 4])], [
    'Maior número par: 4',
    'Menor número impar: 1',
  ]);
});
