const express = require('express');
const router = express.Router();
const Task = require('../models/Task');
const { protegerRuta } = require('../middleware/authMiddlewareNEW');
const {
    validarCrearTarea,
    validarActualizarTarea,
    validarIdTarea,
    validarQueryTareas
} = require('../middleware/validateTask');

/**
 * GET /api/tasks
 * Lista tareas del usuario con paginación y filtros
 * Query: page (default 1), limit (default 10, max 100), completed, priority
 */
router.get('/', protegerRuta, validarQueryTareas, async (req, res, next) => {
    try {
        const { completed, priority } = req.query;
        const page = Math.max(1, parseInt(req.query.page, 10) || 1);
        const limit = Math.min(100, Math.max(1, parseInt(req.query.limit, 10) || 10));
        const skip = (page - 1) * limit;

        const filtro = { userId: req.user.userId };
        if (completed !== undefined) filtro.completed = completed === 'true';
        if (priority) filtro.priority = priority;

        const [tareas, total] = await Promise.all([
            Task.find(filtro).sort({ createdAt: -1 }).skip(skip).limit(limit),
            Task.countDocuments(filtro)
        ]);

        res.json({
            mensaje: 'Tareas obtenidas exitosamente',
            cantidad: tareas.length,
            total,
            pagina: page,
            totalPaginas: Math.ceil(total / limit),
            tareas
        });
    } catch (error) {
        next(error);
    }
});

/**
 * GET /api/tasks/:id
 */
router.get('/:id', protegerRuta, validarIdTarea, async (req, res, next) => {
    try {
        const tarea = await Task.findOne({
            _id: req.params.id,
            userId: req.user.userId
        });

        if (!tarea) {
            return res.status(404).json({
                error: 'Tarea no encontrada',
                mensaje: 'La tarea no existe o no tienes permisos para acceder a ella'
            });
        }

        res.json({
            mensaje: 'Tarea obtenida exitosamente',
            tarea
        });
    } catch (error) {
        next(error);
    }
});

/**
 * POST /api/tasks
 */
router.post('/', protegerRuta, validarCrearTarea, async (req, res, next) => {
    try {
        const { title, description, priority } = req.body;
        const nuevaTarea = new Task({
            title: title.trim(),
            description: (description || '').trim(),
            priority: priority || 'media',
            userId: req.user.userId
        });
        const tareaGuardada = await nuevaTarea.save();
        res.status(201).json({
            mensaje: 'Tarea creada exitosamente',
            tarea: tareaGuardada
        });
    } catch (error) {
        next(error);
    }
});

/**
 * PUT /api/tasks/:id
 */
router.put('/:id', protegerRuta, validarActualizarTarea, async (req, res, next) => {
    try {
        const { title, description, completed, priority } = req.body;
        const tarea = await Task.findOne({
            _id: req.params.id,
            userId: req.user.userId
        });

        if (!tarea) {
            return res.status(404).json({
                error: 'Tarea no encontrada',
                mensaje: 'La tarea no existe o no tienes permisos para modificarla'
            });
        }

        if (title !== undefined) tarea.title = title.trim();
        if (description !== undefined) tarea.description = description.trim();
        if (completed !== undefined) tarea.completed = completed;
        if (priority !== undefined) tarea.priority = priority;

        const tareaActualizada = await tarea.save();
        res.json({
            mensaje: 'Tarea actualizada exitosamente',
            tarea: tareaActualizada
        });
    } catch (error) {
        next(error);
    }
});

/**
 * PATCH /api/tasks/:id/toggle
 */
router.patch('/:id/toggle', protegerRuta, validarIdTarea, async (req, res, next) => {
    try {
        const tarea = await Task.findOne({
            _id: req.params.id,
            userId: req.user.userId
        });

        if (!tarea) {
            return res.status(404).json({
                error: 'Tarea no encontrada',
                mensaje: 'La tarea no existe o no tienes permisos para modificarla'
            });
        }

        tarea.completed = !tarea.completed;
        const tareaActualizada = await tarea.save();
        res.json({
            mensaje: 'Estado de tarea actualizado',
            tarea: tareaActualizada
        });
    } catch (error) {
        next(error);
    }
});

/**
 * DELETE /api/tasks/:id
 */
router.delete('/:id', protegerRuta, validarIdTarea, async (req, res, next) => {
    try {
        const tarea = await Task.findOneAndDelete({
            _id: req.params.id,
            userId: req.user.userId
        });

        if (!tarea) {
            return res.status(404).json({
                error: 'Tarea no encontrada',
                mensaje: 'La tarea no existe o no tienes permisos para eliminarla'
            });
        }

        res.json({
            mensaje: 'Tarea eliminada exitosamente',
            tarea
        });
    } catch (error) {
        next(error);
    }
});

module.exports = router;
