require('dotenv').config();
const mongoose = require('mongoose');
const app = require('./app');

const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://localhost:27017/mineria';
mongoose.set('bufferCommands', false);

mongoose.connect(MONGODB_URI, { serverSelectionTimeoutMS: 5000 })
    .then(() => console.log('Conectado a MongoDB'))
    .catch(err => {
        console.error('Error MongoDB:', err.message);
        console.log('Asegurate de que MongoDB este corriendo');
    });

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
    console.log(`Servidor en http://localhost:${PORT}`);
    console.log(`API disponible en http://localhost:${PORT}/api`);
    console.log(`Rutas de autenticacion: /api/auth/login, /api/auth/register`);
    console.log(`Rutas de tareas: /api/tasks`);
});
