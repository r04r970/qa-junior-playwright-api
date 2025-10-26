// tests/posts.spec.ts
import { test, expect, APIResponse } from '@playwright/test';
import dotenv from 'dotenv';
import path from 'path';
import { faker } from '@faker-js/faker';

//#region Configuração .env
dotenv.config({ path: path.resolve(__dirname, '../.env') });

const BASE_URL = 'https://gorest.co.in/public/v2/posts';
const USERS_URL = 'https://gorest.co.in/public/v2/users';
const TOKEN = process.env.token!;
let novoPost: any;
//#endregion

//#region Função auxiliar de validação
async function assertOkResponse(response: APIResponse, mensagem: string) {
  if (!response.ok()) {
    const body = await response.text();
    console.error(`❌ ${mensagem}`, body);
    throw new Error(`${mensagem} — Status ${response.status()}`);
  }
  console.log(`✅ ${mensagem} executada com sucesso`);
  return await response.json();
}
//#endregion

//#region Gera dados fake de post
function gerarPost(userId: number) {
  return {
    user_id: userId,
    title: faker.lorem.sentence(),
    body: faker.lorem.paragraph(),
  };
}
//#endregion

test.describe('/posts CRUD', () => {

  test('POST - Criar post', async ({ request }) => {
    console.log('🔄 Criando novo post');

    // Primeiro cria um usuário (obrigatório para o post)
    const newUser = {
      name: faker.person.fullName(),
      gender: 'male',
      email: faker.internet.email(),
      status: 'active'
    };

    const responseUser = await request.post(USERS_URL, {
      headers: { Authorization: `Bearer ${TOKEN}` },
      data: newUser
    });
    const user = await assertOkResponse(responseUser, 'Criação de usuário');

    novoPost = gerarPost(user.id);

    const responsePost = await request.post(BASE_URL, {
      headers: { Authorization: `Bearer ${TOKEN}` },
      data: novoPost
    });

    const post = await assertOkResponse(responsePost, 'Criação de post');
    expect(post.user_id).toBe(user.id);
    expect(post.title).toBe(novoPost.title);
  });

  test('GET - Listar posts', async ({ request }) => {
    console.log('🔄 Listando posts');

    const response = await request.get(BASE_URL, {
      headers: { Authorization: `Bearer ${TOKEN}` }
    });

    const posts = await assertOkResponse(response, 'Listagem de posts');
    expect(Array.isArray(posts)).toBeTruthy();
    expect(posts[0]).toHaveProperty('id');
    expect(posts[0]).toHaveProperty('title');
  });

  test('PUT - Atualizar post', async ({ request }) => {
    console.log('🔄 Atualizando post');

    // Cria post inicial
    const userResponse = await request.get(USERS_URL, {
      headers: { Authorization: `Bearer ${TOKEN}` }
    });
    const users = await userResponse.json();
    const userId = users[0].id;

    novoPost = gerarPost(userId);

    const postResponse = await request.post(BASE_URL, {
      headers: { Authorization: `Bearer ${TOKEN}` },
      data: novoPost
    });

    const post = await postResponse.json();

    const postAtualizado = { ...novoPost, title: faker.lorem.sentence() };

    const responsePut = await request.put(`${BASE_URL}/${post.id}`, {
      headers: { Authorization: `Bearer ${TOKEN}` },
      data: postAtualizado
    });

    const postUpdated = await assertOkResponse(responsePut, 'Atualização de post');
    expect(postUpdated.title).toBe(postAtualizado.title);
  });

  test('DELETE - Excluir post', async ({ request }) => {
    console.log('🔄 Excluindo post');

    // Cria post antes de excluir
    const usersResponse = await request.get(USERS_URL, {
      headers: { Authorization: `Bearer ${TOKEN}` }
    });
    const users = await usersResponse.json();
    const userId = users[0].id;

    novoPost = gerarPost(userId);

    const postResponse = await request.post(BASE_URL, {
      headers: { Authorization: `Bearer ${TOKEN}` },
      data: novoPost
    });
    const post = await postResponse.json();

    const responseDelete = await request.delete(`${BASE_URL}/${post.id}`, {
      headers: { Authorization: `Bearer ${TOKEN}` },
    });

    expect(responseDelete.status()).toBe(204);
    console.log('✅ Post excluído com sucesso');
  });

});
