const { prisma } = require('../config/prisma');

// ======================================
// HANDLERS DE ALUNOS
// ======================================

// LISTAR ALUNOS
const listarAlunos = async (req, res) => {
    try {
        const alunos = await prisma.aluno.findMany({
            include: {
                curso: true
            }
        });

        return res.status(200).json(alunos);

    } catch (erro) {
        console.error(erro);
        return res.status(500).json({
            erro: "Erro ao listar alunos."
        });
    }
};


// BUSCAR ALUNO POR ID
const buscarAlunoPorId = async (req, res) => {
    try {
        const aluno = await prisma.aluno.findUnique({
            where: {
                id: Number(req.params.id)
            },
            include: {
                curso: true
            }
        });

        if (!aluno) {
            return res.status(404).json({
                erro: "Aluno não encontrado."
            });
        }

        return res.status(200).json(aluno);

    } catch (erro) {
        console.error(erro);
        return res.status(500).json({
            erro: "Erro ao buscar aluno."
        });
    }
};


// CRIAR ALUNO
const criarAluno = async (req, res) => {
    try {
        const aluno = await prisma.aluno.create({
            data: req.body,
            include: {
                curso: true
            }
        });

        return res.status(201).json(aluno);

    } catch (erro) {
        if (erro.code === 'P2003') {
            return res.status(400).json({
                erro: "O cursoId informado não existe!"
            });
        }

        if (erro.code === 'P2002') {
            return res.status(400).json({
                erro: "Este e-mail já está cadastrado!"
            });
        }

        console.error(erro);
        return res.status(500).json({
            erro: "Erro ao criar aluno."
        });
    }
};


// ATUALIZAR ALUNO
const atualizarAluno = async (req, res) => {
    try {
        const id = Number(req.params.id);

        const aluno = await prisma.aluno.update({
            where: {
                id: id
            },
            data: req.body,
            include: {
                curso: true
            }
        });

        return res.status(200).json(aluno);

    } catch (erro) {
        if (erro.code === 'P2025') {
            return res.status(404).json({
                erro: "Aluno não encontrado."
            });
        }

        if (erro.code === 'P2002') {
            return res.status(400).json({
                erro: "Este e-mail já está cadastrado!"
            });
        }

        if (erro.code === 'P2003') {
            return res.status(400).json({
                erro: "O cursoId informado não existe!"
            });
        }

        console.error(erro);
        return res.status(500).json({
            erro: "Erro ao atualizar aluno."
        });
    }
};


// DELETAR ALUNO
const deletarAluno = async (req, res) => {
    try {
        const id = Number(req.params.id);

        await prisma.aluno.delete({
            where: {
                id: id
            }
        });

        return res.status(200).json({
            mensagem: "Aluno removido do banco!"
        });

    } catch (erro) {
        if (erro.code === 'P2025') {
            return res.status(404).json({
                erro: "Aluno não encontrado."
            });
        }

        console.error(erro);
        return res.status(500).json({
            erro: "Erro ao deletar aluno."
        });
    }
};

module.exports = {
    listarAlunos,
    buscarAlunoPorId, 
    criarAluno,
    atualizarAluno,
    deletarAluno
}