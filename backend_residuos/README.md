# Backend - Gestão de Resíduos

## Descrição

Projeto desenvolvido para monitorar ocorrências de descarte irregular de resíduos, permitindo cadastrar usuários, realizar login e gerenciar ocorrências.

## Tecnologias utilizadas

- Node.js
- Express
- MariaDB
- MySQL2
- Insomnia

## Estrutura do projeto

- `db/`: script de criação do banco de dados.
- `docs/`: diagramas e prints dos testes.
- `src/controllers/`: funções de usuários e ocorrências.
- `src/db.js`: conexão com o banco de dados.
- `src/routes.js`: rotas da API.
- `server.js`: inicialização do servidor.

## Funcionalidades

- Cadastro, consulta, atualização e exclusão de usuários.
- Login de usuários.
- Cadastro, consulta, atualização e exclusão de ocorrências.
- Consulta do total de ocorrências tratadas.

## Como executar

1. Instalar as dependências com `npm install`.
2. Criar o banco de dados executando o arquivo `db/script.sql` no MariaDB.
3. Conferir as configurações de conexão em `src/db.js`.
4. Iniciar o servidor com `npm start`.
5. Acessar a API em `http://localhost:3000`.

## Testes

Os testes das rotas foram realizados utilizando o Insomnia, verificando as operações de usuários, login e ocorrências.

### Teste 01 — Listar usuários

![Teste 01](https://github.com/helenapolittirossi/sesi_pbe1_node_mariadb_residuos_2026/blob/main/backend_residuos/docs/teste_01_listar_usuarios.png)

### Teste 02 — Cadastrar usuário

![Teste 02](https://github.com/helenapolittirossi/sesi_pbe1_node_mariadb_residuos_2026/blob/main/backend_residuos/docs/teste_02_cadastrar_usuario.png)

### Teste 03 — Login

![Teste 03](https://github.com/helenapolittirossi/sesi_pbe1_node_mariadb_residuos_2026/blob/main/backend_residuos/docs/teste_03_login.png)

### Teste 04 — Listar ocorrências

![Teste 04](https://github.com/helenapolittirossi/sesi_pbe1_node_mariadb_residuos_2026/blob/main/backend_residuos/docs/teste_04_listar_ocorrencias.png)

### Teste 05 — Cadastrar ocorrência

![Teste 05](https://github.com/helenapolittirossi/sesi_pbe1_node_mariadb_residuos_2026/blob/main/backend_residuos/docs/teste_05_cadastrar_ocorrencia.png)

### Teste 06 — Atualizar ocorrência

![Teste 06](https://github.com/helenapolittirossi/sesi_pbe1_node_mariadb_residuos_2026/blob/main/backend_residuos/docs/teste_06_atualizar_ocorrencia.png)

### Teste 07 — Resumo de ocorrências tratadas

![Teste 07](https://github.com/helenapolittirossi/sesi_pbe1_node_mariadb_residuos_2026/blob/main/backend_residuos/docs/teste_07_resumo_tratados.png)

### Teste 08 — Excluir ocorrência

![Teste 08](https://github.com/helenapolittirossi/sesi_pbe1_node_mariadb_residuos_2026/blob/main/backend_residuos/docs/teste_08_excluir_ocorrencia.png)

### Teste 09 — Atualizar usuário

![Teste 09](https://github.com/helenapolittirossi/sesi_pbe1_node_mariadb_residuos_2026/blob/main/backend_residuos/docs/teste_09_atualizar_usuario.png)

### Teste 10 — Excluir usuário

![Teste 10](https://github.com/helenapolittirossi/sesi_pbe1_node_mariadb_residuos_2026/blob/main/backend_residuos/docs/teste_10_excluir_usuario.png)

## Diagramas

### Diagrama MER/DER

![DER de Gestão de Resíduos](https://github.com/helenapolittirossi/sesi_pbe1_node_mariadb_residuos_2026/blob/main/backend_residuos/docs/der_residuos.png)