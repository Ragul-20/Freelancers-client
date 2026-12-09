const express = require("express");
const router = express.Router();

const {
    getusers,
    getuserbyId,
    updateuserprofile,
    uploadProfilePhoto,
    getProfilePhoto
} = require("../controller/userController");

const authmiddleware = require("../middleware/authmiddleware");
const authorizedrole = require("../middleware/rolemiddleware");
const upload = require("../middleware/uploadmiddleware");

router.get("/getuserdata", authmiddleware, getuserbyId);

router.get(
    "/all",
    authmiddleware,
    authorizedrole("admin"),
    getusers
);

router.get(
    "/client",
    authmiddleware,
    authorizedrole("client"),
    (req, res) => {
        res.json({
            success: true,
            message: "Welcome to Client Dashboard"
        });
    }
);

router.get(
    "/freelancer",
    authmiddleware,
    authorizedrole("freelancer"),
    (req, res) => {
        res.json({
            success: true,
            message: "Welcome to Freelancer Dashboard"
        });
    }
);

router.get(
    "/admin",
    authmiddleware,
    authorizedrole("admin"),
    (req, res) => {
        res.json({
            success: true,
            message: "Welcome to Admin Dashboard"
        });
    }
);

router.patch(
    "/updateuserprofile",
    authmiddleware,
    updateuserprofile
);

router.post(
    "/upload-profile-photo",
    authmiddleware,
    upload.single("profilePhoto"),
    uploadProfilePhoto
);

router.get(
    "/get-profile-photo",
    authmiddleware,
    getProfilePhoto
);

module.exports = router;