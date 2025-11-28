const express = require("express");
    const Router = express.Router();

    const lancheControllers = require("../controllers/lanche.controllers");


    Router.post("/lanches", lancheControllers.cadastrarLanche);
    Router.get("/lanche", lancheControllers.listarLanche);
    Router.put("/lanches", lancheControllers.atualizarLanche);
    Router.delete("/lanches/:id", lancheControllers.excluirLanche);
    Router.get("/lanche/faturamento", lancheControllers.totalFaturado);

    module.exports = Router;