
require("dotenv").config();

const express = require("express");
const cors = require("cors");

const connectDB = require("./config/db");
const authRoutes = require("./routes/authRoutes");
const userRoutes = require("./routes/userRoutes");
const errormiddleware = require("./middleware/errorhandlingmiddleware");
const apiLimiter = require("./middleware/ratelimitmiddleware");

const app = express();

app.set("trust proxy", 1);

const allowedOrigins = [
    "http://localhost:5173",
    "https://freelancers-client-5rwgm5akx-raguls-projects-ee1ba161.vercel.app",
    "https://freelancers-client.vercel.app",
    process.env.CLIENT_URL || "",
    ...(process.env.CLIENT_URLS || "").split(",")
]
    .filter(Boolean)
    .map(origin => origin.trim().replace(/\/+$/, ""));

app.use(
    cors({
        origin: (origin, callback) => {
            if (!origin || allowedOrigins.includes(origin)) {
                return callback(null, true);
            }

            console.log("Blocked CORS origin:", origin);
            return callback(new Error("Not allowed by CORS"));
        },
        credentials: true,
        methods: ["GET", "POST", "PUT", "PATCH", "DELETE", "OPTIONS"],
        allowedHeaders: ["Content-Type", "Authorization"]
    })
);

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(apiLimiter);

app.get("/", (req, res) => {
    res.status(200).json({
        success: true,
        message: "Freelancers Backend is running successfully!"
    });
});

app.use(async (req, res, next) => {
    try {
        await connectDB();
        next();
    } catch (error) {
        next(error);
    }
});

app.use("/api/auth", authRoutes);
app.use("/api/users", userRoutes);

app.use(errormiddleware);

if (require.main === module && process.env.VERCEL !== "1") {
    const PORT = process.env.PORT || 5001;

    app.listen(PORT, () => {
        console.log(`Server running on port ${PORT}`);
    });
}

module.exports = app;
