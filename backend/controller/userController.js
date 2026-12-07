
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

const updateuserprofile = async (req, res) => {
    try {
        const { name, email, age } = req.body;
        const update = {};
        if (name !== undefined) update.name = name;
        if (email !== undefined) update.email = email;
        if (age !== undefined) update.age = age;

        if (Object.keys(update).length === 0) {
            return res.status(400).json({
                success: false,
                message: "No valid fields provided for update"
            });
        }

        const updateduser = await User.findByIdAndUpdate(
            req.user.id,
            update,
            {
                returnDocument: "after",
                runValidators: true
            }
        ).select("-password");

        if (!updateduser) {
            return res.status(404).json({
                success: false,
                message: "User not found"
            });
        }

        return res.status(200).json({
            success: true,
            message: "User profile updated successfully",
            data: updateduser
        });
    } catch (error) {
        return res.status(500).json({
            success: false,
            message: error.message
        });
    }
};


module.exports = { getUsers, getUserData , updateuserprofile};
