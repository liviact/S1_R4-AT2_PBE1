//importar o módulo do express para usar suas funcionalidade
const express = require("express");

//cria uma instância do express, que representa o aplicativo web
const app = express();
const fs = require("fs");

const PORT = 8081;

app.get("/usuarios", (req, res) => {
    try {
         const { nome } = req.query;
         // ler o arquivo JSON
         const dados = fs.readFileSync('./usuarios.json', 'utf-8');
         
         // conversão JSON em objeto JS
         let usuarios = JSON.parse(dados);
         resultado = usuarios.filter(usuario => usuario.nome.toLowerCase().includes(nome.toLowerCase()));
          //filter: filtra os dados que não correspondem a condição
            //toLowerCase: torna todas as fontes minusculas
           // includes: verifica se o texto pesquisado aparece o nome do produto

        res.status(200).json(resultado);
    } catch (error) {
        console.error("erro ao ler o arquivo JSON", error);
        res.status(500).send("erro interno no servidor!");
    };

});

app.listen(
    PORT, () => {
        console.log(`servidor de produtos rodando na porta ${PORT}`);
    }
);