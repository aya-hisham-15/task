const { productsData } = require('../../models/Product')

const getAllProducts = async (req, res) => {
    try {
        const products = await productsData.find()
        return res.status(200).json(products)
    } catch (err) {
        return res.status(500).json({ message: err.message })
    }
}

module.exports = { getAllProducts }