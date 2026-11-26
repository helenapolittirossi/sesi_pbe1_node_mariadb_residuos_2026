const express = require("express");
const router = express.Router();

const usuario = require("./controllers/usuario");
const ocorrencia = require("./controllers/ocorrencia");

// Rotas de usuários
router.get("/usuarios", usuario.listar);
router.get("/usuarios/:id", usuario.buscarPorId);
router.post("/usuarios", usuario.cadastrar);
router.put("/usuarios/:id", usuario.atualizar);
router.delete("/usuarios/:id", usuario.excluir);
router.post("/login", usuario.login);

// Rotas de ocorrências
router.get("/ocorrencias", ocorrencia.listar);
router.get("/ocorrencias/:id", ocorrencia.buscarPorId);
router.post("/ocorrencias", ocorrencia.cadastrar);
router.put("/ocorrencias/:id", ocorrencia.atualizar);
router.delete("/ocorrencias/:id", ocorrencia.excluir);

// Resumo de ocorrências tratadas
router.get("/ocorrencias/resumo/tratados", ocorrencia.resumo);

module.exports = router;