const mongoose = require('mongoose');

const orderSchema = new mongoose.Schema({
    userId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: true
    },

    items: [
        {
            foodId: String,
            name: String,
            price: Number,
            image: String,
            quantity: Number
        }
    ],

    address: {
        type: String,
        required: true
    },

    description: String,

    paymentMethod: {
        type: String,
        default: 'Cash on Delivery'
    },

    status: {
        type: String,
        enum: ['Pending', 'Delivered', 'Completed'],
        default: 'Pending'
    },

    createdAt: {
        type: Date,
        default: Date.now
    }
});

module.exports = mongoose.model('Order', orderSchema);
