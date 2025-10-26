# 🧪 Prova Técnica Tagplus - QA (Parte 1 - API)

Este repositório contém a **primeira parte** da prova técnica para a vaga de **Analista de QA Júnior**, referente à automação de **testes de API REST** utilizando **Playwright** no site [GoRest](https://gorest.co.in/).

---

## 🎯 Objetivo

Avaliar a capacidade de:
- Criar testes automatizados para APIs REST.
- Escrever código limpo, organizado e com boas práticas.
- Validar corretamente respostas, status code e estrutura dos dados.
- Garantir que o CRUD de cada endpoint esteja funcionando conforme o esperado.
- Entregar uma automação funcional, legível e bem estruturada.

---

## 🧩 Endpoints e Verbas Testadas

Os testes cobrem os seguintes endpoints da API pública **GoRest**:

### 👤 `/users`
- `POST` → Criação de novo usuário.
- `GET` → Listagem de usuários.
- `PUT` → Atualização de usuário existente.
- `DELETE` → Exclusão de usuário.

### 📝 `/posts`
- `POST` → Criação de novo post vinculado a um usuário.
- `GET` → Listagem de posts.
- `PUT` → Atualização de um post existente.
- `DELETE` → Exclusão de post.

### 💬 `/comments`
- `POST` → Criação de novo comentário vinculado a um post.
- `GET` → Listagem de comentários.
- `PUT` → Atualização de comentário existente.
- `DELETE` → Exclusão de comentário.

---

## 🧠 Tecnologias Utilizadas

- [Node.js](https://nodejs.org/)
- [TypeScript](https://www.typescriptlang.org/)
- [Playwright](https://playwright.dev/docs/api-testing)
- [Faker.js](https://fakerjs.dev/) – geração de dados dinâmicos para os testes
- [dotenv](https://www.npmjs.com/package/dotenv) – leitura de variáveis de ambiente

---

## ⚙️ Estrutura do Projeto

```plaintext
📂 qa-junior-playwright-api
├── 📁 tests
│   ├── users.spec.ts      # Testes CRUD do endpoint /users
│   ├── posts.spec.ts      # Testes CRUD do endpoint /posts
│   └── comments.spec.ts   # Testes CRUD do endpoint /comments
├── 📄 playwright.config.ts # Configuração geral do Playwright
├── 📄 package.json         # Dependências e scripts NPM
├── 📄 tsconfig.json        # Configuração do TypeScript
└── 📄 .env.example         # Exemplo de variável de ambiente com token
```

---

## 🔑 Variáveis de Ambiente

O arquivo `.env` deve conter o **token de autenticação** para uso da API GoRest.

### 📄 Exemplo `.env`

```bash
token=seu_token_pessoal_gorest_aqui
```

> 💡 O token pode ser gerado gratuitamente em [https://gorest.co.in/consumer/login](https://gorest.co.in/consumer/login)

---

## 🚀 Instalação e Execução

### 🔧 Pré-requisitos

- Node.js **v18+**
- npm (instalado junto com Node.js)
- Token válido do GoRest configurado no arquivo `.env`

---

### 📦 Instalar Dependências

```bash
npm install
```

---

### ▶️ Executar os Testes

- Executar todos os testes de API:
```bash
npx playwright test
```

- Executar apenas o conjunto de testes de usuários:
```bash
npx playwright test tests/users.spec.ts
```

- Executar com visualização detalhada e logs:
```bash
npx playwright test --headed
```

- Gerar e abrir o relatório HTML:
```bash
npx playwright show-report
```

---

## 🧩 Estrutura e Boas Práticas Aplicadas

- **Validação de status code:**  
  Cada requisição é validada por meio da função auxiliar `assertOkResponse()`, que verifica `response.ok()` e lança exceções automaticamente em caso de falha.

- **Geração dinâmica de dados:**  
  Utilização da biblioteca `faker` para criar nomes, e-mails e textos únicos a cada execução, evitando duplicidades no GoRest.

- **Código modular e limpo:**  
  Cada endpoint foi separado em seu próprio arquivo (`users`, `posts`, `comments`), mantendo a organização e reuso de funções auxiliares.

- **Boas práticas de nomenclatura:**  
  Testes nomeados de forma descritiva (`POST - Criar usuário`, `PUT - Atualizar post`, etc).

- **Uso de dotenv:**  
  Garantia de segurança e flexibilidade no uso de tokens de autenticação.

---

## 🧾 Scripts Disponíveis

```json
"scripts": {
  "test:api": "playwright test tests",
  "test:users": "playwright test tests/users.spec.ts",
  "test:posts": "playwright test tests/posts.spec.ts",
  "test:comments": "playwright test tests/comments.spec.ts"
}
```

---

## 🌍 Ambiente de Teste

- Base URL: `https://gorest.co.in/public/v2`
- Autenticação: **Bearer Token**
- Conteúdo das requisições: **JSON**
- Cabeçalhos padrão:
  ```json
  {
    "Authorization": "Bearer {token}",
    "Content-Type": "application/json"
  }
  ```

---

## 📸 Relatórios e Evidências

Durante a execução, o Playwright gera automaticamente:

- 📁 `playwright-report` – relatório HTML interativo  
- 📁 `test-results` – traces e logs de execução  
- 📁 `videos` (opcional, se configurado no `playwright.config.ts`)  

Abra o relatório com:
```bash
npx playwright show-report
```

---

## 👤 Autor

**Rodrigo Barbosa**  
💼 Analista de QA | Automação de Testes API e E2E  
📍 Minas Gerais - Brasil  

---

## 📅 Prazo e Entrega

- **Prazo:** 3 dias corridos após o recebimento do teste.  
- **Parte:** 1️⃣ Testes de API – GoRest.  
- **Repositório:** [qa-junior-playwright-api](https://github.com/r04r970/qa-junior-playwright-api.git)

---

## ⚠️ Importante

O código foi desenvolvido de forma totalmente **autoral**, sem uso de ferramentas de geração automática de código.  
Atende às diretrizes de ética profissional e à **Lei nº 9.610/98 (Direitos Autorais)**.

---

## ✅ Resumo Final

- Testes completos dos endpoints `/users`, `/posts` e `/comments`.  
- Validação de CRUD, status code e estrutura dos dados.  
- Código modular, limpo e de fácil manutenção.  
- Execução automatizada via Playwright e geração de relatório HTML interativo.
