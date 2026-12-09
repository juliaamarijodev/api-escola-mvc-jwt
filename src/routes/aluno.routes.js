
const express = require('express');
const router = express.Router();

const { validarDados } = require('../middlewares/validar');
const { alunoSchema } = require('../schemas/escola.schema');
const {
    listarAlunos,
    buscarAlunoPorId,
    criarAluno,
    atualizarAluno,
    deletarAluno
} = require('../controllers/aluno.controller');

// LISTAR TODOS OS ALUNOS
router.get('/', listarAlunos);

// BUSCAR ALUNO POR ID
router.get('/:id', buscarAlunoPorId);

// CRIAR ALUNO
router.post('/', validarDados(alunoSchema), criarAluno);

// ATUALIZAR ALUNO
router.put('/:id', validarDados(alunoSchema), atualizarAluno);

// DELETAR ALUNO
router.delete('/:id', deletarAluno);

module.exports = router;
