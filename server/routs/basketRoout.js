const express = require("express")
const router = express.Router()
const basketController  = require("../controllers/bsketController")
const verifyJWT = require("../middleware/verifyJWT")

router.post("/",verifyJWT, basketController.addProduct)
router.delete("/",verifyJWT,basketController.deleteProduct)
router.put("/plus",verifyJWT,basketController.quantityPlus)
router.put("/minus",verifyJWT,basketController.quantityMinus)
router.get("/",verifyJWT,basketController.getAllBasket)

module.exports = router