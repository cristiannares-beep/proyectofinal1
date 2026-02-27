const jwt = require('jsonwebtoken');

/**
 * Middleware de autenticación JWT
 * Verifica que el token sea válido y añade la información del usuario a req.user
 */
const protegerRuta = (req, res, next) => {
    try {
        // Obtener el token del header Authorization
        const authHeader = req.headers.authorization;
        
        if (!authHeader || !authHeader.startsWith('Bearer ')) {
            return res.status(401).json({ 
                error: 'No autorizado',
                mensaje: 'Token no proporcionado o formato incorrecto' 
            });
        }

        // Extraer el token (remover "Bearer ")
        const token = authHeader.substring(7);

        // Verificar y decodificar el token
        const decoded = jwt.verify(token, process.env.JWT_SECRET || 'clave_secreta_para_mineria');
        
        // Añadir información del usuario al request
        req.user = decoded;
        
        // Continuar con el siguiente middleware
        next();
    } catch (error) {
        if (error.name === 'JsonWebTokenError') {
            return res.status(401).json({ 
                error: 'Token inválido',
                mensaje: 'El token proporcionado no es válido' 
            });
        }
        
        if (error.name === 'TokenExpiredError') {
            return res.status(401).json({ 
                error: 'Token expirado',
                mensaje: 'El token ha expirado, por favor inicia sesión nuevamente' 
            });
        }

        return res.status(500).json({ 
            error: 'Error en autenticación',
            mensaje: error.message 
        });
    }
};

/**
 * Middleware opcional: verificar si el usuario es admin
 */
const esAdmin = (req, res, next) => {
    if (req.user && req.user.role === 'admin') {
        next();
    } else {
        return res.status(403).json({ 
            error: 'Acceso denegado',
            mensaje: 'Se requieren permisos de administrador' 
        });
    }
};

module.exports = {
    protegerRuta,
    esAdmin
};
