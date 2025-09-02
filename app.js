// importar o módulo do express para usar suas funcionalidades
const express = require("express");
const fs = require("fs");
const app = express();
const PORT = 8081;

app.get("/eventos", (req, res) => {
  try {
    const { data } = req.query; 

    // ler o arquivo JSON
    const conteudo = fs.readFileSync("./eventos.json", "utf-8");

    // conversão JSON em objeto JS
    let eventos = JSON.parse(conteudo);

    // se veio data no query param, filtra
    let resultado = eventos;
    if (data) {
      resultado = eventos.filter(evento => evento.data === data);
    }

    res.status(200).json(resultado);
  } catch (error) {
    console.error("Erro ao ler o arquivo JSON", error);
    res.status(500).send("Erro interno no servidor!");
  }
});

// iniciar o servidor
app.listen(PORT, () => {
  console.log(`Servidor de eventos rodando na porta ${PORT}`);
});
