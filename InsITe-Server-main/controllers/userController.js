const User = require("../models/User");

const updateTheme = async (req, res) => {
    const userId = req.params.id;
    const { theme } = req.body;

    if (!["light", "dark", "system"].includes(theme)) {
        return res.status(400).json({ message: "Invalid theme value" });
    }

    if (req.user.id !== userId && req.user.role !== "Admin") {
        return res.status(403).json({ message: "Forbidden" });
    }

    try {
        const user = await User.findByIdAndUpdate(
            userId,
            { theme },
            { new: true }
        ).select("-password");

        if (!user) return res.status(404).json({ message: "User not found" });

        res.json(user);
    } catch(err) {
        res.status(500).json({ message: "Server error" })
    }
};

module.exports = { updateTheme };