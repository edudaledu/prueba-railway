# Prueba Railway

Una página web mínima para practicar el ciclo completo: código en tu máquina, copia en GitHub y sitio público en Railway.

## Qué hay aquí

- `server.js` — servidor Node que escucha el puerto que Railway le asigna.
- `public/login.html` — formulario de entrada. La página principal no se abre sin sesión.
- `public/index.html` — la página que ves después de entrar.
- `GET /api/info` — responde con el entorno (local o Railway) para comprobar que el servidor vive.
- `GET /health` — Railway puede usar esta ruta para saber que la app arrancó. Esta ruta sigue abierta, sin login.

El usuario, la clave y el secreto de la sesión se leen de variables de entorno. No van en el código, porque el repositorio es público. En tu máquina están en `.env` (ese archivo no se sube). En Railway se cargan en el panel del servicio.

## Probarlo en tu máquina

```bash
npm install
npm start
```

Copia `.env.example` a `.env` y escribe ahí un usuario, una clave y un secreto. Abre http://localhost:3000: tiene que aparecer **Entrar**. Después de entrar, pulsa **Probar el servidor**. El entorno debe decir `local`.

## Subirlo a GitHub

GitHub guarda el historial del proyecto. Cada `commit` es una foto del código. Railway lee esa copia y la publica.

Desde esta carpeta:

```bash
git init
git add .
git commit -m "Primer servidor para probar Railway"
```

Crea un repositorio vacío en [github.com/new](https://github.com/new) (sin README, sin .gitignore) y enlázalo. Sustituye `TU_USUARIO` y `TU_REPO`:

```bash
git branch -M main
git remote add origin https://github.com/TU_USUARIO/TU_REPO.git
git push -u origin main
```

A partir de ahí, cada cambio sigue el mismo ritmo: editar, `git add`, `git commit`, `git push`.

## Publicarlo en Railway

1. Entra en [railway.com](https://railway.com) e inicia sesión con GitHub.
2. **New project** → **Deploy from GitHub repo** y elige este repositorio.
3. Railway detecta Node, ejecuta `npm install` y arranca con `npm start`.
4. En el servicio, abre **Settings → Networking → Generate Domain**.
5. Abre esa URL. Pulsa **Probar el servidor**: el entorno debe ser el nombre del entorno de Railway (normalmente `production`), no `local`.

Cada `git push` a `main` vuelve a desplegar solo.

## Login en Railway

Antes de subir este cambio, en el servicio de Railway abre **Variables** y crea estas tres:

- `LOGIN_USER` — el usuario con el que vas a entrar
- `LOGIN_PASSWORD` — la clave
- `SESSION_SECRET` — una frase larga cualquiera, distinta de la clave

Guarda. Railway reinicia el servicio. Luego haz `git add`, `git commit` y `git push`. Al abrir la URL pública tiene que salir **Entrar**, no la página de prueba.
