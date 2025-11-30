import mongoose from 'mongoose';


const orderItemSchema = new mongoose.Schema({
    product: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Product',
        require: true
    },
    name: {
        type: String,
        require: true
    },
    price: {
        type: Number,
        require: true
    },
    qty: {
        type: Number,
        require: true,
        default: 1
    },
    notes: {
        type: String
    }
});


const orderSchema = new mongoose.Schema({
    items: [
        orderItemSchema
    ],
    total: {
        type: Number,
        require: true
    },
    status: {
        type: String,
        enum: ['pendiente', 'en preparacion', 'listo', 'completado'],
        default: 'pendiente'
    },
    table: {
        type: String,
    },
    customerName: {
        type: String,
    },
    createdBy:{
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User'
    }
},{ timestamps: true });

export default mongoose.model('Order', orderSchema)