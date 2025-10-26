// tests/comments.spec.ts
import { test, expect, APIResponse } from '@playwright/test';
import dotenv from 'dotenv';
import path from 'path';
import { faker } from '@faker-js/faker';

dotenv.config({ path: path.resolve(__dirname, '../.env') });

const BASE_URL = 'https://gorest.co.in/public/v2/comments';
const POSTS_URL = 'https://gorest.co.in/public/v2/posts';
const TOKEN = process.env.token!;
let novoComentario: any;

async function assertOkResponse(response: APIResponse, mensagem: string) {
  if (!response.ok()) {
    const body = await response.text();
    console.error(`❌ ${mensagem}`, body);
    throw new Error(`${mensagem} — Status ${response.status()}`);
  }
  console.log(`✅ ${mensagem} executada com sucesso`);
  return await response.json();
}

function gerarComentario(postId: number) {
  return {
    post_id: postId,
    name: faker.person.fullName(),
    email: faker.internet.email(),
    body: faker.lorem.sentences(2),
  };
}

test.describe('/comments CRUD', () => {

  test('POST - Criar comentário', async ({ request }) => {
    console.log('🔄 Criando comentário');

    // Busca um post existente
    const responsePosts = await request.get(POSTS_URL, {
      headers: { Authorization: `Bearer ${TOKEN}` }
    });
    const posts = await responsePosts.json();
    const postId = posts[0].id;

    novoComentario = gerarComentario(postId);

    const responsePost = await request.post(BASE_URL, {
      headers: { Authorization: `Bearer ${TOKEN}` },
      data: novoComentario
    });

    const comment = await assertOkResponse(responsePost, 'Criação de comentário');
    expect(comment.post_id).toBe(postId);
    expect(comment.email).toBe(novoComentario.email);
  });

  test('GET - Listar comentários', async ({ request }) => {
    console.log('🔄 Listando comentários');

    const response = await request.get(BASE_URL, {
      headers: { Authorization: `Bearer ${TOKEN}` }
    });

    const comments = await assertOkResponse(response, 'Listagem de comentários');
    expect(Array.isArray(comments)).toBeTruthy();
    expect(comments[0]).toHaveProperty('id');
    expect(comments[0]).toHaveProperty('body');
  });

  test('PUT - Atualizar comentário', async ({ request }) => {
    console.log('🔄 Atualizando comentário');

    // Cria novo comentário
    const postsResponse = await request.get(POSTS_URL, {
      headers: { Authorization: `Bearer ${TOKEN}` }
    });
    const posts = await postsResponse.json();
    const postId = posts[0].id;

    novoComentario = gerarComentario(postId);

    const commentResponse = await request.post(BASE_URL, {
      headers: { Authorization: `Bearer ${TOKEN}` },
      data: novoComentario
    });
    const comment = await commentResponse.json();

    const comentarioAtualizado = { ...novoComentario, body: faker.lorem.paragraph() };

    const responsePut = await request.put(`${BASE_URL}/${comment.id}`, {
      headers: { Authorization: `Bearer ${TOKEN}` },
      data: comentarioAtualizado
    });

    const commentUpdated = await assertOkResponse(responsePut, 'Atualização de comentário');
    expect(commentUpdated.body).toBe(comentarioAtualizado.body);
  });

  test('DELETE - Excluir comentário', async ({ request }) => {
    console.log('🔄 Excluindo comentário');

    // Cria novo comentário antes de deletar
    const postsResponse = await request.get(POSTS_URL, {
      headers: { Authorization: `Bearer ${TOKEN}` }
    });
    const posts = await postsResponse.json();
    const postId = posts[0].id;

    novoComentario = gerarComentario(postId);

    const commentResponse = await request.post(BASE_URL, {
      headers: { Authorization: `Bearer ${TOKEN}` },
      data: novoComentario
    });
    const comment = await commentResponse.json();

    const responseDelete = await request.delete(`${BASE_URL}/${comment.id}`, {
      headers: { Authorization: `Bearer ${TOKEN}` },
    });

    expect(responseDelete.status()).toBe(204);
    console.log('✅ Comentário excluído com sucesso');
  });

});
