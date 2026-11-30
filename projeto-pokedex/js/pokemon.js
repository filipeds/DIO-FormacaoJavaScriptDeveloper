export function paraPokemon(dados) {
  const tipos = dados.types.map((t) => t.type.name);
  return {
    numero: dados.id,
    nome: dados.name,
    tipos,
    tipo: tipos[0],
    foto: dados.sprites.other?.['official-artwork']?.front_default ?? dados.sprites.front_default,
    altura: dados.height / 10, // a API usa decímetros
    peso: dados.weight / 10, // e hectogramas
    habilidades: dados.abilities.map((a) => a.ability.name),
    atributos: dados.stats.map((s) => ({ nome: s.stat.name, valor: s.base_stat })),
  };
}

export function proximaPagina(offset, tamanho, maximo) {
  const limit = Math.min(tamanho, maximo - offset);
  return { offset, limit, ultima: offset + limit >= maximo };
}
