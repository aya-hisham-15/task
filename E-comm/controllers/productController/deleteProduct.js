const { productsData } = require('../../models/Product')

const deleteProduct = async (req, res) => {
    try {
        const { ProductName } = req.body
        const deleted = await productsData.findOneAndDelete({ ProductName })
        if (!deleted) return res.status(404).json({ message: "Product not found" })
        return res.status(200).json({ message: "Product deleted successfully" })
    } catch (err) {
        return res.status(500).json({ message: err.message })
    }
}

module.exports = { deleteProduct }