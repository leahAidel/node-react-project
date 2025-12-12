const express = require("express")
const router = express.Router()
const productController = require("../controllers/productContoller")
const verifyJWT = require("../middleware/verifyJWT")

router.get("/", verifyJWT, productController.getAllProducts)
router.get("/:_id", verifyJWT, productController.getProductById)
router.post("/", verifyJWT, productController.addProduct)
router.delete("/:_id", verifyJWT, productController.deleteProduct)
router.put("/", verifyJWT, productController.updateProduct)

module.exports = router 