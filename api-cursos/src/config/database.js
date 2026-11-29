import sqlite3 from 'sqlite3';
import path from 'node:path';
import fs from 'node:fs';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const pastaBanco = path.join(__dirname, '..', '..', 'database');
const caminhoBanco = path.join(pastaBanco, 'cursos.db');

// garante que a pasta do banco existe antes de abrir o arquivo
fs.mkdirSync(pastaBanco, { recursive: true });

const sqlite = sqlite3.verbose();

export const db = new sqlite.Database(caminhoBanco, (erro) => {
  if (erro) {
    console.error('Erro ao conectar no SQLite:', erro.message);
    return;
  }
  console.log('Conectado ao banco SQLite3.');
});

/** Executa um SELECT e devolve todas as linhas (Promise). */
export function consultar(sql, parametros = []) {
  return new Promise((resolve, reject) => {
    db.all(sql, parametros, (erro, linhas) => {
      if (erro) return reject(erro);
      resolve(linhas);
    });
  });
}

/** Executa INSERT/UPDATE/DELETE/CREATE (Promise). */
export function executar(sql, parametros = []) {
  return new Promise((resolve, reject) => {
    db.run(sql, parametros, function (erro) {
      if (erro) return reject(erro);
      resolve({ lastID: this.lastID, changes: this.changes });
    });
  });
}

// Cria a tabela exatamente como no modelo enviado pelo professor.
await executar(`
  CREATE TABLE IF NOT EXISTS curso (
    id_curso   INTEGER PRIMARY KEY AUTOINCREMENT NOT NULL UNIQUE,
    nome       TEXT NOT NULL,
    area       TEXT NOT NULL,
    nivel      TEXT NOT NULL,
    modalidade TEXT NOT NULL
  )
`);
