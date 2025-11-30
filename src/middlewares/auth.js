import jwt from 'jsonwebtoken';
import User from '../models/User.js';


export const protect = async( req, res, next ) => {
    const auth = req.headers.authorization;

    if(!auth?.startWith('Bearer '))
        return req.status(401).json({ msg: 'No token'});

    try {
        const token = auth.split('')[1];
        const payload =jwt.verify(token , proces.env.JWT_SECRET);

        req.user = await User.findById(payload.id).select('-password');
        if(!req.user) return res.status(404).json({ msg: 'User no encontrado'});

        next();
    } catch(e){
        res.status(401).json({ msg: 'Token inválido'})
    }
};


export const authorize = (...roles) => (req, res, next) =>{
    if(!roles.includes(req.user.role))
        return res.status(403).json({ msg: 'No tienes permiso'});

    next();
};