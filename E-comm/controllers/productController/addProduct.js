const { productsData } = require('../../models/Product')

const addProduct = async (req, res) => {
    try {
        const { ProductName, title, description, price } = req.body
        if (!ProductName || !title || !description || !price) {
            return res.status(400).json({ message: "All fields are required" })
        }
        const newProduct = new productsData({ ProductName, title, description, price })
        await newProduct.save()
        return res.status(201).json({ message: "Product added successfully" })
    } catch (err) {
        return res.status(500).json({ message: err.message })
    }
}

module.exports = { addProduct }