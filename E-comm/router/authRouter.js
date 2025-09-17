const express = require("express");
const router = express.Router();
const {register} = require('../controllers/authController/registerController')
const {login} = require('../controllers/authController/loginController')



router.post('/register', register);
router.post('/login', login);


module.exports = router;