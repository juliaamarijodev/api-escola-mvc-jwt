
const express = require('express');
const router = express.Router();

const { validarDados } = require('../middlewares/validar');
const verificarToken = require('../middlewares/auth');

const {
    alunoSchema,
    alunoAtualizacaoParcialSchema
} = require('../schemas/escola.schema');

const {
    listarAlunos,
    buscarAlunoPorId,
    criarAluno,
    atualizarAluno,
    deletarAluno
} = require('../controllers/aluno.controller');

// ROTA PÚBLICA: CADASTRAR ALUNO
router.post('/', validarDados(alunoSchema), criarAluno);

// ROTAS PRIVADAS: EXIGEM TOKEN
router.get('/', verificarToken, listarAlunos);
router.get('/:id', verificarToken, buscarAlunoPorId);
router.put('/:id', verificarToken, validarDados(alunoSchema), atualizarAluno);
router.patch('/:id', verificarToken, validarDados(alunoAtualizacaoParcialSchema), atualizarAluno);
router.delete('/:id', verificarToken, deletarAluno);

module.exports = router;
