
const User = require("../models/user");
const bcrypt = require("bcryptjs");
const JWT = require("jsonwebtoken");

const registerUser = async (req, res, next) => {
    try {
        const { name, email, password, age, role, skills, experience, portfolio } = req.body || {};

        if (!name || !email || !password || age == null || age === "" || !role) {
            return res.status(400).json({
                success: false,
                message: "All required fields must be provided"
            });
        }

        if (typeof password !== "string" || password.length < 8) {
            return res.status(400).json({
                success: false,
                message: "Password must be at least 8 characters"
            });
        }

        const numericAge = Number(age);
        if (!Number.isFinite(numericAge)) {
            return res.status(400).json({
                success: false,
                message: "Valid age is required"
            });
        }

        const normalizedEmail = String(email).trim().toLowerCase();
        const existingUser = await User.findOne({ email: normalizedEmail });

        if (existingUser) {
            return res.status(409).json({
                success: false,
                message: "User already exists"
            });
        }

        if (!["client", "freelancer"].includes(role)) {
            return res.status(400).json({
                success: false,
                message: "Invalid registration role"
            });
        }

        const hashedPassword = await bcrypt.hash(password, 10);

        const data = new User({
            name,
            email: normalizedEmail,
            password: hashedPassword,
            age: numericAge,
            role,
            skills,
            experience,
            portfolio
        });

        await data.save();

        return res.status(201).json({
            success: true,
            message: "Registration successful",
            data: {
                id: data._id,
                name: data.name,
                email: data.email,
                age: data.age,
                role: data.role
            }
        });

    } catch (error) {
        if (error.code === 11000) {
            return res.status(409).json({
                success: false,
                message: "Email already exists"
            });
        }

        next(error);
    }
};

const loginUser = async (req, res, next) => {
    try {
        const { email, password, role } = req.body || {};

        if (!email || !password || !role) {
            return res.status(400).json({
                success: false,
                message: "Email, password, and role are required"
            });
        }

        const normalizedEmail = String(email).trim().toLowerCase();
        const user = await User.findOne({ email: normalizedEmail, role });

        if (!user) {
            return res.status(404).json({
                success: false,
                message: "Invalid email or role"
            });
        }

        const validPassword = await bcrypt.compare(password, user.password);

        if (!validPassword) {
            return res.status(400).json({
                success: false,
                message: "Incorrect password"
            });
        }

        const token = JWT.sign(
            {
                id: user._id,
                role: user.role
            },
            process.env.JWT_SECRET,
            {
                expiresIn: process.env.JWT_EXPIRES || "1d"
            }
        );

        return res.status(200).json({
            success: true,
            message: "Login successful",
            token,
            user: {
                id: user._id,
                name: user.name,
                email: user.email,
                age: user.age,
                role: user.role
            }
        });

    } catch (error) {
        next(error);
    }
};

module.exports = { registerUser, loginUser };
