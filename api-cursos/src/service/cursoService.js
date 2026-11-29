import * as cursoRepository from '../repository/cursoRepository.js';

// Camada de regras de negócio. Hoje só repassa a lista, mas é aqui que
// entrariam validações e regras nas próximas etapas do CRUD.
export async function listarCursos() {
  return cursoRepository.listarCursos();
}
