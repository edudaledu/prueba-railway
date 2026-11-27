# Prueba Railway

Una página web mínima para practicar el ciclo completo: código en tu máquina, copia en GitHub y sitio público en Railway.

## Qué hay aquí

- `server.js` — servidor Node que escucha el puerto que Railway le asigna.
- `public/index.html` — la página que ves en el navegador.
- `GET /api/info` — responde con el entorno (local o Railway) para comprobar que el servidor vive.
- `GET /health` — Railway puede usar esta ruta para saber que la app arrancó.

## Probarlo en tu máquina

```bash
npm install
npm start
```

Abre http://localhost:3000 y pulsa **Probar el servidor**. El entorno debe decir `local`.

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
