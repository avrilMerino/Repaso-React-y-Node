const express = require("express");
const mysql = require("mysql2");
const cors = require("cors");
const multer = require("multer");
const path = require("path");

const app = express();
app.use(cors());
app.use(express.json());
app.use("/uploads", express.static("uploads"));

const db = mysql.createConnection({
  host: "localhost",
  user: "root",
  password: "",
  database: "examen_react"
});

db.connect();

// CRUD
app.get("/api/usuarios", (req, res) => {
  db.query("SELECT * FROM usuarios", (err, result) => {
    res.json(result);
  });
});

app.post("/api/usuarios", (req, res) => {
  const { nombre } = req.body;
  db.query("INSERT INTO usuarios (nombre) VALUES (?)", [nombre]);
  res.send("Usuario creado");
});

app.delete("/api/usuarios/:id", (req, res) => {
  db.query("DELETE FROM usuarios WHERE id = ?", [req.params.id]);
  res.send("Usuario eliminado");
});

// MULTER
const storage = multer.diskStorage({
  destination: "./uploads",
  filename: (req, file, cb) => {
    cb(null, Date.now() + path.extname(file.originalname));
  }
});

const upload = multer({ storage });

app.post("/api/upload", upload.single("imagen"), (req, res) => {
  res.json({
    filename: req.file.filename,
    url: `http://localhost:4000/uploads/${req.file.filename}`
  });
});

app.listen(4000, () => console.log("Servidor en puerto 4000"));