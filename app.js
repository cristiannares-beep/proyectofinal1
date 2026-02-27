const express = require('express');
const path = require('path');
const cors = require('cors');

const app = express();

app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, 'public')));

const tasksRoutes = require('./routes/tasks');
const authRoutes = require('./routes/auth');
const usersRoutes = require('./routes/users');
const externalRoutes = require('./routes/external');

app.use('/api/tasks', tasksRoutes);
app.use('/api/auth', authRoutes);
app.use('/api/users', usersRoutes);
app.use('/api/external', externalRoutes);

app.get('/api/test', (req, res) => {
    res.json({
        message: 'Servidor funcionando correctamente',
        timestamp: new Date().toISOString()
    });
});

const { notFound, errorHandler } = require('./middleware/errorMiddleware');

// En producción, servir build de React (SPA) para rutas no-API
if (process.env.NODE_ENV === 'production') {
  const clientBuild = path.join(__dirname, 'client', 'dist');
  const fs = require('fs');
  if (fs.existsSync(clientBuild)) {
    app.use(express.static(clientBuild));
    app.get('*', (req, res, next) => {
      if (req.path.startsWith('/api')) return next();
      res.sendFile(path.join(clientBuild, 'index.html'));
    });
  }
}

app.use(notFound);
app.use(errorHandler);

module.exports = app;
