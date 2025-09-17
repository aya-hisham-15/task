const { productsData } = require('../../models/Product')

const changeProductData = async (req, res) => {
    try {
        const { ProductName, ...updates } = req.body
        const updated = await productsData.findOneAndUpdate({ ProductName }, updates, { new: true })
        if (!updated) return res.status(404).json({ message: "Product not found" })
        return res.status(200).json(updated)
    } catch (err) {
        return res.status(500).json({ message: err.message })
    }
}

module.exports = { changeProductData }