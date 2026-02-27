const express = require('express');
const jwt = require('jsonwebtoken');
const User = require('../models/User');
const { protegerRuta } = require('../middleware/authMiddlewareNEW');

const router = express.Router();

/**
 * POST /api/auth/register
 * Registrar un nuevo usuario
 */
router.post('/register', async (req, res, next) => {
    try {
        const { username, email, password } = req.body;

        // Validar campos requeridos
        if (!username || !email || !password) {
            return res.status(400).json({
                error: 'Campos incompletos',
                mensaje: 'Todos los campos son obligatorios'
            });
        }

        // Verificar si el usuario ya existe
        const usuarioExistente = await User.findOne({
            $or: [{ email }, { username }]
        });

        if (usuarioExistente) {
            return res.status(400).json({
                error: 'Usuario existente',
                mensaje: 'El email o nombre de usuario ya está registrado'
            });
        }

        // Crear nuevo usuario
        const nuevoUsuario = new User({
            username,
            email,
            password
        });

        await nuevoUsuario.save();

        // Generar token JWT
        const token = jwt.sign(
            { 
                userId: nuevoUsuario._id,
                username: nuevoUsuario.username,
                email: nuevoUsuario.email,
                role: nuevoUsuario.role
            },
            process.env.JWT_SECRET || 'clave_secreta_para_mineria',
            { expiresIn: '7d' }
        );

        res.status(201).json({
            mensaje: 'Usuario registrado exitosamente',
            token,
            user: {
                id: nuevoUsuario._id,
                username: nuevoUsuario.username,
                email: nuevoUsuario.email,
                role: nuevoUsuario.role
            }
        });
    } catch (error) {
        next(error);
    }
});

/**
 * POST /api/auth/login
 * Iniciar sesión
 */
router.post('/login', async (req, res, next) => {
    try {
        const { email, password } = req.body;

        // Validar campos requeridos
        if (!email || !password) {
            return res.status(400).json({
                error: 'Campos incompletos',
                mensaje: 'Email y contraseña son obligatorios'
            });
        }

        // Buscar usuario por email
        const usuario = await User.findOne({ email });

        if (!usuario) {
            return res.status(401).json({
                error: 'Credenciales inválidas',
                mensaje: 'Email o contraseña incorrectos'
            });
        }

        // Verificar contraseña
        const passwordValida = await usuario.compararPassword(password);

        if (!passwordValida) {
            return res.status(401).json({
                error: 'Credenciales inválidas',
                mensaje: 'Email o contraseña incorrectos'
            });
        }

        // Generar token JWT
        const token = jwt.sign(
            { 
                userId: usuario._id,
                username: usuario.username,
                email: usuario.email,
                role: usuario.role
            },
            process.env.JWT_SECRET || 'clave_secreta_para_mineria',
            { expiresIn: '7d' }
        );

        res.json({
            mensaje: 'Inicio de sesión exitoso',
            token,
            user: {
                id: usuario._id,
                username: usuario.username,
                email: usuario.email,
                role: usuario.role
            }
        });
    } catch (error) {
        next(error);
    }
});

/**
 * GET /api/auth/me
 * Obtener información del usuario actual (requiere autenticación)
 */
router.get('/me', protegerRuta, async (req, res, next) => {
    try {
        const usuario = await User.findById(req.user.userId).select('-password');
        
        if (!usuario) {
            return res.status(404).json({
                error: 'Usuario no encontrado',
                mensaje: 'El usuario no existe'
            });
        }

        res.json({
            user: {
                id: usuario._id,
                username: usuario.username,
                email: usuario.email,
                role: usuario.role,
                createdAt: usuario.createdAt
            }
        });
    } catch (error) {
        next(error);
    }
});

module.exports = router;
