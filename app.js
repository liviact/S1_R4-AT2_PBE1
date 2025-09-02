const express = require("express");
const fs = require("fs");

const app = express();
const PORT = 8081;

// rota GET /livros
app.get("/produtos/:pagina", (req, res) => {
    try {

        const data = fs.readFileSync("produtos.json", "utf-8");
        let produtos = JSON.parse(data);


        const { pagina } = req.params;

        if (isNaN(pagina) || pagina < 1 || pagina > 3) {
            return res.status(404).send("valor inválido ou pagina inexistente!")
        }

        if (pagina == 1) {
            produtos= produtos.slice(0, 10);

        }
        if (pagina == 2) {
            produtos= produtos.slice(10, 20);
        }

        if (pagina == 3) {
             produtos= produtos.slice(20, 30);
        } 
        res.status(200).json(produtos);
    } catch (error) {
        console.error("erro ao ler produtos.json:", error);
        res.status(500).json({ erro: "erro ao ler os produtos" });
    } 
});

// iniciar servidor
app.listen(PORT, () => {
    console.log(`Servidor rodando na porta ${PORT}`);
});
