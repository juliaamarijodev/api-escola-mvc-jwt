
const express = require('express');
const router = express.Router();

const { validarDados } = require('../middlewares/validar');
const verificarToken = require('../middlewares/auth');

const {
    cursoSchema,
    cursoAtualizacaoParcialSchema
} = require('../schemas/escola.schema');

const {
    listarCursos,
    criarCurso,
    atualizarCurso,
    deletarCurso
} = require('../controllers/curso.controller');

// ROTA PÚBLICA
router.get('/', listarCursos);

// ROTAS PRIVADAS
router.post('/', verificarToken, validarDados(cursoSchema), criarCurso);
router.put('/:id', verificarToken, validarDados(cursoSchema), atualizarCurso);
router.patch('/:id', verificarToken, validarDados(cursoAtualizacaoParcialSchema), atualizarCurso);
router.delete('/:id', verificarToken, deletarCurso);

module.exports = router;
