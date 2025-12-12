const mongoose = require("mongoose");
const basketSchema = new mongoose.Schema({
    userId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: true
    },
    products: [{
        productId: {
            type: mongoose.Schema.Types.ObjectId,
            ref: 'Product',
        },
        quantity: {
            type: Number,
            min: 1
        }
    }]
}, { timestamps: true })

module.exports = mongoose.model("Basket", basketSchema);