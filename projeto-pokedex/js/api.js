import { paraPokemon } from './pokemon.js';

async function buscarJson(url) {
  const resposta = await fetch(url);
  if (!resposta.ok) throw new Error(`PokeAPI respondeu ${resposta.status}`);
  return resposta.json();
}

export async function buscarPokemons(offset, limit) {
  const lista = await buscarJson(`https://pokeapi.co/api/v2/pokemon?offset=${offset}&limit=${limit}`);
  const detalhes = await Promise.all(lista.results.map((p) => buscarJson(p.url)));
  return detalhes.map(paraPokemon);
}
