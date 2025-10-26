import { test, chromium, expect, APIResponse  } from '@playwright/test';
import dotenv from 'dotenv';
import path from 'path';
import { faker } from '@faker-js/faker';

//#region dados fakes
function usuarioGerado() {
  const sx_fake = faker.helpers.arrayElement(['male', 'female']);
  const firstName = faker.person.firstName(sx_fake);
  const lastName = faker.person.lastName(sx_fake);
  const nomeCompleto = `${firstName} ${lastName}`;
  const email = faker.internet.email({ firstName, lastName });

  return {
    name: nomeCompleto,
    gender: sx_fake,
    email: email,
    status: 'active',
  };
}
//#endregion

//#region Carrega o .env corretamente e configura variáveis para os testes
// Carrega o .env corretamente 
dotenv.config({ path: path.resolve(__dirname, '../.env') });

const BASE_URL = 'https://gorest.co.in/public/v2/users';
const TOKEN = process.env.token!;
let novoUsuario: any;
let usuarioAtualizado: any;
//#endregion

//#region Validação da requisão na API com Playwright
async function assertOkResponse(
  response: APIResponse,
  mensagem: string = 'Erro na requisição'
) {
  if (!response.ok()) {
    const body = await response.text();
    console.error(`❌ ${mensagem}`, body);
    console.log(`erro: ${mensagem}`);
    throw new Error(`${mensagem} — Status ${response.status()}`);
  }

  console.log(
    `✅ Sucesso: ${
      mensagem.replace('Erro na', '').trim().replace(/^./, c => c.toUpperCase())
    } sem erro`
  );

  try {
    return await response.json();
  } catch {
    return null;
  }
}
//#endregion

test('Post', async ({ request }) => {
  console.log('🔄 Realizando teste de criação de usuário');

  novoUsuario = usuarioGerado();

  // Faz o POST diretamente com o contexto de requisição do Playwright
  const responsePost = await request.post(BASE_URL, {
    headers: {
      Authorization: `Bearer ${TOKEN}`
    },
    data: novoUsuario,
  });

  const user = await assertOkResponse(responsePost, 'Erro na requisição POST de usuário');

  // Validações básicas
  expect(responsePost.ok()).toBeTruthy();
  expect(user).toHaveProperty('id');
  expect(user.name).toBe(novoUsuario.name);
});

test('Get', async ({ request }) => {
  console.log('🔄 Realizando teste de listagem de usuários');

  // Faz o GET diretamente com o contexto de requisição do Playwright
  const responseGet = await request.get(BASE_URL, {
    headers: {
      Authorization: `Bearer ${TOKEN}`
    },
  });

  const users = await assertOkResponse(responseGet, 'Erro na requisição GET de usuários');

  // Validações básicas
  expect(responseGet.ok()).toBeTruthy();
  expect(Array.isArray(users)).toBeTruthy();
  expect(users.length).toBeGreaterThan(0);
  expect(users[0]).toHaveProperty('id');
  expect(users[0]).toHaveProperty('name');
});

test('Put', async ({ request }) => {
  console.log('🔄 Realizando teste de atualização de usuário');

  // Primeiro, cria um usuário para atualizar  
  novoUsuario = usuarioGerado();

  // Faz o POST diretamente com o contexto de requisição do Playwright
  const responsePost = await request.post(BASE_URL, {
    headers: {
      Authorization: `Bearer ${TOKEN}`
    },
    data: novoUsuario,
  });

  const user = await assertOkResponse(responsePost, 'Erro na requisição POST de usuário');

  // Validações básicas
  expect(responsePost.ok()).toBeTruthy();
  expect(user).toHaveProperty('id');
  expect(user.name).toBe(novoUsuario.name);

  usuarioAtualizado = usuarioGerado();

  const responsePut = await request.put(`${BASE_URL}/${user.id}`, {
    headers: {
      Authorization: `Bearer ${TOKEN}`,
      'Content-Type': 'application/json'
    },
    data: usuarioAtualizado,
  });

  const userAtualizado = await assertOkResponse(responsePut, 'Erro na requisição PUT de usuário');

  // Validações básicas
  expect(responsePut.ok()).toBeTruthy();
  expect(userAtualizado).toHaveProperty('id', user.id);
  expect(userAtualizado.name).toBe(usuarioAtualizado.name);
  expect(userAtualizado.email).toBe(usuarioAtualizado.email);
});

test('Delete', async ({ request }) => {
  console.log('🔄 Realizando teste de exclusão de usuário');

  // Primeiro, cria um usuário para atualizar  
  novoUsuario = usuarioGerado();

  // Faz o POST diretamente com o contexto de requisição do Playwright
  const responsePost = await request.post(BASE_URL, {
    headers: {
      Authorization: `Bearer ${TOKEN}`
    },
    data: novoUsuario,
  });     

  const user = await assertOkResponse(responsePost, 'Erro na requisição POST de usuário');
  
  // Validações básicas
  expect(responsePost.ok()).toBeTruthy();
  expect(user).toHaveProperty('id');
  expect(user.name).toBe(novoUsuario.name); 

  const responseDelete = await request.delete(`${BASE_URL}/${user.id}`, {
    headers: {
      Authorization: `Bearer ${TOKEN}`,
      'Content-Type': 'application/json'
    },
  });

  const deletedUser = await assertOkResponse(responseDelete, 'Erro na requisição DELETE de usuário'); 

  // Validações básicas
  expect(responseDelete.status()).toBe(204);  
  
});

