const express = require("express");
const mongoose = require("mongoose");

// Création du serveur
const app = express();
const port = 3000;

// Middleware pour parser le JSON
app.use(express.json());

// Connexion MongoDB Atlas
const mongoURL =
  "mongodb+srv://waleedmamdal96_db_user:H2W5CvSqmlm1wiJU@cluster0.0sgh9a0.mongodb.net/books?retryWrites=true&w=majority";

mongoose
  .connect(mongoURL)
  .then(() => console.log("Connexion à MongoDB réussie !"))
  .catch((err) => console.error("Erreur de connexion à MongoDB :", err));

// Import des routes
const authRoutes = require("./models/routes/auth");
const booksRoutes = require("./models/routes/books");

// Routes API
app.use("/api/auth", authRoutes);
app.use("/api/books", booksRoutes);

// Route test
app.get("/", (req, res) => {
  res.send("Serveur en ligne et connecté à MongoDB Atlas !");
});

// Démarrage du serveur
app.listen(port, () => {
  console.log(`Serveur démarré sur le port ${port}`);
});
