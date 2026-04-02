const express = require("express");
const fs = require("fs");
const app = express();
const PORT = 3000;
const DB_PATH = "./database.json";

// Middleware para que Express entienda JSON
app.use(express.json());

// 1. Funciones de ayuda (Lógica de la "Base de Datos")
const readUsers = () => {
  try {
    if (!fs.existsSync(DB_PATH)) return [];
    const data = fs.readFileSync(DB_PATH, "utf8");
    return JSON.parse(data);
  } catch (error) {
    return [];n
  }
};

const saveUsers = (users) => {
  fs.writeFileSync(DB_PATH, JSON.stringify(users, null, 2));
};

// 2. Rutas de la API
app.get("/", (req, res) => {
  res.send("API funcionando. Usa /users para ver o agregar usuarios.");
});

app.get("/users", (req, res) => {
  const users = readUsers();
  res.json(users);
});

app.post("/users", (req, res) => {
  const users = readUsers();
  const newUser = req.body;
  
  users.push(newUser);
  saveUsers(users);
  
  res.status(201).json(newUser);
});

// 3. Encender el servidor
app.listen(PORT, () => {
  console.log(`🚀 Servidor listo en http://localhost:${PORT}`);
});