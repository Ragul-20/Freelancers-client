const express = require("express");
const router = express.Router();
const { registerUser, loginUser, getUsers } = require("../controller/userController");
const authmiddleware = require("../middleware/authmiddleware");
const authorizedrole = require("../middleware/rolemiddleware");

router.post("/register", registerUser);
router.post("/login", loginUser);

router.get("/client", authmiddleware, authorizedrole("client"), (req, res) => {
    res.status(200).json({
        success: true,
        message: "Welcome to Client Dashboard"
    });
});
router.get("/freelancer", authmiddleware, authorizedrole("freelancer"), (req, res) => {
    res.status(200).json({
        success: true,
        message: "Welcome to Freelancer Dashboard"
    });
});
router.get("/admin", authmiddleware, authorizedrole("admin"), (req, res) => {
    res.status(200).json({
        success: true,
        message: "Welcome to Admin Dashboard"
    });
});

router.get("/all", authmiddleware, authorizedrole("admin"), getUsers);

module.exports = router;