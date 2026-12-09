const { prisma } = require('../config/prisma');

// ======================================
// HANDLERS DE CURSOS
// ======================================

// LISTAR CURSOS
const listarCursos = async (req, res) => {
    try {
        const cursos = await prisma.curso.findMany({
            include: {
                alunos: true
            }
        });

        return res.status(200).json(cursos);

    } catch (erro) {
        console.error(erro);
        return res.status(500).json({
            erro: "Erro ao listar cursos."
        });
    }
};


// CRIAR CURSO
const criarCurso = async (req, res) => {
    try {
        const curso = await prisma.curso.create({
            data: req.body
        });

        return res.status(201).json(curso);

    } catch (erro) {
        if (erro.code === 'P2002') {
            return res.status(400).json({
                erro: "Esse curso já existe!"
            });
        }

        console.error(erro);
        return res.status(500).json({
            erro: "Erro ao criar curso."
        });
    }
};


module.exports = {
    listarCursos,
    criarCurso
}