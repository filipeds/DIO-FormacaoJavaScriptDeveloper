export function montarSecoes(perfil) {
  const secoes = [
    { titulo: 'Habilidades', tipo: 'grupos', itens: Object.entries(perfil.skills ?? {}) },
    { titulo: 'Experiência', tipo: 'textos', itens: perfil.experience ?? [] },
    { titulo: 'Formação', tipo: 'textos', itens: perfil.education ?? [] },
    { titulo: 'Projetos', tipo: 'links', itens: perfil.projects ?? [] },
  ];
  return secoes.filter((secao) => secao.itens.length > 0);
}
