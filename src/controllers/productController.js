import Product from '../models/Product.js';

export const getProducts = async (req, res) => {
    const products = await Product.find({ active: true});
    res.json(products);
};

export const createProduct = async (req, res) => {
    const product = await Product.create(req.body);
    res.json(product);
};

export const updateProduct = async (req, res) => {
    const product = await Product.findByIdAndUpdate(req.params.id, req.body, {
        new: true
    });
    res.json(product);
};

export const deleteProduct = async (req, res) => {
    await Product.findByIdAndDelete(req.params.id, req.body);
    res.json({ msg:'Producto eliminado'});
};