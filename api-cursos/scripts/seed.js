import { consultar, executar, db } from '../src/config/database.js';

// Popula a tabela com cursos de exemplo (só se estiver vazia).
const [{ total }] = await consultar('SELECT COUNT(*) AS total FROM curso');

if (total > 0) {
  console.log(`A tabela já tem ${total} curso(s). Nada a fazer.`);
} else {
  const cursos = [
    ['Análise e Desenvolvimento de Sistemas', 'Tecnologia', 'Tecnólogo', 'Presencial'],
    ['Engenharia Civil', 'Engenharia', 'Graduação', 'Presencial'],
    ['Administração', 'Gestão', 'Graduação', 'EAD'],
    ['Data Science', 'Tecnologia', 'Pós-graduação', 'EAD'],
  ];
  for (const c of cursos) {
    await executar(
      'INSERT INTO curso (nome, area, nivel, modalidade) VALUES (?, ?, ?, ?)',
      c
    );
  }
  console.log(`${cursos.length} cursos inseridos.`);
}

db.close();
