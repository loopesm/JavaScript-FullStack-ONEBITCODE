// PACOTES UTILIZADOS
const express = require("express");
const path = require("path");
const router = require("./routes");

// CONFIGURAÇÃO DO EXPRESS
const app = express();

// CONFIGURAÇÃO DO EJS
app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));

// CONFIGURAÇÃO DOS ARQUIVOS ESTÁTICOS
app.use(express.static('public')) // PASTA ONDE SERÃO ARMAZENADOS

// CONFIGURAÇÃO PARA LEITURA DOS FORMULARIOS
app.use(express.urlencoded({extended: true}))

// USANDO O ARQUIVO DE "ROTAS DA APLICAÇÃO" QUE FOI CRIADO SEPARADAMENTE = ROUTES.JS
app.use(router)


// CONFIGURAÇÃO DE PORTA DO SERVIDOR
const PORT = process.env.PORT || 3000;
app.listen(PORT, () =>
  console.log(`Servidor Iniciado!\nRodando em http://localhost:${PORT}/ `)
);
