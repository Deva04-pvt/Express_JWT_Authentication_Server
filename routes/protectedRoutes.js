const express = require("express");
const { isAuthenticated, isAuthorized } = require("../middleware/authMiddleware");
const { changePassword } = require("../controllers/authControllers");
const router = express.Router();

router.post("/me", isAuthenticated, (req, res) => {
    res.status(200).json({
        success: true,
        message: "Welcome to the Server",
        userInfo: req.userInfo
    })
})

router.post("/authorized", isAuthenticated, isAuthorized, (req, res) => {
     res.status(200).json({
       success: true,
       message: "User Authorized to access this resource.",
       userInfo: req.userInfo,
     });
})

router.patch("/change-password", isAuthenticated, changePassword)

module.exports = router