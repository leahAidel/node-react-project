const Basket = require("../modules/Basket")

// add product
const addProduct = async (req, res) => {
    //קבל את המוצר מהבקשה
    const {productId} = req.body
    
    if(!productId){
        return res.status(400).json({message:"Product ID is required"})
    }
    const userId = req.user._id
    
    if (!userId) {
        return res.status(400).json({ message: "User ID is required" });
    }
    let basket = await Basket.findOne({ userId })
    //אם אין סל קניות למשתמש, צור סל חדש
    if (!basket)
        basket = await Basket.create({ userId, products: [] })

    //בדוק אם המוצר כבר קיים בסל
    const haveProduct = basket.products.find(p => p.productId.toString() === productId.toString())
    //אם המוצר קיים, הגדל את הכמות ב-1, אחרת הוסף אותו עם כמות 1    
    if (haveProduct){
        haveProduct.quantity += 1
    }
        
    else
        basket.products.push({ productId, quantity: 1 })

    basket = await basket.save()
    res.status(201).json(basket.products)
}

//deleate product
const deleteProduct = async (req, res) => {
    const { productId } = req.body
    const userId = req.user._id
    if (!userId) {
        return res.status(400).json({ message: "User ID is required" });
    }
    let basket = await Basket.findOne({ userId })
    if (!basket)
        return res.status(400).json({ message: "basket is not defind" })

    basket.products = basket.products.filter(p => p.productId.toString() != productId.toString())
    await basket.save()
    res.status(201).json(basket.products)
}

//quantity upp
const quantityPlus = async (req, res) => {
    const { productId } = req.body
    const userId = req.user._id
    if (!userId) {
        return res.status(400).json({ message: "User ID is required" });
    }
    let basket = await Basket.findOne({ userId })
    if (!basket)
        return res.status(400).json({ message: "basket is not defind" })

    const findProduct = basket.products.find(p => p.productId.toString() === productId.toString())
    if (!findProduct) {
        return res.status(400).json({ message: "product is not defind" })
    }
    findProduct.quantity += 1
    await basket.save()
    res.status(201).json(basket.products)
}

//quantity minus
const quantityMinus = async (req, res) => {
    const { productId } = req.body
    const userId = req.user._id
    if (!userId) {
        return res.status(400).json({ message: "User ID is required" });
    }
    let basket = await Basket.findOne({ userId })
    if (!basket)
        return res.status(400).json({ message: "basket is not defind" })

    const findProduct = basket.products.find(p => p.productId.toString() === productId.toString())
    if (!findProduct) {
        return res.status(400).json({ message: "product is not defind" })
    }
    if (findProduct.quantity >= 1)
        findProduct.quantity -= 1

    await basket.save()
    res.status(201).json(basket.products)
}

//get all products
const getAllBasket = async (req, res) => {
    const userId = req.user._id
    if (!userId) {
        return res.status(400).json({ message: "User ID is required" });
    }
    let basket = await Basket.findOne({ userId:userId }).populate("products.productId")
    if (!basket)
        return res.status(400).json({ message: "basket is not defind" })

    res.status(201).json(basket.products)
}

module.exports = { addProduct, deleteProduct, quantityPlus, quantityMinus, getAllBasket }