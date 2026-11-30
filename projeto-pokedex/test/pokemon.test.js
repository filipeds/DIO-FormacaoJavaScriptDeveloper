import test from 'node:test';
import assert from 'node:assert';
import { paraPokemon, proximaPagina } from '../js/pokemon.js';

const resposta = {
  id: 1,
  name: 'bulbasaur',
  height: 7,
  weight: 69,
  types: [{ type: { name: 'grass' } }, { type: { name: 'poison' } }],
  abilities: [{ ability: { name: 'overgrow' } }],
  stats: [{ base_stat: 45, stat: { name: 'hp' } }],
  sprites: { front_default: 'sprite.png', other: { 'official-artwork': { front_default: 'arte.png' } } },
};

test('converte a resposta da PokeAPI', () => {
  assert.deepStrictEqual(paraPokemon(resposta), {
    numero: 1,
    nome: 'bulbasaur',
    tipos: ['grass', 'poison'],
    tipo: 'grass',
    foto: 'arte.png',
    altura: 0.7,
    peso: 6.9,
    habilidades: ['overgrow'],
    atributos: [{ nome: 'hp', valor: 45 }],
  });
});

test('usa o sprite quando não há arte oficial', () => {
  assert.strictEqual(paraPokemon({ ...resposta, sprites: { front_default: 'sprite.png' } }).foto, 'sprite.png');
});

test('a paginação respeita o limite de registros', () => {
  assert.deepStrictEqual(proximaPagina(0, 12, 151), { offset: 0, limit: 12, ultima: false });
  assert.deepStrictEqual(proximaPagina(144, 12, 151), { offset: 144, limit: 7, ultima: true });
});
