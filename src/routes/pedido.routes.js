const express = require("express");
const Router = express.Router();

const pedidoControllers = require("../controllers/pedido.controllers");

Router.post("/pedidos", pedidoControllers.cadastrarPedido);
Router.get("/pedido", pedidoControllers.listarPedido);
Router.put("/pedidos", pedidoControllers.atualizarPedido);
Router.delete("/pedidos/:id", pedidoControllers.excluirPedido);
Router.get("/pedido/produto", pedidoControllers.TotalPedidosPorProdutos);

module.exports = Router;