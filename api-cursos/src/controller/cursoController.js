import * as cursoService from '../service/cursoService.js';

// Camada HTTP: lê a requisição, chama o service e define o status da resposta.
export async function listarCursos(req, res) {
  try {
    const cursos = await cursoService.listarCursos();
    // lista vazia também é sucesso: 200 com array vazio
    return res.status(200).json(cursos);
  } catch (erro) {
    console.error('Erro ao listar cursos:', erro);
    return res.status(500).json({ mensagem: 'Erro interno ao listar os cursos.' });
  }
}
