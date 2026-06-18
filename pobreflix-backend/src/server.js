// Ponto de entrada da aplicação
// Aqui configuramos o Express, os middlewares e registramos as rotas

const express = require("express");
const cors = require("cors");
const movieRoutes = require("./routes/movieRoutes");

const app = express();
const PORT = process.env.PORT || 3000;

// Permite que o app React Native (em outro domínio/porta) acesse a API
// Em produção você deveria restringir a origem, mas para dev deixa aberto mesmo
app.use(cors());

// Faz o Express conseguir ler o body das requisições como JSON
app.use(express.json());

// Rota de health check — útil pra saber se a API está no ar
app.get("/", (req, res) => {
  res.json({
    status: "ok",
    message: "MovieVault API está rodando! 🎬",
    version: "1.0.0",
  });
});

// Registra todas as rotas de filmes com o prefixo /movies
app.use("/movies", movieRoutes);

// Middleware para rotas não encontradas — retorna 404 em JSON
// Coloca sempre por último, depois de todas as rotas
app.use((req, res) => {
  res.status(404).json({ error: `Rota ${req.method} ${req.path} não encontrada.` });
});

// Inicia o servidor e aguarda conexões
app.listen(PORT, () => {
  console.log(`\n🎬 MovieVault API rodando em http://localhost:${PORT}`);
  console.log(`📋 Endpoints disponíveis:`);
  console.log(`   GET    /movies        → listar todos`);
  console.log(`   GET    /movies/:id    → buscar um`);
  console.log(`   POST   /movies        → cadastrar`);
  console.log(`   PUT    /movies/:id    → atualizar`);
  console.log(`   DELETE /movies/:id    → remover\n`);
});
