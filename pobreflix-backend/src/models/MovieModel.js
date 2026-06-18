// O Model é o responsável por conversar com o banco de dados
// Aqui ficam todas as operações de leitura e escrita relacionadas a filmes
// Manter isso separado do controller facilita muito manutenção e testes

const db = require("../database/db");
const { randomUUID } = require("crypto");

const MovieModel = {
  // Garante que os dados estão frescos antes de qualquer leitura
  _sync() {
    db.read();
    return db.data.movies;
  },

  // Salva o estado atual no arquivo JSON
  _save() {
    db.write();
  },

  // Retorna todos os filmes, do mais recente pro mais antigo
  findAll() {
    const movies = this._sync();
    return [...movies].sort(
      (a, b) => new Date(b.created_at) - new Date(a.created_at)
    );
  },

  // Busca um único filme pelo ID (string UUID)
  findById(id) {
    const movies = this._sync();
    return movies.find((m) => m.id === id) || null;
  },

  // Cria um novo filme com ID único gerado automaticamente
  create({ title, director, genre, year, rating, watched, synopsis }) {
    const movies = this._sync();

    const newMovie = {
      id: randomUUID(),        // ID único gerado pelo Node — não depende de banco
      title,
      director,
      genre,
      year,
      rating: rating ?? null,
      watched: watched ?? false,
      synopsis: synopsis ?? null,
      created_at: new Date().toISOString(),
    };

    movies.push(newMovie);
    db.data.movies = movies;
    this._save();

    return newMovie;
  },

  // Atualiza os campos de um filme existente; retorna null se não encontrar
  update(id, fields) {
    const movies = this._sync();
    const index = movies.findIndex((m) => m.id === id);

    if (index === -1) return null;

    // Mesclamos os campos antigos com os novos — sobrescrevendo só o que veio
    movies[index] = { ...movies[index], ...fields };
    db.data.movies = movies;
    this._save();

    return movies[index];
  },

  // Remove um filme pelo ID; retorna true se deletou, false se não achou
  delete(id) {
    const movies = this._sync();
    const newMovies = movies.filter((m) => m.id !== id);

    if (newMovies.length === movies.length) return false; // não removeu nada

    db.data.movies = newMovies;
    this._save();
    return true;
  },
};

module.exports = MovieModel;
