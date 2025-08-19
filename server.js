const express = require("express");
const path = require("path");

const app = express();
const PORT = 3000;

// Middleware: check working hours (Mon-Fri, 9h–17h)
app.use((req, res, next) => {
  const date = new Date();
  const day = date.getDay(); // 0 = Sunday, 6 = Saturday
  const hour = date.getHours();

  if (day >= 1 && day <= 5 && hour >= 9 && hour < 17) {
    next(); // allow request
  } else {
    res.send("⛔ Désolé, l’application est disponible seulement du Lundi au Vendredi, de 9h à 17h.");
  }
});

// Setup template engine (EJS)
app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));

// Serve static files (CSS)
app.use(express.static(path.join(__dirname, "public")));

// Routes
app.get("/", (req, res) => {
  res.render("home");
});

app.get("/services", (req, res) => {
  res.render("services");
});

app.get("/contact", (req, res) => {
  res.render("contact");
});

// Start server
app.listen(PORT, () => {
  console.log(`🚀 Server running at http://localhost:${PORT}`);
});
