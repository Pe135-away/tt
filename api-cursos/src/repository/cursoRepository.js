import { consultar } from '../config/database.js';

// Camada de acesso a dados: só conhece SQL, não conhece req/res.
export async function listarCursos() {
  return consultar(
    'SELECT id_curso, nome, area, nivel, modalidade FROM curso ORDER BY id_curso'
  );
}
