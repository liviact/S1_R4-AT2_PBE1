const express = require("express");
const fs = require("fs");

const app = express();
const PORT = 8081;

// rota GET /livros
app.get("/livros", (req, res) => {
  try {
  
    const data = fs.readFileSync("livros.json", "utf-8");
    let livros = JSON.parse(data);

    
    const { titulo, autor, ano } = req.query;

    // filtrar por título (ignorar maiúsculas/minúsculas)
    if (titulo) {
      livros = livros.filter(livro =>
        livro.titulo.toLowerCase().includes(titulo.toLowerCase())
      );
    }

    // filtrar por autor (ignorar maiúsculas/minúsculas)
    if (autor) {
      livros = livros.filter(livro =>
        livro.autor.toLowerCase().includes(autor.toLowerCase())
      );
    }

    // filtrar por ano (a partir do ano informado)
    if (ano) {
      const anoNumero = parseInt(ano);
      if (!isNaN(anoNumero)) {
        livros = livros.filter(livro => livro.ano >= anoNumero);
      }
    }

    res.status(200).json(livros);
  } catch (error) {
    console.error("erro ao ler livros.json:", error);
    res.status(500).json({ erro: "erro ao ler os livros" });
  }
});

// iniciar servidor
app.listen(PORT, () => {
  console.log(`Servidor rodando na porta ${PORT}`);
});
