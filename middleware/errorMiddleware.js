/**
 * Middleware de manejo de errores centralizado
 * Captura todos los errores y los formatea de manera consistente
 */

const errorHandler = (err, req, res, next) => {
    // Log del error para debugging
    console.error('Error:', err);

    // Si ya se envió respuesta, no intentar enviar de nuevo
    if (res.headersSent) return next(err);

    // Error de validación de Mongoose
    if (err.name === 'ValidationError') {
        const mensajes = Object.values(err.errors).map(e => e.message);
        return res.status(400).json({
            error: 'Error de validación',
            mensaje: mensajes.join(', ')
        });
    }

    // Error de duplicado (índice único)
    if (err.code === 11000) {
        const campo = (err.keyPattern && Object.keys(err.keyPattern)[0]) || 'email o usuario';
        return res.status(400).json({
            error: 'Dato duplicado',
            mensaje: `El ${campo} ya existe en la base de datos`
        });
    }

    // Error de cast (ID inválido)
    if (err.name === 'CastError') {
        return res.status(400).json({
            error: 'ID inválido',
            mensaje: 'El formato del ID proporcionado no es válido'
        });
    }

    // Error de JWT (ya manejado en authMiddleware, pero por si acaso)
    if (err.name === 'JsonWebTokenError') {
        return res.status(401).json({
            error: 'Token inválido',
            mensaje: 'Token de autenticación no válido'
        });
    }

    // Error por defecto (500): siempre responder JSON con mensaje para el frontend
    const isProd = process.env.NODE_ENV === 'production';
    const status = err.status || 500;
    const mensajeUsuario = isProd
        ? 'Ha ocurrido un error. Intenta de nuevo más tarde.'
        : (err.message || 'Error interno del servidor. Revisa que MongoDB esté corriendo y la consola del servidor.');

    try {
        res.status(status).json({
            error: err.message || 'Error interno del servidor',
            mensaje: mensajeUsuario,
            ...(isProd ? {} : { stack: err.stack })
        });
    } catch (e) {
        console.error('Error al enviar respuesta de error:', e);
    }
};

/**
 * Middleware para manejar rutas no encontradas (404)
 */
const notFound = (req, res, next) => {
    res.status(404).json({
        error: 'Ruta no encontrada',
        mensaje: `La ruta ${req.originalUrl} no existe`
    });
};

module.exports = {
    errorHandler,
    notFound
};
