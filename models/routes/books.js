const express = require("express");
const router = express.Router();

router.get("/", (req, res) => {
  res.json({ message: "Liste des livres" });
});

router.post("/", (req, res) => {
  res.json({ message: "Livre créé" });
});

module.exports = router;
