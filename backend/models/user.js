const mongoose = require("mongoose");

const userSchema = new mongoose.Schema({
    name: String,
    email: String,
    password: String,
    age: Number,
    role: String,
    skills: String,
    experience: String,
    portfolio: String
});

module.exports = mongoose.model("User", userSchema);