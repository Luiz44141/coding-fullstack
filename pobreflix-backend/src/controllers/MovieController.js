// O Controller recebe as requisições HTTP, valida os dados,
// chama o Model certo e devolve a resposta pro cliente
// Ele é o "meio de campo" entre as rotas e o banco de dados

const MovieModel = require("../models/MovieModel");

const MovieController = {
  // GET /movies — lista todos os filmes da coleção
  index(req, res) {
    try {
      const movies = MovieModel.findAll();
      return res.json({ data: movies, total: movies.length });
    } catch (err) {
      console.error("Erro ao listar filmes:", err);
      return res.status(500).json({ error: "Não foi possível carregar os filmes." });
    }
  },

  // GET /movies/:id — detalhes de um filme específico
  show(req, res) {
    try {
      const movie = MovieModel.findById(req.params.id);

      if (!movie) {
        return res.status(404).json({ error: "Filme não encontrado." });
      }

      return res.json({ data: movie });
    } catch (err) {
      console.error("Erro ao buscar filme:", err);
      return res.status(500).json({ error: "Não foi possível buscar o filme." });
    }
  },

  // POST /movies — cadastra um novo filme na coleção
  create(req, res) {
    try {
      const { title, director, genre, year, rating, watched, synopsis } = req.body;

      // Validando os campos obrigatórios antes de qualquer coisa
      if (!title || !director || !genre || !year) {
        return res.status(400).json({
          error: "Os campos título, diretor, gênero e ano são obrigatórios.",
        });
      }

      // O cinema existe desde 1888 — não faz sentido aceitar anos anteriores
      const yearNum = parseInt(year, 10);
      if (isNaN(yearNum) || yearNum < 1888 || yearNum > new Date().getFullYear() + 5) {
        return res.status(400).json({ error: "Ano inválido." });
      }

      // Nota é opcional, mas se vier tem que estar entre 0 e 10
      if (rating !== undefined && rating !== null && rating !== "") {
        const ratingNum = parseFloat(rating);
        if (isNaN(ratingNum) || ratingNum < 0 || ratingNum > 10) {
          return res.status(400).json({ error: "A nota deve estar entre 0 e 10." });
        }
      }

      const movie = MovieModel.create({
        title: title.trim(),
        director: director.trim(),
        genre: genre.trim(),
        year: yearNum,
        rating: rating !== undefined && rating !== null && rating !== "" ? parseFloat(rating) : null,
        watched: !!watched,
        synopsis: synopsis ? synopsis.trim() : null,
      });

      return res.status(201).json({ data: movie, message: "Filme cadastrado com sucesso!" });
    } catch (err) {
      console.error("Erro ao criar filme:", err);
      return res.status(500).json({ error: "Não foi possível cadastrar o filme." });
    }
  },

  // PUT /movies/:id — atualiza os dados de um filme existente
  update(req, res) {
    try {
      const { title, director, genre, year, rating, watched, synopsis } = req.body;

      if (!title || !director || !genre || !year) {
        return res.status(400).json({
          error: "Os campos título, diretor, gênero e ano são obrigatórios.",
        });
      }

      const yearNum = parseInt(year, 10);
      if (isNaN(yearNum) || yearNum < 1888 || yearNum > new Date().getFullYear() + 5) {
        return res.status(400).json({ error: "Ano inválido." });
      }

      if (rating !== undefined && rating !== null && rating !== "") {
        const ratingNum = parseFloat(rating);
        if (isNaN(ratingNum) || ratingNum < 0 || ratingNum > 10) {
          return res.status(400).json({ error: "A nota deve estar entre 0 e 10." });
        }
      }

      const movie = MovieModel.update(req.params.id, {
        title: title.trim(),
        director: director.trim(),
        genre: genre.trim(),
        year: yearNum,
        rating: rating !== undefined && rating !== null && rating !== "" ? parseFloat(rating) : null,
        watched: !!watched,
        synopsis: synopsis ? synopsis.trim() : null,
      });

      if (!movie) {
        return res.status(404).json({ error: "Filme não encontrado." });
      }

      return res.json({ data: movie, message: "Filme atualizado com sucesso!" });
    } catch (err) {
      console.error("Erro ao atualizar filme:", err);
      return res.status(500).json({ error: "Não foi possível atualizar o filme." });
    }
  },

  // DELETE /movies/:id — remove um filme da coleção
  destroy(req, res) {
    try {
      const deleted = MovieModel.delete(req.params.id);

      if (!deleted) {
        return res.status(404).json({ error: "Filme não encontrado." });
      }

      // 204 No Content é o código REST correto para uma exclusão bem-sucedida
      return res.status(204).send();
    } catch (err) {
      console.error("Erro ao deletar filme:", err);
      return res.status(500).json({ error: "Não foi possível remover o filme." });
    }
  },
};

module.exports = MovieController;
