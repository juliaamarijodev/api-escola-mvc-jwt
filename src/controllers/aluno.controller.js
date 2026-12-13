
const { prisma } = require('../config/prisma');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken'); 

// ======================================
// HANDLERS DE ALUNOS
// ======================================


 // ======================================
 // HANDLERS DE ALUNOS
 // ======================================

// LISTAR ALUNOS
const listarAlunos = async (req, res, next) => {
    try {
        const alunos = await prisma.aluno.findMany({
            include: {
                curso: true
            }
        });

        // Não retornar a senha na resposta
        const alunosSemSenha = alunos.map(({ senha, ...aluno }) => aluno);

        return res.status(200).json(alunosSemSenha);

    } catch (erro) {
        return next(erro);
    }
};


// BUSCAR ALUNO POR ID
const buscarAlunoPorId = async (req, res, next) => {
    try {
        const id = Number(req.params.id);

        if (!Number.isInteger(id) || id <= 0) {
            return res.status(400).json({
                sucesso: false,
                erro: "O ID informado na URL deve ser um número inteiro positivo.",
                codigo: "ID_INVALIDO"
            });
        }

        const aluno = await prisma.aluno.findUnique({
            where: { id },
            include: {
                curso: true
            }
        });

        if (!aluno) {
            return res.status(404).json({
                sucesso: false,
                erro: "O registro solicitado não foi encontrado.",
                codigo: "NAO_ENCONTRADO"
            });
        }

        // Não retornar a senha na resposta
        const { senha, ...alunoSemSenha } = aluno;

        return res.status(200).json(alunoSemSenha);

    } catch (erro) {
        return next(erro);
    }
};


// CRIAR ALUNO
const criarAluno = async (req, res, next) => {
    try {
        const dadosAluno = { ...req.body };

        // Criptografar a senha antes de salvar
        if (dadosAluno.senha) {
            dadosAluno.senha = await bcrypt.hash(dadosAluno.senha, 10);
        }

        const aluno = await prisma.aluno.create({
            data: dadosAluno,
            include: {
                curso: true
            }
        });

        // Não retornar a senha na resposta
        const { senha, ...alunoSemSenha } = aluno;

        return res.status(201).json(alunoSemSenha);

    } catch (erro) {
        return next(erro);
    }
};



// VERIFICAR LOGIN E GERAR TOKEN JWT
const verificarLogin = async (req, res, next) => {
    try {
        const { email, senha } = req.body;

        const aluno = await prisma.aluno.findUnique({
            where: { email }
        });

        if (!aluno) {
            return res.status(401).json({
                sucesso: false,
                erro: "E-mail ou senha inválidos."
            });
        }

        // Comparar senha enviada com o hash armazenado
        const senhaValida = await bcrypt.compare(senha, aluno.senha);

        if (!senhaValida) {
            return res.status(401).json({
                sucesso: false,
                erro: "E-mail ou senha inválidos."
            });
        }

        // Gerar token com validade de 1 hora
        const token = jwt.sign(
            { id: aluno.id, email: aluno.email },
            process.env.JWT_SECRET,
            { expiresIn: '1h' }
        );

        return res.status(200).json({
            sucesso: true,
            mensagem: `Bem-vindo(a), ${aluno.nome}!`,
            token
        });

    } catch (erro) {
        return next(erro);
    }
};



// ATUALIZAR ALUNO
const atualizarAluno = async (req, res, next) => {
    try {
        const id = Number(req.params.id);

        if (!Number.isInteger(id) || id <= 0) {
            return res.status(400).json({
                sucesso: false,
                erro: "O ID informado na URL deve ser um número inteiro positivo.",
                codigo: "ID_INVALIDO"
            });
        }

        // Verificar se o aluno existe
        const alunoExistente = await prisma.aluno.findUnique({
            where: { id }
        });

        if (!alunoExistente) {
            return res.status(404).json({
                sucesso: false,
                erro: "O registro solicitado não foi encontrado.",
                codigo: "NAO_ENCONTRADO"
            });
        }

        // Separar a senha dos demais dados
        const { senha, ...dadosAtualizacao } = req.body;

        // Criptografar somente se uma nova senha foi enviada
        if (senha !== undefined) {
            dadosAtualizacao.senha = await bcrypt.hash(senha, 10);
        }

        const aluno = await prisma.aluno.update({
            where: { id },
            data: dadosAtualizacao,
            include: {
                curso: true
            }
        });

        // Não retornar a senha na resposta
        const { senha: senhaOculta, ...alunoSemSenha } = aluno;

        return res.status(200).json(alunoSemSenha);

    } catch (erro) {
        return next(erro);
    }
};


// DELETAR ALUNO
const deletarAluno = async (req, res, next) => {
    try {
        const id = Number(req.params.id);

        if (!Number.isInteger(id) || id <= 0) {
            return res.status(400).json({
                sucesso: false,
                erro: "O ID informado na URL deve ser um número inteiro positivo.",
                codigo: "ID_INVALIDO"
            });
        }

        // Verificar se o aluno existe
        const alunoExistente = await prisma.aluno.findUnique({
            where: { id }
        });

        if (!alunoExistente) {
            return res.status(404).json({
                sucesso: false,
                erro: "O registro solicitado não foi encontrado.",
                codigo: "NAO_ENCONTRADO"
            });
        }

        await prisma.aluno.delete({
            where: { id }
        });

        return res.status(200).json({
            mensagem: "Aluno removido do banco!"
        });

    } catch (erro) {
        return next(erro);
    }
};


// EXPORTAR FUNÇÕES
module.exports = {
    listarAlunos,
    buscarAlunoPorId,
    criarAluno,
    atualizarAluno,
    deletarAluno,
    verificarLogin
};
