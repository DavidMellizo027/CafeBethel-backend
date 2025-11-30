import mongoose from 'mongoose';


const productShema = new mongoose.Schema({
    name: {
        type: String,
        require: true
    },
    price: {
        type: Number,
        require: true
    },
    category: {
        type: String
    },
    description: {
        type: String
    },
    stock: {
        type: Number,
        default: 0
    },
    image: {
        type: String,
    },
    active: {
        type: Boolean,
        default: true
    }
},{
    timestamps: true
});


export default mongoose.model('Product', productShema);