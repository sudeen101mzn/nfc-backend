const mongoose = require('mongoose');

const transactionSchema = new mongoose.Schema({
    user: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: true
    },

    type: {
        type: String,
        enum: ['tap-in', 'tap-out'],
        required: true
    },

    fare: {
        type: Number,
        default: 0
    }

}, { timestamps: true });

module.exports = mongoose.model('Transaction', transactionSchema);