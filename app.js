const express = require("express");
const path = require("path");

const app = express();
const PORT = 5000;


function workingHoursMiddleware(req, res, next) {
  const now = new Date();
  const day = now.getDay(); // 0=Sunday, 1=Monday, ..., 6=Saturday
  const hour = now.getHours();

  if (day >= 1 && day <= 5 && hour >= 9 && hour < 17) {
    next(); 
  } else {
    res.send("<h1 style='text-align:center; color:red;'>⛔ الموقع متاح فقط من الإثنين حتى الجمعة (9h-17h)</h1>");
  }
}


app.use(workingHoursMiddleware);


app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));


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


app.listen(PORT, () => {
  console.log(`🚀 Server running on http://localhost:${PORT}`);
});
