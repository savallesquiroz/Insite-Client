const express = require("express");
const router = express.Router();
const { updateTheme } = require("../controllers/userController");
const authenticateToken = require('../middleware/authMiddleware');

router.patch("/:id/theme", authenticateToken, updateTheme);

module.exports = router;