const express = require("express")
const router = express.Router()
const gameController = require("../controllers/gameController")
const verifyJWT = require("../middleware/verifyJWT")

router.post("/",verifyJWT,gameController.startGame)
router.put("/",verifyJWT,gameController.updateWinner)

module.exports = router