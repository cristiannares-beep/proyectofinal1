# 📋 Panel de Minería - Gestión de Tareas

Aplicación web full-stack para gestión de tareas con autenticación JWT y operaciones CRUD completas.

## Características

- Autenticación con JWT y **roles** (user / admin). Ruta solo admin: `GET /api/users`
- Registro e inicio de sesión de usuarios
- CRUD de tareas con **paginación** (`page`, `limit`) y filtros (`completed`, `priority`)
- **Validación de datos** en rutas protegidas (express-validator)
- **API externa**: tipos de cambio y conversión de monedas (`GET /api/external/rates`, `GET /api/external/convert`)
- Frontend **React** (Vite) con React Router, sesión y rutas protegidas (carpeta `client/`)
- Pruebas con **Jest** (auth y seguridad)
- **Docker** (Dockerfile + docker-compose) y guía de despliegue en nube (Render, Heroku)

## 📋 Requisitos Previos

- Node.js (v14 o superior)
- MongoDB (local o remoto)
- npm o yarn

## 🔧 Instalación

1. **Clonar o descargar el proyecto**

2. **Instalar dependencias:**
```bash
npm install
```

3. **Configurar variables de entorno:**

Crea o edita el archivo `.env` en la raíz del proyecto:
```env
PORT=3000
MONGODB_URI=mongodb://localhost:27017/pagina_mineria
JWT_SECRET=tu_clave_secreta_muy_segura_aqui
```

4. **Asegúrate de que MongoDB esté corriendo:**
   - Si usas MongoDB local: `mongod`
   - O usa MongoDB Atlas (nube) y actualiza `MONGODB_URI` en `.env`

## Ejecutar la aplicación

**Backend (API):**
```bash
npm install
npm start
```
Servidor en `http://localhost:3000`. El frontend clásico está en `public/` (login.html, index.html).

**Frontend React (desarrollo):**
```bash
cd client
npm install
npm run dev
```
Abre `http://localhost:5173`. El proxy envía `/api` al backend.

**Pruebas:**
```bash
npm test
```

**Docker:**
```bash
docker-compose up -d
```

## 📁 Estructura del Proyecto

```
pagina-mineria/
├── index.js                 # Servidor principal Express
├── package.json             # Dependencias y scripts
├── .env                     # Variables de entorno
├── middleware/
│   ├── authMiddlewareNEW.js # Middleware de autenticación JWT
│   └── errorMiddleware.js  # Manejo centralizado de errores
├── models/
│   ├── User.js              # Modelo de Usuario (Mongoose)
│   └── Task.js              # Modelo de Tarea (Mongoose)
├── routes/
│   ├── auth.js              # Rutas de autenticación
│   └── tasks.js              # Rutas CRUD de tareas
└── public/
    ├── index.html           # Página principal (gestión de tareas)
    ├── login.html           # Página de login/registro
    └── style.css            # Estilos CSS
```

## 🔐 API Endpoints

### Autenticación

- `POST /api/auth/register` - Registrar nuevo usuario
  ```json
  {
    "username": "usuario123",
    "email": "usuario@email.com",
    "password": "contraseña123"
  }
  ```

- `POST /api/auth/login` - Iniciar sesión
  ```json
  {
    "email": "usuario@email.com",
    "password": "contraseña123"
  }
  ```

- `GET /api/auth/me` - Obtener información del usuario actual (requiere token)

### Tareas

Todas las rutas de tareas requieren autenticación (header: `Authorization: Bearer <token>`)

- `GET /api/tasks` - Obtener todas las tareas del usuario
  - Query params opcionales: `?completed=true&priority=alta`

- `GET /api/tasks/:id` - Obtener una tarea específica

- `POST /api/tasks` - Crear nueva tarea
  ```json
  {
    "title": "Título de la tarea",
    "description": "Descripción opcional",
    "priority": "media"
  }
  ```

- `PUT /api/tasks/:id` - Actualizar tarea completa

- `PATCH /api/tasks/:id/toggle` - Alternar estado completado/pendiente

- `DELETE /api/tasks/:id` - Eliminar tarea

## 💻 Uso

1. **Iniciar sesión o registrarse:**
   - Abre `http://localhost:3000/login.html`
   - Crea una cuenta nueva o inicia sesión

2. **Gestionar tareas:**
   - Una vez autenticado, serás redirigido a `index.html`
   - Puedes crear, editar, completar y eliminar tareas
   - Usa los filtros para organizar tus tareas

## 🌐 Despliegue

### Opción 1: Despliegue Local
La aplicación ya está configurada para ejecutarse localmente. Solo asegúrate de tener MongoDB corriendo.

### Opción 2: Despliegue en la Nube

**Heroku:**
1. Crea una cuenta en Heroku
2. Instala Heroku CLI
3. Crea una app: `heroku create nombre-app`
4. Configura MongoDB Atlas y añade la URI en variables de entorno
5. Configura `JWT_SECRET` en variables de entorno
6. Despliega: `git push heroku main`

**Render / Railway / Vercel:**
- Similar proceso, configura las variables de entorno según la plataforma
- Asegúrate de usar MongoDB Atlas para la base de datos

## 🔒 Seguridad

- Las contraseñas se encriptan con bcrypt antes de guardarse
- Los tokens JWT expiran después de 7 días
- Todas las rutas de tareas requieren autenticación
- Los usuarios solo pueden acceder a sus propias tareas

## 🛠️ Tecnologías Utilizadas

- **Backend:** Node.js, Express.js
- **Base de Datos:** MongoDB, Mongoose
- **Autenticación:** JWT (jsonwebtoken), bcryptjs
- **Frontend:** HTML5, CSS3, JavaScript (Vanilla)
- **Middleware:** CORS, manejo de errores personalizado

## 📝 Notas

- El token JWT se guarda en `localStorage` del navegador
- Las tareas están asociadas al usuario que las crea
- Los timestamps (createdAt, updatedAt) se añaden automáticamente

## 🐛 Solución de Problemas

**Error de conexión a MongoDB:**
- Verifica que MongoDB esté corriendo
- Revisa la URI en `.env`

**Error 401 (No autorizado):**
- Verifica que el token esté presente en localStorage
- El token puede haber expirado, inicia sesión nuevamente

**Puerto ya en uso:**
- Cambia el puerto en `.env` o termina el proceso que lo está usando

## 📄 Licencia

ISC
