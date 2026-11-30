import { buscarPokemons } from './api.js';
import { proximaPagina } from './pokemon.js';

const TAMANHO = 12;
const MAXIMO = 151;

const lista = document.getElementById('lista');
const botao = document.getElementById('carregar');
const aviso = document.getElementById('aviso');
const detalhe = document.getElementById('detalhe');
let offset = 0;

function criar(tag, classe, texto) {
  const el = document.createElement(tag);
  if (classe) el.className = classe;
  if (texto !== undefined) el.textContent = texto;
  return el;
}

const numero = (p) => `#${String(p.numero).padStart(3, '0')}`;

function imagem(pokemon) {
  const img = criar('img');
  img.src = pokemon.foto;
  img.alt = pokemon.nome;
  img.loading = 'lazy';
  return img;
}

function tipos(pokemon) {
  const ul = criar('ul', 'tipos');
  ul.append(...pokemon.tipos.map((t) => criar('li', null, t)));
  return ul;
}

function cartao(pokemon) {
  const item = criar('li');
  const botaoCartao = criar('button', `cartao ${pokemon.tipo}`);
  botaoCartao.type = 'button';
  botaoCartao.append(
    criar('span', 'numero', numero(pokemon)),
    criar('span', 'nome', pokemon.nome),
    tipos(pokemon),
    imagem(pokemon),
  );
  botaoCartao.addEventListener('click', () => abrirDetalhe(pokemon));
  item.append(botaoCartao);
  return item;
}

function abrirDetalhe(pokemon) {
  const topo = criar('div', `topo ${pokemon.tipo}`);
  topo.append(
    criar('span', 'numero', numero(pokemon)),
    criar('h2', 'nome', pokemon.nome),
    tipos(pokemon),
    imagem(pokemon),
  );

  const dados = criar('dl');
  const linhas = [
    ['Altura', `${pokemon.altura} m`],
    ['Peso', `${pokemon.peso} kg`],
    ['Habilidades', pokemon.habilidades.join(', ')],
    ...pokemon.atributos.map((a) => [a.nome, a.valor]),
  ];
  for (const [rotulo, valor] of linhas) dados.append(criar('dt', null, rotulo), criar('dd', null, valor));

  const fechar = criar('button', 'fechar', 'Fechar');
  fechar.type = 'button';
  fechar.addEventListener('click', () => detalhe.close());
  detalhe.replaceChildren(topo, dados, fechar);
  detalhe.showModal();
}

async function carregar() {
  const pagina = proximaPagina(offset, TAMANHO, MAXIMO);
  botao.disabled = true;
  aviso.textContent = 'Carregando…';
  try {
    const pokemons = await buscarPokemons(pagina.offset, pagina.limit);
    lista.append(...pokemons.map(cartao));
    offset += pagina.limit;
    botao.hidden = pagina.ultima;
    aviso.textContent = '';
  } catch (erro) {
    aviso.textContent = 'Não foi possível carregar. Tente novamente.';
    console.error(erro);
  } finally {
    botao.disabled = false;
  }
}

botao.addEventListener('click', carregar);
carregar();
