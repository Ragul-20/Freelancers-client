const User = require("../models/user");
const bcrypt = require("bcryptjs");

const registerUser = async (req, res) => {
    try {
        const { name, email, password, age, role, skills, experience, portfolio } = req.body;

        const existingUser = await User.findOne({ email });

        if (existingUser) {
            return res.status(400).json({
                success: false,
                message: "Email already exists"
            });
        }

        const hashedPassword = await bcrypt.hash(password, 10);

        const data = new User({
            name,
            email,
            password: hashedPassword,
            age,
            role,
            skills,
            experience,
            portfolio
        });

        await data.save();

        res.status(200).json({
            success: true,
            message: "Registration successful.!"
        });

    } catch (error) {
        console.log(error);
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
}; 
const loginUser = async (req, res) => {
    try {
        const { email, password, role } = req.body;
        const user = await User.findOne({ email, role });
        if (!user) {
            return res.status(400).json({
                success: false,
                message: "Invalid email or role.."
            });
        }
        const validpassword = await bcrypt.compare(password, user.password);
        if (!validpassword) {
            return res.status(400).json({
                success: false,
                message: "Invalid password"
            });
        }
        res.status(200).json({
            success: true,
            message: "Login successful",
            role: user.role
        });

    } catch (error) {
        console.log(error);
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

module.exports = { registerUser, loginUser };