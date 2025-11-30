import express from 'express';
import dotenv from 'dotenv';
import cors from 'cors';
import connectDB from './utils/db.js';

import authRoutes from './routes/authRoutes.js';
import productRoutes from './routes/productRoutes.js';
import orderRoutes from './routes/orderRoutes.js';


dotenv.config();
connectDB();


const app = express();
app.use(cors());
app.use(express.json());


app.use('/api/auth', authRoutes);
app.use('/api/products', productRoutes);
app.use('/api/order', orderRoutes);


app.use((err, req, res, next) => {
    console.error("⚠️ Error:", err);
    res.status(500).json({ msg: 'Server error' });
});


const PORT = process.env.PORT || 5000;
app.listen (PORT, () => console.log(`Server runnig on ${PORT}`));