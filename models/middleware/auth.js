module.exports = (req, res, next) => {
  // Middleware factice pour test
  console.log("Middleware Auth activé");
  next();
};
