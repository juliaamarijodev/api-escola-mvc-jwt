
const { prisma } = require('../config/prisma');

// ======================================
// HANDLERS DE CURSOS
// ======================================

// LISTAR CURSOS
const listarCursos = async (req, res, next) => {
    try {
        const cursos = await prisma.curso.findMany({
            include: {
                alunos: true
            }
        });

        return res.status(200).json(cursos);

    } catch (erro) {
        return next(erro);
    }
};


// CRIAR CURSO
const criarCurso = async (req, res, next) => {
    try {
        const curso = await prisma.curso.create({
            data: req.body
        });

        return res.status(201).json(curso);

    } catch (erro) {
        return next(erro);
    }
};


// ATUALIZAR CURSO
const atualizarCurso = async (req, res, next) => {
    try {
        const id = Number(req.params.id);

        // Validar ID
        if (!Number.isInteger(id) || id <= 0) {
            return res.status(400).json({
                sucesso: false,
                erro: "O ID informado na URL deve ser um número inteiro positivo.",
                codigo: "ID_INVALIDO"
            });
        }

        // Verificar se o curso existe
        const cursoExistente = await prisma.curso.findUnique({
            where: { id }
        });

        if (!cursoExistente) {
            return res.status(404).json({
                sucesso: false,
                erro: "O registro solicitado não foi encontrado.",
                codigo: "NAO_ENCONTRADO"
            });
        }

        const curso = await prisma.curso.update({
            where: { id },
            data: req.body
        });

        return res.status(200).json(curso);

    } catch (erro) {
        return next(erro);
    }
};


// DELETAR CURSO
const deletarCurso = async (req, res, next) => {
    try {
        const id = Number(req.params.id);

        // Validar ID
        if (!Number.isInteger(id) || id <= 0) {
            return res.status(400).json({
                sucesso: false,
                erro: "O ID informado na URL deve ser um número inteiro positivo.",
                codigo: "ID_INVALIDO"
            });
        }

        // Verificar se o curso existe
        const cursoExistente = await prisma.curso.findUnique({
            where: { id }
        });

        if (!cursoExistente) {
            return res.status(404).json({
                sucesso: false,
                erro: "O registro solicitado não foi encontrado.",
                codigo: "NAO_ENCONTRADO"
            });
        }

        await prisma.curso.delete({
            where: { id }
        });

        return res.status(200).json({
            mensagem: "Curso removido do banco!"
        });

    } catch (erro) {
        return next(erro);
    }
};


module.exports = {
    listarCursos,
    criarCurso,
    atualizarCurso,
    deletarCurso
};
