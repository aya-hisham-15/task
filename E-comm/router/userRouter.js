const express = require("express");
const router = express.Router();
const { checkReq } = require("../middleware/check")
const { deleteUser } = require('../controllers/userController/deleteUser');
const { changePassword } = require('../controllers/userController/changePassword');
const {getAllUsers} = require('../controllers/userController/getAllUsers')


router.delete('/delete',checkReq, deleteUser);
router.put('/change-password',checkReq, changePassword);
router.get('/all',checkReq, getAllUsers);



module.exports = router;