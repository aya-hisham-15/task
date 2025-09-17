const { usersData } = require('../../models/User');
const bcrypt = require('bcrypt');

const changePassword = async (req, res) => {
    try {
        const { username, password, confirm_password } = req.body;

        if (!username || !password || !confirm_password) {
            return res.status(400).json({ message: "All fields are required" });
        }

        if (password !== confirm_password) {
            return res.status(400).json({ message: "Passwords do not match" });
        }

        const user = await usersData.findOne({ username });
        if (!user) {
            return res.status(404).json({ message: "User not found" });
        }

        const hashedPassword = await bcrypt.hash(password, 10);
        user.password = hashedPassword
        await user.save();

        return res.status(200).json({ message: "Password changed successfully" })
    } catch (error) {
        return res.status(500).json({ message: error.message })
    }
}

module.exports = { changePassword }