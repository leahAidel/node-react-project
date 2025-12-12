const Product = require("../modules/Product")

//create
const addProduct = async (req, res) => {
    const { name, price } = req.body
    if (!name || !price)
        return res.status(400).json({ message: "All fields are required" })

    const existProduct = await Product.findOne({ name })
    if (existProduct)
        return res.status(400).json({ message: "product is exist" })
    const product = await Product.create({ name, price })
    if (product)
        return res.status(201).json({ message: "created product" })
    return res.status(400).json({ message: "invalide product" })
}

//delete
const deleteProduct = async (req, res) => {
    const { _id } = req.params
    const product = await Product.findById(_id).exec()
    if (!product)
        return res.status(400).json({ message: "id not found" })
    await product.deleteOne()
    res.status(201).json({ message: "deleted product" })
}

//get all
const getAllProducts = async (req, res) => {
    const products = await Product.find().lean()
    if (!products)
        res.send("not found")
    res.json(products)
}

//update
const updateProduct = async (req, res) => {
    const { _id, name, price } = req.body
    if (!_id || !name)
        return res.status(400).json({ message: "fields are required" })
    const product = await Product.findById(_id)
    if (!product)
        return res.status(400).json({ message: "product not found" })

    product.name = name
    product.price = price

    await product.save()
    res.json(product)
}

//get by id
const getProductById = async (req, res) => {
    const _id = req.params
    const product = await Product.findById(_id)
    if (!product)
        return res.status(400).json({ message: "product not found" })
    res.json(product)
}
module.exports = { addProduct, deleteProduct, getAllProducts, getProductById, updateProduct }