
const express = require("express");
const router = express.Router();

const { getUsers, getUserData } = require("../controller/userController");

const authmiddleware = require("../middleware/authmiddleware");
const authorizedrole = require("../middleware/rolemiddleware");

router.get("/getuserdata", authmiddleware, getUserData);

router.get("/all", authmiddleware, authorizedrole("admin"), getUsers);

router.get("/client", authmiddleware, authorizedrole("client"), (req, res) => {
    res.json({ success: true, message: "Welcome to Client Dashboard" });
});

router.get("/freelancer", authmiddleware, authorizedrole("freelancer"), (req, res) => {
    res.json({ success: true, message: "Welcome to Freelancer Dashboard" });
});

router.get("/admin", authmiddleware, authorizedrole("admin"), (req, res) => {
    res.json({ success: true, message: "Welcome to Admin Dashboard" });
});

router.patch(
    "/updateuserprofile",
    authmiddleware,
    authorizedrole("admin"),
    updateuserprofile
);

module.exports = router;
