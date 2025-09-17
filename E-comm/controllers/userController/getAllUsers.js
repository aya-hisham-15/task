const { usersData } = require('../../models/User');

const getAllUsers = async (req, res) => {
    try {
        const { username, password } = req.body;

        if (!username || !password) {
            return res.status(400).json({ message: "All fields are required" });
        }

        const users = await usersData.find().select("-password"); // Exclude passwords

        return res.status(200).json({ users });
    } catch (error) {
        return res.status(500).json({ message: error.message });
    }
}

module.exports = {getAllUsers}