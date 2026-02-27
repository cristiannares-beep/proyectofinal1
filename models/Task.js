const mongoose = require('mongoose');

/**
 * Esquema de Tarea
 * Define la estructura de las tareas en la base de datos
 */
const taskSchema = new mongoose.Schema({
    title: {
        type: String,
        required: [true, 'El título es obligatorio'],
        trim: true,
        maxlength: [200, 'El título no puede exceder 200 caracteres']
    },
    description: {
        type: String,
        trim: true,
        maxlength: [1000, 'La descripción no puede exceder 1000 caracteres']
    },
    completed: {
        type: Boolean,
        default: false
    },
    priority: {
        type: String,
        enum: ['baja', 'media', 'alta'],
        default: 'media'
    },
    // Referencia al usuario que creó la tarea
    userId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: [true, 'El usuario es obligatorio']
    }
}, {
    timestamps: true // Añade createdAt y updatedAt automáticamente
});

// Índice para búsquedas más rápidas
taskSchema.index({ userId: 1, completed: 1 });

const Task = mongoose.model('Task', taskSchema);

module.exports = Task;
