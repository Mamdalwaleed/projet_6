const express = require("express");
const router = express.Router();

// Route de connexion
router.post("/login", (req, res) => {
  res.send("Login route fonctionnelle");
});

// Route d'inscription
router.post("/register", (req, res) => {
  res.send("Register route fonctionnelle");
});

module.exports = router;
