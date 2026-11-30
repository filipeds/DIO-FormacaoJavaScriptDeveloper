import test from 'node:test';
import assert from 'node:assert';
import fs from 'node:fs';
import { montarSecoes } from '../js/curriculo.js';

const perfil = JSON.parse(fs.readFileSync(new URL('../data/profile.json', import.meta.url), 'utf8'));

test('monta as seções na ordem do currículo', () => {
  assert.deepStrictEqual(
    montarSecoes(perfil).map((s) => s.titulo),
    ['Habilidades', 'Experiência', 'Formação', 'Projetos'],
  );
});

test('omite seções sem conteúdo', () => {
  assert.deepStrictEqual(montarSecoes({ skills: {}, experience: [] }), []);
});

test('o perfil publicado não expõe telefone nem e-mail', () => {
  assert.ok(!/@[\w-]+\.\w|\(\d{2}\)\s?\d{4,5}-\d{4}/.test(JSON.stringify(perfil)));
});
