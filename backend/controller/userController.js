
const User = require("../models/user");

const getUsers = async (req, res, next) => {
    try {
        const users = await User.find().select("-password");

        return res.status(200).json({
            success: true,
            message: "Data fetched successfully",
            data: users
        });

    } catch (error) {
        next(error);
    }
};

const getUserData = async (req, res, next) => {
    try {
        const userdata = await User.findById(req.user.id).select("-password");

        if (!userdata) {
            return res.status(404).json({
                success: false,
                message: "User not found"
            });
        }

        return res.status(200).json({
            success: true,
            message: "User data fetched successfully",
            data: userdata
        });

    } catch (error) {
        next(error);
    }
};

module.exports = { getUsers, getUserData };
