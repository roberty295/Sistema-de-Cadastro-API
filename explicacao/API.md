## “API” deste projeto (mock/local)

Este projeto não depende de backend. A “API” é uma camada local no `script.js` baseada em **LocalStorage**.

### Recurso: Usuários

Um usuário tem este shape (campos principais):

- `id` (string): identificador único
- `nome` (string)
- `email` (string)
- `senha` (string) — **apenas demo** (não é seguro em produção)
- `cargo` (string): `Usuário | Admin | Suporte`
- `status` (string): `Ativo | Inativo`
- `telefone` (string)
- `createdAt` (ISO string)

### Endpoints (equivalentes)

Como se fosse REST:

- `GET /users` → `readUsers()`
- `POST /users` → `upsertUser()` (cria)
- `PUT /users/:id` → `upsertUser()` (atualiza)
- `DELETE /users/:id` → `removeUser()`
- `DELETE /users` → botão “Limpar todos”

### Exportar / Importar

- Exportar: baixa um arquivo `usuarios.json` com o array.
- Importar: lê um JSON e **substitui** a base local.

### Observação importante

Em produção, **nunca** salve senhas em texto puro. O correto seria:

- Backend com autenticação
- Hash de senha (ex: bcrypt/argon2)
- Criptografia/transporte via HTTPS

