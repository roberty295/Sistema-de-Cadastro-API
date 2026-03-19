## Sistema de Cadastro (Dark Glass)

Este projeto é um **CRUD de usuários no navegador**, com visual **dark glass** e armazenamento em **LocalStorage**.

### Funcionalidades

- **Cadastrar** usuário (nome, e-mail, senha, cargo, status, telefone)
- **Editar** e **remover** usuário
- **Buscar** (nome/e-mail), **filtrar** (status) e **ordenar**
- **Exportar** JSON (`usuarios.json`)
- **Importar** JSON (substitui o banco local)
- **Tema** (alternância simples)

### Onde os dados ficam

- **LocalStorage** (chave): `usuarios.v2`
- Formato: um array JSON de objetos do tipo usuário

### Estrutura do projeto

- `index.html`: layout e componentes
- `style.css`: tema dark glass (vidro)
- `script.js`: regras do app (estado, render, ações, LocalStorage)
- `explicacao/`: documentação (este arquivo)

### Como rodar

Abra o `index.html` no navegador.

Se quiser usar um servidor local (recomendado para desenvolvimento), pode usar qualquer servidor estático.

