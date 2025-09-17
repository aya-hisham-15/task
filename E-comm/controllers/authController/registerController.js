const User = require('../../models/User')
const Otp = require('../../models/otp')
const jwt = require('jsonwebtoken');
const bcrypt = require('bcrypt');
const { SendEmailToUser } = require('../../utils/mailSender');

const register= async (req, res) => {
    try {
        const { firstName, lastName, username, email, password, phone } = req.body;
        if (!firstName || !lastName || !username || !email || !password || !phone) {
            return res.status(400).json({ message: 'All fields are required' });
        }
        const checkUser = await User.findOne({ $or: [{ username: username }, { email: email }] });
        if (checkUser) {
            if (checkUser.username === username) {
                return res.status(400).json({ message: "Username already exists" });
            } else if (checkUser.email === email) {
                return res.status(400).json({ message: "Email already exists" });
            }
        }
        if (password.length < 8) {
            return res.status(400).json({ message: "Password must be at least 8 characters" });
        }
        let checkEmail = email.split('@'); 
        if (!['gmail.com', 'yahoo.com', 'hotmail.com'].includes(checkEmail[1])) {
            return res.status(400).json({ message: "Email must be Gmail, Yahoo, or Hotmail" });
        }
        const hashPassword = await bcrypt.hash(password, 10),
            newUser = new User({
                firstName,
                lastName,
                username: username.toLowerCase(),
                email: email.toLowerCase(),
                password: hashPassword,
                phone
            });
        await newUser.save();
        const otpCode = Math.floor(100000 + Math.random() * 900000);
                const addOtp = new Otp(
                    {
                        email,
                        otp: otpCode
                    });
                await addOtp.save();
                await SendEmailToUser(email, "Email Verification", `Your verification code is ${otpCode}`);
                return res.status(200).json({ message: 'Register Done please verify your email' })
        
    }
    catch (error) {
        return res.status(500).json({ message: error.message })
    }
}

module.exports = { register }