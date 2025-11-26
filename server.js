const express = require("express");
const app = express();

app.use(express.json());

// ROTA PRINCIPAL
app.get("/", (req, res) => {
    res.json({ mensagem: "API com Express funcionando!" });
});

// ROTAS DE ALUNOS
const alunosRoutes = require("./routes/alunosRoutes");
app.use("/alunos", alunosRoutes);

// INICIAR SERVIDOR
const PORTA = 3000;
app.listen(PORTA, () => {
    console.log(`Servidor rodando em http://localhost:${PORTA}`);
});