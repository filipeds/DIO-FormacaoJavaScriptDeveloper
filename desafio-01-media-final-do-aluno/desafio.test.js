const test = require('node:test');
const assert = require('node:assert');
const path = require('node:path');
const { executar } = require('../test-utils/executar');

const arquivo = path.join(__dirname, 'desafio.js');

for (const [media, esperado] of [[2, 'REP'], [4.9, 'REP'], [5, 'REC'], [5.5, 'REC'], [7, 'APR'], [8, 'APR']]) {
  test(`média ${media} => ${esperado}`, () => {
    assert.deepStrictEqual([...executar(arquivo, [media])], [esperado]);
  });
}
