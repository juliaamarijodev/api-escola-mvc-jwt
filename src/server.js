
require('dotenv').config();

const express = require('express');
const cors = require('cors');

const cursoRoutes = require('./routes/curso.routes');
const alunoRoutes = require('./routes/aluno.routes');

const errorHandler = require('./middlewares/errorHandler');

const { validarDados } = require('./middlewares/validar');
const { loginSchema } = require('./schemas/escola.schema');
const { verificarLogin } = require('./controllers/aluno.controller');

const app = express();
const PORTA = 3000;

// CONFIGURAÇÕES
app.use(cors());
app.use(express.json());

// ROTA PÚBLICA DE LOGIN
app.post('/login', validarDados(loginSchema), verificarLogin);

// ROTAS DA API
app.use('/cursos', cursoRoutes);
app.use('/alunos', alunoRoutes);

// MIDDLEWARE CENTRALIZADO DE ERROS
app.use(errorHandler);

// INICIAR SERVIDOR
app.listen(PORTA, () => {
    console.log(`Servidor MVC rodando na porta ${PORTA}`);
});
