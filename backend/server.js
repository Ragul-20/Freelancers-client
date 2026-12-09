
const express = require("express");
const cors = require("cors");
const dotenv = require("dotenv");

dotenv.config();

const connectDB = require("./config/db");
const authRoutes = require("./routes/authRoutes");
const userRoutes = require("./routes/userRoutes");
const errormiddleware = require("./middleware/errorhandlingmiddleware");
const ratelimitmiddleware = require("./middleware/ratelimitmiddleware");

const app = express();

app.set("trust proxy", 1);

const allowedOrigins = [
    "http://localhost:5173",
    process.env.CLIENT_URL
].filter(Boolean);

app.use(cors({
    origin: (origin, callback) => {
        if (!origin || allowedOrigins.includes(origin)) {
            return callback(null, true);
        }

        return callback(new Error("Not allowed by CORS"));
    },
    credentials: true
}));

app.use(express.json());

app.use(async (req, res, next) => {
    try {
        await connectDB();
        next();
    } catch (error) {
        next(error);
    }
});

app.use(ratelimitmiddleware);

app.use("/api/auth", authRoutes);
app.use("/api/users", userRoutes);

app.use(errormiddleware);

const PORT = process.env.PORT || 5001;

if (process.env.VERCEL !== "1" && require.main === module) {
    connectDB().catch((error) => {
        console.error("MongoDB connection error:", error.message);
    });

    app.listen(PORT, () => {
        console.log(`Server is running on port ${PORT}`);
    });
}

module.exports = app;
