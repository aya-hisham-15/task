const express = require("express");
const router = express.Router();
const { checkReq } = require("../middleware/check")

const { addProduct } = require('../controllers/productController/addProduct');
const { getAllProducts } = require('../controllers/productController/getAllProducts');
const{changeProductData} = require('../controllers/productController/changeProductData')
const {deleteProduct} = require('../controllers/productController/deleteProduct')
const {getOneProduct} = require('../controllers/productController/getOneProduct')

router.post('/add-product', checkReq, addProduct)
router.delete('/delete-product', checkReq, deleteProduct)
router.put('/change-data', checkReq, changeProductData)
router.get('/all-product', getAllProducts)
router.get('/:product', getOneProduct)


module.exports = router;