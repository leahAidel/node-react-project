require("dotenv").config()
const express = require("express")
const cors = require("cors")
const mongoose = require("mongoose")   
const corsOptions = require("./config/corsOptions")
const connectDB = require("./config/dbConn")
const app = express()
const PORT = process.env.PORT || 1400

connectDB()

app.use(cors(corsOptions))
app.use(express.json())
app.use(express.static("public"))

app.get("/", (req, res) => {
    res.send("home page")
})
app.use("/api/user",require("./routs/userRout"))
app.use("/api/product",require("./routs/productRout"))
app.use("/api/basket",require("./routs/basketRoout"))
app.use("/api/game",require("./routs/gameRout"))

mongoose.connection.once('open', () => {
    console.log('Connected to MongoDB')
    app.listen(PORT, () => console.log(`Server running on port ${PORT}`))
})

mongoose.connection.on('error', err => {
    console.log(err)
})