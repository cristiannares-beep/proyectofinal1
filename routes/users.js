const express = require('express');
const router = express.Router();
const User = require('../models/User');
const { protegerRuta, esAdmin } = require('../middleware/authMiddlewareNEW');

/**
 * GET /api/users
 * Listar usuarios (solo administradores)
 * Autorización: JWT + rol admin
 */
router.get('/', protegerRuta, esAdmin, async (req, res, next) => {
    try {
        const usuarios = await User.find().select('-password').sort({ createdAt: -1 });
        res.json({
            mensaje: 'Usuarios obtenidos exitosamente',
            cantidad: usuarios.length,
            usuarios
        });
    } catch (error) {
        next(error);
    }
});

module.exports = router;
