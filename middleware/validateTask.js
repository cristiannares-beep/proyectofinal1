const { body, param, query, validationResult } = require('express-validator');

/**
 * Middleware que devuelve 400 con los errores de validación si los hay
 */
const validarResultado = (req, res, next) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
        return res.status(400).json({
            error: 'Error de validación',
            mensaje: errors.array().map(e => e.msg).join(', ')
        });
    }
    next();
};

/** Reglas para crear tarea (POST) */
const validarCrearTarea = [
    body('title')
        .trim()
        .notEmpty().withMessage('El título es obligatorio')
        .isLength({ max: 200 }).withMessage('El título no puede exceder 200 caracteres'),
    body('description')
        .optional({ values: 'null' })
        .trim()
        .isLength({ max: 1000 }).withMessage('La descripción no puede exceder 1000 caracteres'),
    body('priority')
        .optional()
        .isIn(['baja', 'media', 'alta']).withMessage('Prioridad debe ser baja, media o alta'),
    validarResultado
];

/** Reglas para actualizar tarea (PUT) */
const validarActualizarTarea = [
    param('id').isMongoId().withMessage('ID de tarea inválido'),
    body('title')
        .optional()
        .trim()
        .notEmpty().withMessage('El título no puede estar vacío')
        .isLength({ max: 200 }).withMessage('El título no puede exceder 200 caracteres'),
    body('description')
        .optional({ values: 'null' })
        .trim()
        .isLength({ max: 1000 }).withMessage('La descripción no puede exceder 1000 caracteres'),
    body('completed').optional().isBoolean().withMessage('completed debe ser true o false'),
    body('priority')
        .optional()
        .isIn(['baja', 'media', 'alta']).withMessage('Prioridad debe ser baja, media o alta'),
    validarResultado
];

/** Reglas para ID en rutas GET/DELETE/PATCH */
const validarIdTarea = [
    param('id').isMongoId().withMessage('ID de tarea inválido'),
    validarResultado
];

/** Reglas para query de listado (paginación y filtros) */
const validarQueryTareas = [
    query('page').optional().isInt({ min: 1 }).withMessage('page debe ser un entero positivo'),
    query('limit').optional().isInt({ min: 1, max: 100 }).withMessage('limit debe ser entre 1 y 100'),
    query('completed').optional().isIn(['true', 'false']).withMessage('completed debe ser true o false'),
    query('priority').optional().isIn(['baja', 'media', 'alta']).withMessage('priority debe ser baja, media o alta'),
    validarResultado
];

module.exports = {
    validarCrearTarea,
    validarActualizarTarea,
    validarIdTarea,
    validarQueryTareas
};
