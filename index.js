<<<<<<< HEAD
const express = require("express");
const mongoose = require("mongoose");

const cors = require("cors");
require("dotenv").config();

const todoRoutes = require("./routes/todoRoutes.js");
const authRoutes = require("./routes/authRoutes.js");

const app = express();

const PORT = process.env.PORT||10000
app.use(cors({
    origin: "https://todo-frontend-33p8.onrender.com",
    methods: ["GET", "POST", "PUT", "DELETE"],
    allowedHeaders: ["Content-Type", "Authorization"]   
}));
app.use(express.json());

mongoose.connect(process.env.MONGO_URI).then(() => console.log("MongoDB connecte"))
    .catch(err => console.error("Erreur MongoDB:", err))
    app.use("/api/todos", todoRoutes)
    app.use("/api/auth", authRoutes)
    app.listen(PORT,() => console.log("Serveur demarre sur le port ", PORT));

    //"email": "testolyu@example.com",
=======
const express = require("express");
const mongoose = require("mongoose");

const cors = require("cors");
require("dotenv").config();

const todoRoutes = require("./routes/todoRoutes.js");
const authRoutes = require("./routes/authRoutes.js");

const app = express();

const PORT = process.env.PORT||10000
app.use(cors({
    origin: "https://todo-frontend-33p8.onrender.com",
    methods: ["GET", "POST", "PUT", "DELETE"],
    allowedHeaders: ["Content-Type", "Authorization"]   
}));
app.use(express.json());

mongoose.connect(process.env.MONGO_URI).then(() => console.log("MongoDB connecte"))
    .catch(err => console.error("Erreur MongoDB:", err))
    app.use("/api/todos", todoRoutes)
    app.use("/api/auth", authRoutes)
    app.listen(PORT,() => console.log("Serveur demarre sur le port ", PORT));

    //"email": "testolyu@example.com",
>>>>>>> 8089cf2 (fix cors)
    //"password": "Test123456"