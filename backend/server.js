require("dotenv").config();

const express = require("express");
const cors = require("cors");

const connectDB =
    require("./config/db");

const contactRoutes =
    require("./routes/contactRoutes");

const authRoutes =
    require("./routes/authRoutes");


const app = express();


// =========================
// Middleware
// =========================

app.use(cors());

app.use(express.json());


// =========================
// Database
// =========================

connectDB();


// =========================
// Test Route
// =========================

app.get("/", (req, res) => {

    res.json({

        success: true,

        message:
            "Sona Milkii backend is running!"

    });

});


// =========================
// API Routes
// =========================

app.use(
    "/api",
    contactRoutes
);

app.use(
    "/api",
    authRoutes
);


// =========================
// Start Server
// =========================

const PORT =
    process.env.PORT || 3000;

app.listen(
    PORT,
    "0.0.0.0",
    () => {

        console.log(
            `Backend running on port ${PORT}`
        );

    }
);