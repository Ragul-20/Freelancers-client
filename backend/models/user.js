
const mongoose = require("mongoose");

const userSchema = new mongoose.Schema({
    name: {
        type: String,
        required: [true, "Name is required"],
        trim: true,
        minlength: [3, "Name must be at least 3 characters"]
    },

    email: {
        type: String,
        required: [true, "Email is required"],
        trim: true,
        lowercase: true,
        unique: true
    },

    password: {
        type: String,
        required: [true, "Password is required"],
        minlength: [8, "Password must be at least 8 characters"],
        trim: true
    },

    age: {
        type: Number,
        required: [true, "Age is required"],
        min: [18, "Age must be at least 18"]
    },

    role: {
        type: String,
        required: [true, "Role is required"],
        enum: {
            values: ["client", "freelancer", "admin"],
            message: "Invalid role"
        }
    },

    skills: {
        type: String,
        trim: true
    },

    experience: {
        type: String,
        trim: true
    },

    portfolio: {
        type: String,
        trim: true
    },

    profilePhotoKey: {
        type: String,
        default: null
    }
});

module.exports = mongoose.model("User", userSchema);
