const express = require('express'); 
const router = express.Router(); 

const { validarDados } = require('../middlewares/validar');
const { cursoSchema } = require('../schemas/escola.schema'); 
const { listarCursos, criarCurso } = require('../controllers/curso.controller');

router.get('/', listarCursos); 
router.post('/', validarDados(cursoSchema), criarCurso);
module.exports = router;