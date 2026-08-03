const express = require("express");
const cors = require("cors");
require("dotenv").config();

// IMPORTANT : initialise Firebase
require("./config/firebase");

const app = express();
const notificationRoutes = require("./routes/notificationRoutes");

// Middlewares
app.use(cors());
app.use(express.json());
app.use("/api", notificationRoutes);

// Route de test
app.get("/", (req, res) => {
    res.json({
        success: true,
        message: "Bio2Pay Push Server is running 🚀"
    });
});

// Port
const PORT = process.env.PORT || 3000;

// Démarrage
app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});