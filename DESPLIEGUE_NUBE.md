# Despliegue en la nube - Panel de Minería

## Opción 1: Render (recomendado, gratis)

1. **Cuenta:** [render.com](https://render.com) → Sign up.
2. **Nueva Web Service:** Connect your repo (GitHub) → selecciona el repositorio.
3. **Configuración:**
   - Build command: `npm install`
   - Start command: `npm start`
   - Environment: añade variables:
     - `MONGODB_URI`: usa [MongoDB Atlas](https://www.mongodb.com/cloud/atlas) (gratis) y pega la URI de conexión.
     - `JWT_SECRET`: genera una cadena aleatoria larga (ej. `openssl rand -hex 32`).
4. **Deploy:** Render construye y expone una URL (ej. `https://tu-app.onrender.com`).

Para que el frontend (HTML estático en `public/`) funcione, el mismo backend sirve los estáticos; no hace falta desplegar el frontend por separado si usas la app actual. Si usas el cliente React (carpeta `client`), en Render puedes configurar un **Static Site** que apunte al build de React y que consuma la API del Web Service.

---

## Opción 2: Heroku

1. Instala [Heroku CLI](https://devcenter.heroku.com/articles/heroku-cli) e inicia sesión: `heroku login`.
2. Crea la app: `heroku create nombre-panel-mineria`.
3. Añade MongoDB: en el dashboard de Heroku, add-ons → MongoDB Atlas o usa una URI de Atlas y configúrala como variable.
4. Variables de entorno:
   ```bash
   heroku config:set JWT_SECRET=tu_clave_secreta_larga
   heroku config:set MONGODB_URI=tu_uri_mongodb_atlas
   ```
5. Despliega:
   ```bash
   git push heroku main
   ```

---

## Opción 3: Docker (local o VPS)

Con Docker y Docker Compose en tu máquina o en un VPS (DigitalOcean, AWS EC2, etc.):

```bash
# Construir y levantar backend + MongoDB
docker-compose up -d

# Ver logs
docker-compose logs -f backend
```

La API quedará en `http://localhost:3000`. En un VPS, configura un proxy reverso (nginx) y HTTPS si es producción.

---

## MongoDB Atlas (base de datos en la nube)

1. [mongodb.com/cloud/atlas](https://www.mongodb.com/cloud/atlas) → Create cluster (gratis).
2. Database Access → Add user (usuario y contraseña).
3. Network Access → Add IP (o `0.0.0.0/0` para permitir desde cualquier IP; en producción restringe si puedes).
4. Connect → Connect your application → copia la URI y sustituye `<password>` por la contraseña del usuario.
5. Usa esa URI en `MONGODB_URI` en Render, Heroku o en tu `.env` en producción.

---

## Checklist pre-despliegue

- [ ] `JWT_SECRET` fuerte y distinto al de desarrollo.
- [ ] `MONGODB_URI` apunta a Atlas (o a la BD de producción).
- [ ] No subir `.env` a Git (ya está en `.gitignore`).
- [ ] Probar en local con `npm start` y variables de producción.
- [ ] Rutas protegidas devuelven 401 sin token (pruebas de seguridad incluidas en el repo).
