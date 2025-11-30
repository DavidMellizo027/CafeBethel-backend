import mongoose from 'mongoose';
import bcrypt from 'bcryptjs';


const userSchema = mongoose.Schema({
    firstname: {
        type: String,
        require: true
    },
    lastname: {
        type: String,
        require: true
    },
    email: {
        type: String,
        require: true,
        unique: true
    },
    password: {
        type: String,
        require: true
    },
    rol: {
        type: String,
        enum: ['admin', 'mesero','cocina'],
        default: 'mesero'
    }
},{
    timestamps: true
});


userSchema.pre ('save', async function(next){
    if(!this.isModified ('password')) return next();
    const salt = await bcrypt.genSalt(10);
    this.password = await bcrypt.hash(this.password, salt);
    next();
});


userSchema.methods.matchPassword = async function(entered){
    return await bcrypt.compare(entered, this.password);
};


export default mongoose.model('User', userSchema);