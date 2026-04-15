const express = require("express");
const app = express();

app.use(express.urlencoded({ extended: true }));

// GET routes
app.get("/", (req, res) => {
    res.send("Home Page");
});

app.get("/about", (req, res) => {
    res.send("About Page");
});

app.get("/contact", (req, res) => {
    res.send("Contact Page");
});

// Form route
app.get("/form", (req, res) => {
    res.send('<form method="POST" action="/login"> <button> Login </button> </form>'
    );
});
//POST route
app.post("/login", (req, res) => {
    res.send("Login Done");
});

app.listen(3000, () => {
    console.log("Server running at http://localhost:3000");
});