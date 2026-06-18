// Aqui ficam definidas todas as rotas da API relacionadas a filmes
// Cada rota aponta para o método correspondente no controller
// Seguindo o padrão REST: GET, POST, PUT, DELETE

const { Router } = require("express");
const MovieController = require("../controllers/MovieController");

const router = Router();

// Listar todos os filmes
router.get("/", MovieController.index);

// Buscar um filme pelo ID
router.get("/:id", MovieController.show);

// Cadastrar um novo filme
router.post("/", MovieController.create);

// Atualizar um filme existente
router.put("/:id", MovieController.update);

// Remover um filme
router.delete("/:id", MovieController.destroy);

module.exports = router;
