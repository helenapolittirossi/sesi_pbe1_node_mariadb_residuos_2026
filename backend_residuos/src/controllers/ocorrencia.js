const db = require("../db");

// Listar todas as ocorrências
exports.listar = (req, res) => {
    db.query("SELECT * FROM ocorrencia", (erro, resultados) => {
        if (erro) {
            return res.status(500).json(erro);
        }

        res.json(resultados);
    });
};

// Buscar ocorrência por ID
exports.buscarPorId = (req, res) => {
    const id = req.params.id;

    db.query(
        "SELECT * FROM ocorrencia WHERE id = ?",
        [id],
        (erro, resultados) => {
            if (erro) {
                return res.status(500).json(erro);
            }

            res.json(resultados);
        }
    );
};

// Cadastrar ocorrência
exports.cadastrar = (req, res) => {
    const { usuarioId, local, tipoResiduo, nivelRisco, status } = req.body;

    db.query(
        "INSERT INTO ocorrencia (usuarioId, local, tipoResiduo, nivelRisco, status) VALUES (?, ?, ?, ?, ?)",
        [usuarioId, local, tipoResiduo, nivelRisco, status],
        (erro, resultado) => {
            if (erro) {
                return res.status(500).json(erro);
            }

            res.status(201).json({
                mensagem: "Ocorrência cadastrada com sucesso!",
                id: resultado.insertId
            });
        }
    );
};

// Atualizar ocorrência
exports.atualizar = (req, res) => {
    const id = req.params.id;
    const { usuarioId, local, tipoResiduo, nivelRisco, status } = req.body;

    db.query(
        "UPDATE ocorrencia SET usuarioId = ?, local = ?, tipoResiduo = ?, nivelRisco = ?, status = ? WHERE id = ?",
        [usuarioId, local, tipoResiduo, nivelRisco, status, id],
        (erro) => {
            if (erro) {
                return res.status(500).json(erro);
            }

            res.json({ mensagem: "Ocorrência atualizada com sucesso!" });
        }
    );
};

// Excluir ocorrência
exports.excluir = (req, res) => {
    const id = req.params.id;

    db.query(
        "DELETE FROM ocorrencia WHERE id = ?",
        [id],
        (erro) => {
            if (erro) {
                return res.status(500).json(erro);
            }

            res.json({ mensagem: "Ocorrência excluída com sucesso!" });
        }
    );
};

// Contagem total de ocorrências tratadas
exports.resumo = (req, res) => {
    db.query(
        "SELECT COUNT(*) AS totalTratados FROM ocorrencia WHERE status = 'Tratado'",
        (erro, resultados) => {
            if (erro) {
                return res.status(500).json(erro);
            }

            res.json(resultados[0]);
        }
    );
};