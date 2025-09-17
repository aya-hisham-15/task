const { productsData } = require('../../models/Product')

const getOneProduct = async (req, res) => {
    try {
        const { product } = req.params
        const oneProduct = await productsData.findOne({ ProductName: product })
        if (!oneProduct) return res.status(404).json({ message: "Product not found" })
        return res.status(200).json(oneProduct)
    } catch (err) {
        return res.status(500).json({ message: err.message })
    }
}

module.exports = { getOneProduct }