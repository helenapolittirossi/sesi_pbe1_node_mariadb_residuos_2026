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
- `docs/`: diagramas do projeto.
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

## Diagramas
Os diagramas do projeto estão disponíveis na pasta `docs/`.