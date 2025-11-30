import Order from '../models/Order.js';

export const createOrder = async(req, res) => {
    const {
        items,
        total,
        table,
        customerName,
    } = req.body;

    const order = await Order.create({
        items,
        total,
        table,
        customerName,
        createdBy: req.user._id
    });

    res.json(order)
};

export const getOrders = async( req, res ) => {
    const status = req.query.status;
    const filter = status ? {status} : {};

    const orders = await Order.find(filter).sort ({ createdAt: -1});
    res.json(orders);
};

export const updateOrderStatus = async(req, res) => {
    const order = await Order.findByIdAndUpdate( req.params.id, { status: req.body.status}, { new: true });
    res.json(order);
};