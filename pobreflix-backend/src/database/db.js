// Aqui configuramos o banco de dados usando lowdb — uma biblioteca
// simples que guarda tudo em um arquivo JSON local.
// É perfeito pra projetos como esse: sem instalação extra, sem configs complicadas.

const { LowSync, JSONFileSync } = require("lowdb");
const path = require("path");
const fs = require("fs");

// O arquivo JSON vai ficar na raiz do projeto
const DB_PATH = path.join(__dirname, "..", "..", "db.json");

// Garante que o arquivo existe com estrutura válida antes de o lowdb ler
if (!fs.existsSync(DB_PATH)) {
  fs.writeFileSync(DB_PATH, JSON.stringify({ movies: [] }, null, 2));
}

// Adaptador que lê e escreve no arquivo JSON de forma síncrona
const adapter = new JSONFileSync(DB_PATH);

// Inicializa o banco com a estrutura padrão
const db = new LowSync(adapter, { movies: [] });

// Lê o arquivo e garante que a estrutura básica está presente
db.read();
if (!Array.isArray(db.data?.movies)) {
  db.data = { movies: [] };
  db.write();
}

console.log("✅ Banco JSON conectado em:", DB_PATH);

module.exports = db;
