const express = require("express");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());
const users = [];

app.get("/", (req, res) => {
  res.send("ScoutLink API rodando 🚀");
});

app.post("/register", (req, res) => {
  const { email, password } = req.body;

  const userExists = users.find(u => u.email === email);

  if (userExists) {
    return res.status(400).json({ message: "Usuário já existe" });
  }

  users.push({ email, password });

  res.json({ message: "Usuário criado com sucesso" });
});

app.post("/login", (req, res) => {
  const { email, password } = req.body;

  const user = users.find(
    u => u.email === email && u.password === password
  );

  if (!user) {
    return res.status(400).json({ message: "Login inválido" });
  }

  res.json({ message: "Login ok 🚀" });
});

app.listen(3000, () => {
  console.log("Servidor rodando na porta 3000");
});