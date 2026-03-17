// Leonardo Bazarin Junior RGM: 7138241
const express = require("express");
const app = express();

app.get("/:leonardo", (req, res) => {
  const { leonardo } = req.params

  res.status(200).json({
    mensagem: `Seja Bem vindo ${leonardo}`
  })
});

app.get("/teste", (req, res) => {
  res.send("Olá Mundo!");
});

app.listen(3003, () => {
  console.log("Servidor On");
});