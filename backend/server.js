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

app.use(cors());
app.use(express.json());

connectDB();

app.use(ratelimitmiddleware);
app.use("/api/auth", authRoutes);
app.use("/api/users", userRoutes);

app.use(errormiddleware);

app.listen(5001, () => {
    console.log("Server is running on port 5001");
});