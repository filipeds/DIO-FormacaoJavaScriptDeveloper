import { montarSecoes } from './curriculo.js';

function criar(tag, texto) {
  const el = document.createElement(tag);
  if (texto !== undefined) el.textContent = texto;
  return el;
}

function link({ name, url }) {
  const a = criar('a', name);
  a.href = url;
  a.target = '_blank';
  a.rel = 'noopener';
  return a;
}

function lista(itens) {
  const ul = criar('ul');
  ul.append(...itens.map((item) => {
    const li = criar('li');
    li.append(item);
    return li;
  }));
  return ul;
}

const conteudo = {
  grupos: (itens) => itens.flatMap(([grupo, habilidades]) => {
    const ul = lista(habilidades);
    ul.className = 'etiquetas';
    return [criar('h3', grupo), ul];
  }),
  textos: (itens) => itens.flatMap((item) => [criar('h3', item.name), criar('p', item.description)]),
  links: (itens) => [lista(itens.map(link))],
};

function cabecalho(perfil) {
  const foto = criar('img');
  foto.src = perfil.photo;
  foto.alt = `Foto de ${perfil.name}`;

  const contatos = lista(perfil.links.map(link));
  contatos.className = 'contatos';

  const header = criar('header');
  header.append(foto, criar('h1', perfil.name), criar('p', `${perfil.job} · ${perfil.location}`), contatos);
  return header;
}

function secao({ titulo, tipo, itens }) {
  const detalhes = criar('details');
  detalhes.open = true;
  detalhes.append(criar('summary', titulo), ...conteudo[tipo](itens));
  return detalhes;
}

const raiz = document.getElementById('curriculo');
try {
  const resposta = await fetch('data/profile.json');
  if (!resposta.ok) throw new Error(`profile.json respondeu ${resposta.status}`);
  const perfil = await resposta.json();
  raiz.replaceChildren(cabecalho(perfil), ...montarSecoes(perfil).map(secao));
} catch (erro) {
  raiz.textContent = 'Não foi possível carregar o currículo.';
  console.error(erro);
}
