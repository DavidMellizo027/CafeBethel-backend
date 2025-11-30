import User from '../models/User.js';
import jwt from 'jsonwebtoken';


const genToken = (id) => {
    return jwt.sign({ id }, process.env.JWT_SECRET,{
        expiresIn: process.env.JWT_EXPIRES_IN
    });
};


export const register = async (req, res) => {
    try{
        const {
            firstname,
            lastname,
            email,
            password,
            rol
        } = req.body;

        const exists = await User.findOne({ email });
        if (exists) return res.status(400).json({ msg: 'Email ya existe' });

        const user = await User.create({
            firstname,
            lastname,
            email,
            password,
            rol
        });

        res.json({
            msg: 'Usuario Creado',
            user,
            token: genToken(user._id)
        });
    } catch(err){
        res.status(500).json({ msg: 'Error al registrar' });
    };
};

export const login = async (req, res) => {
    try{
        const{
            email,
            password
        } = req.body;

        const user = await User.findOne({ email });
        if (!user) return res.status(400).json({ msg: 'Credenciales inválidas' });

        const match = await User.matchPassword(password);
        if (!match) return res.status(400).json({ msg: 'Contraseña incorrecta' });

        res.json({
            msg: 'Login exitoso',
            user,
            token: genToken(user._id)
        });
    } catch (err){
        res.status(500).json({ msg: 'Error en el login' });
    };
};

export const me = async (req, res) => {
    res.json(req.user);
};